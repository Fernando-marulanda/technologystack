#!/usr/bin/env python3
"""Merge web-development.json terms into the main glossary.json."""

import json

# Load existing glossary (has terms from all categories)
main = json.load(
    open(
        r"C:\Users\Admon\Desktop\technology_stack\data\glossary.json",
        "r",
        encoding="utf-8",
    )
)

# Load new web development terms
web = json.load(
    open(
        r"C:\Users\Admon\Desktop\technology_stack\data\glossary\web-development.json",
        "r",
        encoding="utf-8",
    )
)

# Keep existing non-web-development terms
non_web = [
    t for t in main if t.get("category") not in ("Web Development", "Desarrollo Web")
]

# Add web development terms
for term in web:
    entry = {
        "term": term["title"],
        "slug": term["slug"],
        "full": term["title"],
        "category": term["category"],
        "definition": term["shortDescription"],
        "tags": term["tags"],
        "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>',
        "contentPath": f"/data/glossary/{term['slug']}.json",
        "relatedTools": term.get("relatedTools", []),
        "relatedTutorials": term.get("relatedTutorials", []),
        "relatedCheatsheets": term.get("relatedCheatSheets", []),
        "relatedComparisons": term.get("relatedComparisons", []),
        "relatedPlaygrounds": [],
    }
    non_web.append(entry)

# Save updated glossary
with open(
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary.json", "w", encoding="utf-8"
) as f:
    json.dump(non_web, f, ensure_ascii=False, indent=2)

print(f"Main glossary: {len(non_web)} terms total")
print(f"  Web dev terms: {len(web)}")
print(f"  Other terms: {len(non_web) - len(web)}")
