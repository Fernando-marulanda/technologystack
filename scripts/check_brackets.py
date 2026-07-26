import re

with open("scripts/gen-javascript-cheatsheets.js", encoding="utf-8") as f:
    content = f.read()

add_starts = [m.start() for m in re.finditer(r"^add\(", content, re.MULTILINE)]

for idx, start in enumerate(add_starts):
    end = add_starts[idx + 1] if idx + 1 < len(add_starts) else len(content)
    chunk = content[start:end]
    brackets = 0
    parens = 0
    in_str = False
    str_ch = None
    i = 0
    while i < len(chunk):
        c = chunk[i]
        if in_str:
            if c == "\\":
                i += 2
                continue
            if c == str_ch:
                in_str = False
        else:
            if c in ("'", '"'):
                in_str = True
                str_ch = c
            elif c == "[":
                brackets += 1
            elif c == "]":
                brackets -= 1
            elif c == "(":
                parens += 1
            elif c == ")":
                parens -= 1
        i += 1

    line_num = content[:start].count("\n") + 1
    if brackets != 0 or parens != -1:
        print(
            f"Add #{idx + 1} at line {line_num}: brackets={brackets} parens={parens} -- PROBLEM"
        )
    else:
        print(f"Add #{idx + 1} at line {line_num}: OK")
