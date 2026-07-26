#!/usr/bin/env python3
"""Validate glossary.json for consistency and errors."""

import json
import sys
from collections import Counter, defaultdict

REQUIRED_FIELDS = [
    "id",
    "title",
    "slug",
    "category",
    "subcategory",
    "level",
    "shortDescription",
    "description",
    "importance",
    "howItWorks",
    "example",
    "advantages",
    "disadvantages",
    "bestPractices",
    "commonMistakes",
    "relatedTools",
    "relatedTutorials",
    "relatedComparisons",
    "faq",
    "tags",
]

VALID_LEVELS = ["Beginner", "Intermediate", "Advanced"]

VALID_CATEGORIES = [
    "Desarrollo Web",
    "Programación",
    "Linux",
    "Bases de datos",
    "Bases de Datos",
    "Git",
    "Docker",
    "Kubernetes",
    "Cloud",
    "Seguridad",
    "Redes",
    "DevOps",
    "Inteligencia Artificial",
]


def validate_glossary(filepath):
    with open(filepath, "r", encoding="utf-8") as f:
        data = json.load(f)

    errors = []
    warnings = []
    stats = {
        "total": len(data),
        "new_schema": 0,
        "old_schema": 0,
        "by_category": Counter(),
        "by_level": Counter(),
        "duplicate_ids": [],
        "duplicate_slugs": [],
        "missing_fields": [],
        "invalid_levels": [],
        "invalid_categories": [],
        "empty_fields": [],
        "faq_errors": [],
        "array_errors": [],
    }

    ids_seen = {}
    slugs_seen = {}

    for i, term in enumerate(data):
        # Check if new or old schema
        if "id" not in term:
            stats["old_schema"] += 1
            continue
        stats["new_schema"] += 1

        term_id = term.get("id")
        slug = term.get("slug")
        category = term.get("category")
        level = term.get("level")

        # Check duplicate IDs
        if term_id in ids_seen:
            stats["duplicate_ids"].append((term_id, i, ids_seen[term_id]))
        else:
            ids_seen[term_id] = i

        # Check duplicate slugs
        if slug in slugs_seen:
            stats["duplicate_slugs"].append((slug, i, slugs_seen[slug]))
        else:
            slugs_seen[slug] = i

        # Check required fields
        for field in REQUIRED_FIELDS:
            if field not in term:
                stats["missing_fields"].append((term_id, field))

        # Check level
        if level and level not in VALID_LEVELS:
            stats["invalid_levels"].append((term_id, level))

        # Check category
        if category and category not in VALID_CATEGORIES:
            stats["invalid_categories"].append((term_id, category))

        # Check for empty required string fields
        for field in [
            "title",
            "slug",
            "shortDescription",
            "description",
            "importance",
            "howItWorks",
            "example",
        ]:
            val = term.get(field)
            if val is not None and (not isinstance(val, str) or val.strip() == ""):
                stats["empty_fields"].append((term_id, field))

        # Check array fields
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
            val = term.get(field)
            if val is not None and not isinstance(val, list):
                stats["array_errors"].append((term_id, field, type(val).__name__))

        # Check FAQ format
        faq = term.get("faq")
        if faq:
            if not isinstance(faq, list):
                stats["faq_errors"].append((term_id, "FAQ is not a list"))
            else:
                for j, item in enumerate(faq):
                    if not isinstance(item, dict):
                        stats["faq_errors"].append(
                            (term_id, f"FAQ item {j} is not a dict")
                        )
                    elif "question" not in item or "answer" not in item:
                        stats["faq_errors"].append(
                            (term_id, f"FAQ item {j} missing question/answer")
                        )

        # Count by category
        if category:
            stats["by_category"][category] += 1

        # Count by level
        if level:
            stats["by_level"][level] += 1

    return stats


def print_report(stats):
    print("=" * 60)
    print("GLOSSARY VALIDATION REPORT")
    print("=" * 60)

    print(f"\n[SUMMARY]")
    print(f"  Total terms: {stats['total']}")
    print(f"  New schema: {stats['new_schema']}")
    print(f"  Old schema: {stats['old_schema']}")

    print(f"\n[BY CATEGORY]")
    for cat, count in sorted(stats["by_category"].items()):
        print(f"  {cat}: {count}")

    print(f"\n[BY LEVEL]")
    for level, count in sorted(stats["by_level"].items()):
        print(f"  {level}: {count}")

    print(f"\n[ERRORS]")

    if stats["duplicate_ids"]:
        print(f"\n  Duplicate IDs ({len(stats['duplicate_ids'])} found):")
        for term_id, idx1, idx2 in stats["duplicate_ids"][:10]:
            print(f"    ID {term_id}: positions {idx1} and {idx2}")
        if len(stats["duplicate_ids"]) > 10:
            print(f"    ... and {len(stats['duplicate_ids']) - 10} more")

    if stats["duplicate_slugs"]:
        print(f"\n  Duplicate slugs ({len(stats['duplicate_slugs'])} found):")
        for slug, idx1, idx2 in stats["duplicate_slugs"][:10]:
            print(f"    Slug '{slug}': positions {idx1} and {idx2}")
        if len(stats["duplicate_slugs"]) > 10:
            print(f"    ... and {len(stats['duplicate_slugs']) - 10} more")

    if stats["missing_fields"]:
        print(f"\n  Missing fields ({len(stats['missing_fields'])} found):")
        field_counts = Counter(field for _, field in stats["missing_fields"])
        for field, count in field_counts.most_common():
            print(f"    {field}: {count} terms")

    if stats["invalid_levels"]:
        print(f"\n  Invalid levels ({len(stats['invalid_levels'])} found):")
        for term_id, level in stats["invalid_levels"][:10]:
            print(f"    ID {term_id}: '{level}'")

    if stats["invalid_categories"]:
        print(f"\n  Invalid categories ({len(stats['invalid_categories'])} found):")
        for term_id, cat in stats["invalid_categories"][:10]:
            print(f"    ID {term_id}: '{cat}'")

    if stats["empty_fields"]:
        print(f"\n  Empty required fields ({len(stats['empty_fields'])} found):")
        field_counts = Counter(field for _, field in stats["empty_fields"])
        for field, count in field_counts.most_common():
            print(f"    {field}: {count} terms")

    if stats["array_errors"]:
        print(f"\n  Array field errors ({len(stats['array_errors'])} found):")
        for term_id, field, dtype in stats["array_errors"][:10]:
            print(f"    ID {term_id}, {field}: expected list, got {dtype}")

    if stats["faq_errors"]:
        print(f"\n  FAQ errors ({len(stats['faq_errors'])} found):")
        for term_id, msg in stats["faq_errors"][:10]:
            print(f"    ID {term_id}: {msg}")

    # Overall status
    total_errors = (
        len(stats["duplicate_ids"])
        + len(stats["duplicate_slugs"])
        + len(stats["missing_fields"])
        + len(stats["invalid_levels"])
        + len(stats["invalid_categories"])
        + len(stats["empty_fields"])
        + len(stats["array_errors"])
        + len(stats["faq_errors"])
    )

    print(f"\n{'=' * 60}")
    if total_errors == 0:
        print("[OK] GLOSSARY IS VALID - No errors found!")
    else:
        print(f"[ERRORS] TOTAL ERRORS: {total_errors}")
    print("=" * 60)

    return total_errors


if __name__ == "__main__":
    filepath = sys.argv[1] if len(sys.argv) > 1 else "data/glossary.json"
    stats = validate_glossary(filepath)
    errors = print_report(stats)
    sys.exit(1 if errors > 0 else 0)
