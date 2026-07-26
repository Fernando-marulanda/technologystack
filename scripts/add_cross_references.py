#!/usr/bin/env python3
"""Add cross-references between glossary terms based on tags and categories."""

import json
import sys
from collections import defaultdict


def build_tag_index(terms):
    """Build an index of terms by their tags."""
    tag_index = defaultdict(list)
    for term in terms:
        if "id" not in term:
            continue
        for tag in term.get("tags", []):
            tag_index[tag.lower()].append(term["id"])
    return tag_index


def build_category_index(terms):
    """Build an index of terms by their category."""
    cat_index = defaultdict(list)
    for term in terms:
        if "id" not in term:
            continue
        cat_index[term.get("category", "")].append(term["id"])
    return cat_index


def find_related_terms(term, all_terms, tag_index, category_index, max_refs=5):
    """Find related terms based on tags and same category."""
    related = set()
    term_id = term.get("id")
    term_tags = [t.lower() for t in term.get("tags", [])]
    term_category = term.get("category", "")

    # Find by shared tags
    for tag in term_tags:
        for ref_id in tag_index.get(tag, []):
            if ref_id != term_id:
                related.add(ref_id)

    # Find by same category (limit to 2)
    same_cat_count = 0
    for ref_id in category_index.get(term_category, []):
        if ref_id != term_id and same_cat_count < 2:
            related.add(ref_id)
            same_cat_count += 1

    # Limit to max_refs
    return list(related)[:max_refs]


def get_term_by_id(terms, term_id):
    """Get term by its ID."""
    for term in terms:
        if term.get("id") == term_id:
            return term
    return None


def add_cross_references(input_path, output_path):
    with open(input_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    tag_index = build_tag_index(data)
    category_index = build_category_index(data)

    stats = {
        "terms_updated": 0,
        "total_refs_added": 0,
    }

    for term in data:
        if "id" not in term:
            continue

        related_ids = find_related_terms(term, data, tag_index, category_index)

        if related_ids:
            # Get titles of related terms
            related_titles = []
            for ref_id in related_ids:
                ref_term = get_term_by_id(data, ref_id)
                if ref_term:
                    related_titles.append(ref_term.get("title", ""))

            # Add crossReferences field
            term["crossReferences"] = related_titles
            stats["terms_updated"] += 1
            stats["total_refs_added"] += len(related_titles)

    # Write updated glossary
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print("=" * 60)
    print("CROSS-REFERENCES REPORT")
    print("=" * 60)
    print(f"  Terms updated with cross-refs: {stats['terms_updated']}")
    print(f"  Total cross-references added: {stats['total_refs_added']}")
    print("=" * 60)

    return data


if __name__ == "__main__":
    input_path = sys.argv[1] if len(sys.argv) > 1 else "data/glossary.json"
    output_path = sys.argv[2] if len(sys.argv) > 2 else "data/glossary.json"
    add_cross_references(input_path, output_path)
