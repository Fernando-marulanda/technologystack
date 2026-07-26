#!/usr/bin/env python3
"""Fix the generate script by removing the extra [] arg from each add() call."""

import re

path = r"C:\Users\Admon\Desktop\technology_stack\scripts\generate_docker_glossary.py"

with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# Strategy: For each add() call, count the top-level comma-separated arguments.
# The function takes 19 positional args max. We have 20.
# The pattern is 3 consecutive [] lines that should be 2.
# Specifically: after commonMistakes list, there's always:
#   [X], [], [], [], [Y], [Z], [W]  (7 optional = 20 total)
# Should be:
#   [X], [], [], [Y], [Z], [W]      (6 optional = 19 total)
#
# The fix: in each add() call block, find the sequence of 3 empty []
# that appear consecutively and remove one.

lines = content.split("\n")
output_lines = []
i = 0
while i < len(lines):
    line = lines[i]
    stripped = line.strip()

    # Detect start of an add() call
    if stripped.startswith("add(") and not stripped.startswith("add(title"):
        # Find the end of this add() call - the closing )
        # Count depth of parens/brackets
        call_start = i
        depth = 0
        j = i
        found_end = False
        while j < len(lines):
            for ch in lines[j]:
                if ch == "(" or ch == "[":
                    depth += 1
                elif ch == ")" or ch == "]":
                    depth -= 1
            if depth <= 0:
                found_end = True
                break
            j += 1

        if found_end:
            # Extract the call lines
            call_lines = lines[call_start : j + 1]
            call_text = "\n".join(call_lines)

            # Count top-level arguments by counting commas at depth 1 (inside add())
            # Simpler approach: find the pattern of 3 consecutive lines that are just "    [],"
            # and remove one of them
            call_content_lines = []
            consecutive_empty = 0
            removed_one = False
            for k, cl in enumerate(call_lines):
                cs = cl.strip()
                if cs == "[],":
                    consecutive_empty += 1
                    if consecutive_empty == 3 and not removed_one:
                        # Skip this line (remove the extra empty list)
                        removed_one = True
                        consecutive_empty = 0
                        continue
                else:
                    consecutive_empty = 0
                call_content_lines.append(cl)

            output_lines.extend(call_content_lines)
            i = j + 1
        else:
            output_lines.append(line)
            i += 1
    else:
        output_lines.append(line)
        i += 1

result = "\n".join(output_lines)

with open(path, "w", encoding="utf-8") as f:
    f.write(result)

print("Fixed! Now running the glossary generator...")

# Now run the generator
exec(open(path, encoding="utf-8").read())
