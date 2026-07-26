#!/usr/bin/env python3
import json

path = r"C:\Users\Admon\Desktop\technology_stack\data\glossary\devops.json"
terms = []


def add(
    title,
    slug,
    subcategory,
    level,
    shortDescription,
    description,
    importance,
    howItWorks,
    example,
    advantages,
    disadvantages,
    bestPractices,
    commonMistakes,
    relatedTools=None,
    relatedTutorials=None,
    relatedCheatSheets=None,
    relatedComparisons=None,
    faq=None,
    tags=None,
):
    terms.append(
        {
            "id": len(terms) + 1,
            "title": title,
            "slug": slug,
            "category": "DevOps",
            "subcategory": subcategory,
            "level": level,
            "shortDescription": shortDescription,
            "description": description,
            "importance": importance,
            "howItWorks": howItWorks,
            "example": example,
            "advantages": advantages,
            "disadvantages": disadvantages,
            "bestPractices": bestPractices,
            "commonMistakes": commonMistakes,
            "relatedTools": relatedTools or [],
            "relatedTutorials": relatedTutorials or [],
            "relatedCheatSheets": relatedCheatSheets or [],
            "relatedComparisons": relatedComparisons or [],
            "faq": faq or [],
            "tags": tags or [],
        }
    )


