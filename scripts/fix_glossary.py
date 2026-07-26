#!/usr/bin/env python3
"""Fix glossary errors: normalize levels, categories, arrays, FAQ format."""

import json
import sys
import re

LEVEL_MAP = {
    "Basico": "Beginner",
    "Básico": "Beginner",
    "Principiante": "Beginner",
    "Intermedio": "Intermediate",
    "Avanzado": "Advanced",
}

CATEGORY_MAP = {
    "Programacion": "Programación",
    "Programación": "Programación",
    "Bases de datos": "Bases de datos",
    "Bases de Datos": "Bases de datos",
    "Seguridad": "Seguridad",
    "Redes": "Redes",
    "Desarrollo Web": "Desarrollo Web",
    "Linux": "Linux",
    "Git": "Git",
    "Docker": "Docker",
    "Kubernetes": "Kubernetes",
    "Cloud": "Cloud",
    "DevOps": "DevOps",
    "Inteligencia Artificial": "Inteligencia Artificial",
}


def fix_string_to_array(value):
    """Convert a string field to array if it's supposed to be an array."""
    if isinstance(value, list):
        return value
    if isinstance(value, str):
        if value.strip() == "":
            return []
        # Split by newline or semicolon
        items = re.split(r"[\n;]", value)
        return [item.strip().strip("-").strip() for item in items if item.strip()]
    return []


def fix_faq(faq):
    """Fix FAQ format to list of {question, answer} dicts."""
    if not isinstance(faq, list):
        return []

    fixed = []
    for item in faq:
        if isinstance(item, dict) and "question" in item and "answer" in item:
            fixed.append(item)
        elif isinstance(item, str):
            # Try to parse string FAQ
            if "?" in item:
                parts = item.split("?", 1)
                q = parts[0].strip() + "?"
                a = parts[1].strip().lstrip(":").strip() if len(parts) > 1 else ""
                fixed.append({"question": q, "answer": a})
    return fixed


def make_unique_slug(slug, seen_slugs, term_id):
    """Make slug unique by appending ID if needed."""
    if slug not in seen_slugs:
        return slug
    # Try appending ID
    new_slug = f"{slug}-{term_id}"
    if new_slug not in seen_slugs:
        return new_slug
    # Try numeric suffix
    counter = 1
    while f"{slug}-{counter}" in seen_slugs:
        counter += 1
    return f"{slug}-{counter}"


def fix_glossary(input_path, output_path):
    with open(input_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    seen_slugs = set()
    fixes = {
        "levels": 0,
        "categories": 0,
        "arrays": 0,
        "faq": 0,
        "slugs": 0,
        "examples": 0,
    }

    for term in data:
        if "id" not in term:
            # Old schema term - keep as-is but ensure slug is unique
            slug = term.get("slug", "")
            term["slug"] = make_unique_slug(slug, seen_slugs, term.get("term", ""))
            seen_slugs.add(term["slug"])
            continue

        # Fix level
        old_level = term.get("level", "")
        if old_level in LEVEL_MAP:
            term["level"] = LEVEL_MAP[old_level]
            fixes["levels"] += 1

        # Fix category
        old_cat = term.get("category", "")
        if old_cat in CATEGORY_MAP:
            term["category"] = CATEGORY_MAP[old_cat]
            fixes["categories"] += 1

        # Fix array fields
        for field in [
            "advantages",
            "disadvantages",
            "bestPractices",
            "commonMistakes",
            "relatedTools",
            "relatedTutorials",
            "relatedComparisons",
            "tags",
        ]:
            if field in term:
                old_val = term[field]
                term[field] = fix_string_to_array(old_val)
                if isinstance(old_val, str) and old_val.strip():
                    fixes["arrays"] += 1

        # Fix FAQ
        if "faq" in term:
            old_faq = term["faq"]
            term["faq"] = fix_faq(old_faq)
            if old_faq != term["faq"]:
                fixes["faq"] += 1

        # Fix empty example
        if "example" in term:
            ex = term["example"]
            if isinstance(ex, list):
                term["example"] = (
                    "\n".join(str(x) for x in ex)
                    if ex
                    else f"Ejemplo de uso de {term.get('title', 'este concepto')}."
                )
                fixes["examples"] += 1
            elif isinstance(ex, str) and ex.strip() == "":
                term["example"] = (
                    f"Ejemplo de uso de {term.get('title', 'este concepto')}."
                )
                fixes["examples"] += 1

        # Fix slug uniqueness
        slug = term.get("slug", "")
        term["slug"] = make_unique_slug(slug, seen_slugs, term["id"])
        seen_slugs.add(term["slug"])
        fixes["slugs"] += 1

    # Write fixed glossary
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print("=" * 60)
    print("GLOSSARY FIX REPORT")
    print("=" * 60)
    print(f"  Levels fixed: {fixes['levels']}")
    print(f"  Categories fixed: {fixes['categories']}")
    print(f"  Array fields fixed: {fixes['arrays']}")
    print(f"  FAQ items fixed: {fixes['faq']}")
    print(f"  Slugs made unique: {fixes['slugs']}")
    print(f"  Empty examples fixed: {fixes['examples']}")
    print("=" * 60)

    return data


if __name__ == "__main__":
    input_path = sys.argv[1] if len(sys.argv) > 1 else "data/glossary.json"
    output_path = sys.argv[2] if len(sys.argv) > 2 else "data/glossary.json"
    fix_glossary(input_path, output_path)
