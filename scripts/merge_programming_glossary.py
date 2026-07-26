#!/usr/bin/env python3
import json

main_path = r"C:\Users\Admon\Desktop\technology_stack\data\glossary.json"
with open(main_path, "r", encoding="utf-8") as f:
    main_glossary = json.load(f)

# Keep only old-format terms (no 'id' field) AND exclude old duplicates
old_terms = [t for t in main_glossary if "id" not in t]

# Load all new-schema category files
categories = [
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\web-development.json",
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\programming.json",
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\linux.json",
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\databases.json",
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\git.json",
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\docker.json",
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\kubernetes.json",
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\cloud.json",
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\security.json",
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\networks.json",
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\devops.json",
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\artificial-intelligence.json",
]

all_new = []
for path in categories:
    with open(path, "r", encoding="utf-8") as f:
        all_new.extend(json.load(f))

# Renumber all new-schema terms with sequential IDs
for i, term in enumerate(all_new):
    term["id"] = i + 1

combined = old_terms + all_new

with open(main_path, "w", encoding="utf-8") as f:
    json.dump(combined, f, ensure_ascii=False, indent=2)

print(f"Main glossary: {len(combined)} terms total")
print(f"  Legacy: {len(old_terms)}")
for path in categories:
    with open(path, "r", encoding="utf-8") as f:
        data = json.load(f)
        cat = data[0]["category"] if data else "unknown"
        print(f"  {cat}: {len(data)}")
print(f"  New schema total: {len(all_new)}")
