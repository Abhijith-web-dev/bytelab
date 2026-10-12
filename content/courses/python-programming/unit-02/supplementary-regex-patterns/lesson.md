# Python Regular Expressions (RegEx): Masterclass Guide

> **Based on Core Curriculum Teaching Slides**  
> A simple, rigorous, and complete learning guide to searching, matching, extracting, validating, and transforming text with Python's built-in `re` module.

> [!NOTE]
> **Core Intuition:** A regular expression is a **formal language pattern** describing a set of matching strings. Instead of writing endless loops with `.find()` and `.split()`, regex gives you a declarative, high-performance string engine built directly into Python.

---

## 📑 Table of Contents

- [1. What is a Regular Expression?](#1-what-is-a-regular-expression)
- [2. Importing and Using the `re` Module](#2-importing-and-using-the-re-module)
- [3. Basic RegEx Syntax](#3-basic-regex-syntax)
  - [3.1 Character Set: `[ ]`](#31-character-set--)
  - [3.2 Negated Character Set: `[^ ]`](#32-negated-character-set--)
  - [3.3 Dot: `.` (Any Character)](#33-dot---any-character)
  - [3.4 Grouping: `( )` and Non-Capturing Groups `(?: )`](#34-grouping---and-non-capturing-groups--)
  - [3.5 Alternative (OR): `|`](#35-alternative-or-)
- [4. Quantifiers: How Many Times Can a Pattern Repeat?](#4-quantifiers-how-many-times-can-a-pattern-repeat)
  - [4.1 Zero or More: `*`](#41-zero-or-more-)
  - [4.2 One or More: `+`](#42-one-or-more-)
  - [4.3 Zero or One (Optional): `?`](#43-zero-or-one-optional-)
  - [4.4 Exact and Ranged Repetitions: `{n}`, `{n,}`, `{n,m}`](#44-exact-and-ranged-repetitions-n-n-nm)
- [5. Special Character Sequences](#5-special-character-sequences)
  - [5.1 Digits (`\d`) and Non-Digits (`\D`)](#51-digits-d-and-non-digits-d)
  - [5.2 Word (`\w`) and Non-Word (`\W`) Characters](#52-word-w-and-non-word-w-characters)
  - [5.3 Whitespace (`\s`) and Non-Whitespace (`\S`)](#53-whitespace-s-and-non-whitespace-s)
  - [5.4 Word Boundaries (`\b`) and Non-Boundaries (`\B`)](#54-word-boundaries-b-and-non-boundaries-b)
- [6. Anchors: Beginning (`^`) and End (`$`)](#6-anchors-beginning--and-end-)
- [7. Main Functions in the `re` Module](#7-main-functions-in-the-re-module)
  - [`re.match()`, `re.search()`, `re.findall()`, `re.finditer()`, `re.fullmatch()`, `re.split()`, `re.sub()`, `re.compile()`](#7-main-functions-in-the-re-module)
- [8. Match Objects & Methods](#8-match-objects--methods)
- [9. Capturing Groups and Named Groups](#9-capturing-groups-and-named-groups)
- [10. Backreferences (`\1`, `\2`)](#10-backreferences-1-2)
- [11. Greedy vs. Non-Greedy (Lazy) Matching](#11-greedy-vs-non-greedy-lazy-matching)
- [12. Lookahead and Lookbehind Assertions](#12-lookahead-and-lookbehind-assertions)
- [13. Regex Compilation Flags](#13-regex-compilation-flags)
- [14. 12 Practical Real-World Programs](#14-12-practical-real-world-programs)
- [15. Pig Latin Case Study (From Slides)](#15-pig-latin-case-study-from-slides)
- [16. Common Mistakes & Traps to Avoid](#16-common-mistakes--traps-to-avoid)
- [17. Practice Questions (Beginner, Intermediate, Advanced)](#17-practice-questions)
- [18. Quick Revision Cheat Sheet](#18-quick-revision-cheat-sheet)
- [19. Summary & Learning Path](#19-summary--learning-path)

---

# 1. What is a Regular Expression?

A **regular expression** (commonly known as **RegEx** or **regex**) is a specialized sequence of characters that defines a search pattern. Python provides native support through its standard library module named `re`.

```python
import re

text = "There are 12 students and 3 trainers."
print(re.findall(r"\d+", text))
```

**Output:**
```python
['12', '3']
```

### Breakdown of the Code:
- `\d`: A special sequence matching any decimal digit (`0` through `9`).
- `+`: A quantifier specifying one or more consecutive occurrences.
- `r"\d+"`: The `r` prefix specifies a **raw string**. This prevents Python's string scanner from treating backslashes as escape characters (e.g., `\n` or `\t`).

### Primary Real-World Use Cases:
1. **Search**: Locate substrings or tokens matching complex structural patterns.
2. **Extraction**: Pull numbers, identifiers, URLs, or email addresses out of raw text.
3. **Validation**: Check whether an input strictly conforms to a required format (PIN codes, phone numbers, passwords).
4. **Replacement & Sanitization**: Mask confidential data, clean up formatting, or remove illegal characters.
5. **Advanced Splitting**: Break sentences apart using multiple punctuation symbols simultaneously.

---

# 2. Importing and Using the `re` Module

In Python, regular expressions are available out-of-the-box by importing `re`. Most ordinary characters (letters and numbers) match themselves literally.

```python
import re

pattern = r"Python"
text = "I am learning Python."

result = re.search(pattern, text)
if result:
    print("Found:", result.group())
else:
    print("Not found")
```

**Output:**
```text
Found: Python
```

> [!TIP]
> **Always use raw string literals (`r"..."`):**  
> In standard Python strings, `\b` means backspace. In regex, `\b` represents a word boundary. Using `r"\bword\b"` guarantees Python passes the literal backslash directly to the regex engine.

---

# 3. Basic RegEx Syntax

Special characters (meta-characters) endow regex with its expressive power: `[ ]`, `^`, `$`, `.`, `|`, `?`, `*`, `+`, `( )`, `{ }`.

### 3.1 Character Set: `[ ]`
Square brackets match **exactly one character** from a defined set of choices.

```python
import re
print(re.findall(r"[abc]", "cab taxi"))
```
**Output:** `['c', 'a', 'b', 'a', 'a']`

- Ranges can be defined using hyphens:
  - `[a-z]`: Matches any lowercase letter from `a` to `z`.
  - `[A-Z]`: Matches any uppercase letter from `A` to `Z`.
  - `[0-9]`: Matches any ASCII digit from `0` to `9`.
  - `[a-zA-Z0-9]`: Matches any alphanumeric character.

### 3.2 Negated Character Set: `[^ ]`
A caret (`^`) placed immediately after the opening bracket `[` negates the set, matching any character **not** inside the brackets.

```python
import re
print(re.findall(r"[^abc]", "abcXYZ"))
```
**Output:** `['X', 'Y', 'Z']`

> [!WARNING]
> **Don't confuse `^` inside vs outside brackets:**
> - `^abc`: Matches `abc` only at the **very start** of the string.
> - `[^abc]`: Matches any **single character other than** `a`, `b`, or `c`.

### 3.3 Dot: `.` (Any Single Character)
The dot matches any single character **except a newline** (`\n`) by default.

```python
import re
print(re.findall(r"c.t", "cat cot cut c9t"))
```
**Output:** `['cat', 'cot', 'cut', 'c9t']`

If you need the dot to match newline characters as well, supply the flag `re.DOTALL`.

### 3.4 Grouping: `( )` and Non-Capturing Groups `(?: )`
Parentheses group tokens together to apply quantifiers to entire sub-patterns:

```python
import re
print(re.findall(r"(?:abc)+", "abc abcabc xyz"))
```
**Output:** `['abc', 'abcabc']`

- `(abc)` creates a **capturing group** (its contents are stored and returned).
- `(?:abc)` creates a **non-capturing group** (groups for quantifiers without saving memory or altering `findall()` output).

### 3.5 Alternative (OR): `|`
The vertical bar acts as a logical `OR`, matching either the expression before it or after it.

```python
import re
print(re.findall(r"this|that", "this and that"))
```
**Output:** `['this', 'that']`

---

# 4. Quantifiers: How Many Times Can a Pattern Repeat?

Quantifiers determine how many repetitions of the preceding character or group are permitted.

| Quantifier | Meaning | Repetition Count |
| :--- | :--- | :--- |
| `*` | Asterisk / Star | 0 or more times |
| `+` | Plus | 1 or more times |
| `?` | Question Mark | 0 or 1 time (optional) |
| `{n}` | Exact repetition | Exactly $n$ times |
| `{n,}` | Minimum repetition | At least $n$ times |
| `{n,m}` | Range repetition | Between $n$ and $m$ times (inclusive) |

### 4.1 Zero or More: `*`
```python
import re
for value in ["", "a", "aa", "b"]:
    print(repr(value), bool(re.fullmatch(r"a*", value)))
```
**Output:**
```text
'' True
'a' True
'aa' True
'b' False
```

### 4.2 One or More: `+`
```python
import re
for value in ["", "a", "aa", "b"]:
    print(repr(value), bool(re.fullmatch(r"a+", value)))
```
**Output:**
```text
'' False
'a' True
'aa' True
'b' False
```

### 4.3 Zero or One (Optional): `?`
Useful for optional letters or prefixes (e.g., American vs. British spelling, `http` vs. `https`):

```python
import re
print(bool(re.fullmatch(r"colou?r", "color")))   # True
print(bool(re.fullmatch(r"colou?r", "colour")))  # True
print(bool(re.fullmatch(r"colou?r", "colouur"))) # False
```

### 4.4 Exact and Ranged Repetitions: `{n}`, `{n,m}`
```python
import re
print(bool(re.fullmatch(r"\d{4}", "2026")))    # True  (exact 4 digits)
print(bool(re.fullmatch(r"\d{4}", "202")))     # False
print(bool(re.fullmatch(r"a{2,3}", "aa")))     # True  (2 to 3 'a's)
print(bool(re.fullmatch(r"a{2,3}", "aaa")))    # True
print(bool(re.fullmatch(r"a{2,3}", "aaaa")))   # False
```

---

# 5. Special Character Sequences

Python provides convenient shorthand escape sequences for common character types:

| Sequence | Equivalent Character Class | Description |
| :---: | :--- | :--- |
| `\d` | `[0-9]` | Any decimal digit |
| `\D` | `[^0-9]` | Any non-digit character |
| `\w` | `[a-zA-Z0-9_]` (ASCII) | Any word character (letters, digits, underscore) |
| `\W` | `[^a-zA-Z0-9_]` | Any non-word character (punctuation, symbols) |
| `\s` | `[ \t\n\r\f\v]` | Any whitespace character (space, tab, newline) |
| `\S` | `[^ \t\n\r\f\v]` | Any non-whitespace character |
| `\b` | N/A (Zero-width) | Word boundary (transition between word & non-word) |
| `\B` | N/A (Zero-width) | Non-word boundary |

### 5.1 Digits (`\d`) vs Non-Digits (`\D`)
```python
import re
text = "Room A12, Block 5"
print(re.findall(r"\d", text))    # ['1', '2', '5']
print(re.findall(r"\D+", text))   # ['Room A', ', Block ']
```

### 5.2 Word (`\w`) vs Non-Word (`\W`) Characters
Note that underscores (`_`) count as word characters!
```python
import re
text = "Python_3.14!"
print(re.findall(r"\w+", text))   # ['Python_3', '14']
print(re.findall(r"\W+", text))   # ['.', '!']
```

### 5.3 Whitespace (`\s`) vs Non-Whitespace (`\S`)
```python
import re
print(re.findall(r"\s", "Python is easy"))   # [' ', ' ']
print(re.findall(r"\S+", "Python is easy"))  # ['Python', 'is', 'easy']
```

### 5.4 Word Boundary (`\b`) vs Non-Boundary (`\B`)
A word boundary `\b` does not consume any character; it asserts that the current position is located between a word character (`\w`) and a non-word character (`\W`), or at the beginning/end of the string:

```python
import re
text = "cat category bobcat cat"

# Finds 'cat' only as an isolated word
print(re.findall(r"\bcat\b", text))  # ['cat', 'cat']

# Finds 'cat' only when preceded by non-boundary (e.g. inside a word)
print(re.findall(r"\Bcat", "cat category bobcat"))  # ['cat'] (from bobcat)
```

---

# 6. Anchors: Beginning (`^`) and End (`$`)

Anchors match **positions**, not physical characters.
- `^`: Asserts the start of the string (or start of line in multiline mode).
- `$`: Asserts the end of the string (or before a terminating newline).
- `re.fullmatch(pattern, string)`: Matches only if the **entire string** from index 0 to the end fits the pattern.

```python
import re
print(bool(re.search(r"^Python", "Python is useful")))  # True
print(bool(re.search(r"Python$", "I am learning Python"))) # True
print(bool(re.fullmatch(r"\d+", "12345")))             # True
print(bool(re.fullmatch(r"\d+", "123abc")))            # False
```

---

# 7. Python RegEx Methods – In-Depth Explanation and Real-Time Examples

Python provides the built-in `re` module to work with regular expressions. The following eight primary methods are used by software developers and data engineers to search, match, extract, split, replace, and reuse patterns efficiently.

First, always import the module:
```python
import re
```

---

### 7.1 `re.match()` – Match at the Beginning
- **Purpose:** Checks whether a pattern matches strictly at the **very beginning** (index `0`) of a string.
- **Syntax:**
  ```python
  re.match(pattern, string)
  ```

#### Example 1: Successful Match at the Start
```python
import re

text = "Python is easy"
result = re.match(r"Python", text)

if result:
    print("Pattern matched:", result.group())
else:
    print("Pattern not matched")
```
**Output:**
```text
Pattern matched: Python
```

#### Detailed Explanation:
- `r"Python"` is the search pattern.
- `text` is the string being evaluated.
- `re.match()` tests only the start of the string.
- `result.group()` retrieves the actual matching substring from the returned match object.

#### Example 2: When the Pattern is NOT at the Beginning
```python
import re

text = "I am learning Python"
result = re.match(r"Python", text)
print(result)
```
**Output:**
```text
None
```

> [!IMPORTANT]
> **Key Rule for `re.match()`:**  
> Even though `"Python"` exists inside `"I am learning Python"`, it is located at index 14, not index 0. Therefore, `re.match()` immediately fails and returns `None`. **`match()` checks the beginning only!**

---

### 7.2 `re.search()` – Search Anywhere in a String
- **Purpose:** Scans through the entire string and returns a match object for the **first occurrence** that satisfies the pattern.
- **Syntax:**
  ```python
  re.search(pattern, string)
  ```

#### Example 1: Finding a Word Anywhere
```python
import re

text = "I am learning Python"
result = re.search(r"Python", text)

if result:
    print("Pattern found:", result.group())
else:
    print("Pattern not found")
```
**Output:**
```text
Pattern found: Python
```

#### Detailed Explanation:
- `re.search()` scans the entire sequence from left to right until it discovers the first match.
- Unlike `match()`, it does **not** require the match to sit at index 0.
- If found, it returns a `Match` object; if the pattern never occurs, it returns `None`.

#### Example 2: Locating Numerical Data with `\d+`
```python
import re

text = "Student age is 21"
result = re.search(r"\d+", text)

if result:
    print("Extracted Age:", result.group())
```
**Output:**
```text
Extracted Age: 21
```
Here, `\d+` instructs the engine to find the first sequence containing one or more consecutive digits.

> [!TIP]
> **Rule of Thumb:** Use `search()` when looking for the first instance of a pattern anywhere in an unformatted sentence.

---

### 7.3 `re.findall()` – Find All Non-Overlapping Matches
- **Purpose:** Scans the entire string from start to finish and returns **all non-overlapping matches as a Python list**.
- **Syntax:**
  ```python
  re.findall(pattern, string)
  ```

#### Example 1: Extracting All Quantities and Numbers
```python
import re

text = "I have 10 pens, 20 pencils and 30 books"
result = re.findall(r"\d+", text)
print(result)
```
**Output:**
```python
['10', '20', '30']
```

#### Example 2: Extracting Repeated Keywords
```python
import re

text = "Python Java Python C"
result = re.findall(r"Python", text)
print(result)
```
**Output:**
```python
['Python', 'Python']
```

#### Example 3: Extracting Character Classes (e.g., All Lowercase Vowels)
```python
import re

text = "education"
result = re.findall(r"[aeiou]", text)
print(result)
```
**Output:**
```python
['e', 'u', 'a', 'i', 'o']
```

> [!NOTE]
> **Capturing Groups Caveat:**  
> If your pattern contains one or more capturing groups `(...)`, `findall()` returns a list of the **captured groups** (or tuples of groups if multiple groups exist) rather than the entire match string. To preserve grouping without altering `findall()`, use non-capturing groups `(?:...)`.

---

### 7.4 `re.finditer()` – Find Matches with Exact Coordinate Positions
- **Purpose:** Returns an iterator yielding `Match` objects for all non-overlapping matches. Essential when you require **both the matched value and its starting/ending character coordinates**.
- **Syntax:**
  ```python
  re.finditer(pattern, string)
  ```

#### Real-Time Example: Log & Coordinate Profiling
```python
import re

text = "Age 21, Marks 95"

for result in re.finditer(r"\d+", text):
    print("Value:", result.group())
    print("Start:", result.start())
    print("End:  ", result.end())
    print("Span: ", result.span())
    print("---")
```
**Output:**
```text
Value: 21
Start: 4
End:   6
Span:  (4, 6)
---
Value: 95
Start: 14
End:   16
Span:  (14, 16)
---
```

#### Detailed Coordinate Breakdown:
- `result.group()`: The extracted string (`"21"`).
- `result.start()`: The starting 0-based index (`4`).
- `result.end()`: The ending exclusive slice boundary (`6`). The characters occupy string indices 4 and 5 (`text[4:6] == "21"`).
- `result.span()`: Convenient tuple representation `(start, end)`.

> [!TIP]
> Use `re.finditer()` over `re.findall()` when building syntax highlighters, search term highlights, or text replacement tools where exact byte/character positions are needed!

---

### 7.5 `re.fullmatch()` – Match the Entire String (Strict Validation)
- **Purpose:** Checks whether the **entire input string** matches the pattern from index `0` through the very last character.
- **Syntax:**
  ```python
  re.fullmatch(pattern, string)
  ```

#### Example 1: Exact 4-Digit Number Validation
```python
import re

print(bool(re.fullmatch(r"\d{4}", "2026")))     # True  (exact 4 digits)
print(bool(re.fullmatch(r"\d{4}", "202")))      # False (too short, only 3 digits)
print(bool(re.fullmatch(r"\d{4}", "2026abc")))   # False (extra characters rejected)
```

#### Example 2: Real-World 6-Digit Postal PIN Code Validator
```python
import re

def validate_pin(pin):
    # Rule: 6 digits, first digit cannot be 0 (1-9)
    if re.fullmatch(r"[1-9]\d{5}", pin):
        return "Valid PIN format"
    else:
        return "Invalid PIN format"

print(validate_pin("600028"))  # Valid PIN format
print(validate_pin("012345"))  # Invalid PIN format (starts with 0)
print(validate_pin("5600018")) # Invalid PIN format (7 digits)
```

> [!IMPORTANT]
> `re.fullmatch()` eliminates the need to explicitly write `^` and `$` around your pattern. It guarantees 100% full-string conformance.

---

### 7.6 `re.split()` – Split Text Using Dynamic Patterns
- **Purpose:** Splits a string into a list of components wherever the regular expression pattern matches.
- **Syntax:**
  ```python
  re.split(pattern, string, maxsplit=0)
  ```

#### Example 1: Standard Split by Punctuation
```python
import re

text = "apple,banana,orange"
result = re.split(r",", text)
print(result)
```
**Output:**
```python
['apple', 'banana', 'orange']
```

#### Example 2: Splitting Across Diverse Heterogeneous Delimiters
```python
import re

text = "Python,Java;C++ HTML   Rust"
# Splitting on any mix of commas, semicolons, or whitespace sequences
result = re.split(r"[,;\s]+", text)
print(result)
```
**Output:**
```python
['Python', 'Java', 'C++', 'HTML', 'Rust']
```

#### Explanation:
- The character class `[,;\s]` matches either a comma `,`, semicolon `;`, or whitespace character `\s`.
- The `+` quantifier ensures consecutive delimiters (like `; ` or multiple spaces) are treated as a single delimiter, preventing empty strings in the output.

---

### 7.7 `re.sub()` – Find and Replace Matching Text
- **Purpose:** Replaces every non-overlapping occurrence of a pattern with a replacement string.
- **Syntax:**
  ```python
  re.sub(pattern, replacement, string, count=0)
  ```

#### Example 1: Masking Confidential Information (e.g., Phone Digits)
```python
import re

text = "Contact customer at 9876543210 immediately."
masked_text = re.sub(r"\d", "*", text)
print(masked_text)
```
**Output:**
```text
Contact customer at ********** immediately.
```

#### Example 2: Multi-Option Word Replacement (OR `|`)
```python
import re

text = "blue socks and red shoes"
result = re.sub(r"blue|red", "black", text)
print(result)
```
**Output:**
```text
black socks and black shoes
```

#### Example 3: Normalizing Messy Consecutive Whitespace
```python
import re

raw_text = "Python     is    extremely      fast   to write"
clean_text = re.sub(r"\s+", " ", raw_text)
print(clean_text)
```
**Output:**
```text
Python is extremely fast to write
```

> [!NOTE]
> Strings in Python are **immutable**. `re.sub()` never mutates the original string; it always returns a **new, modified string**.

---

### 7.8 `re.compile()` – Compile Patterns for High-Speed Reuse
- **Purpose:** Pre-compiles a regular expression pattern into a reusable `Pattern` object.
- **Syntax:**
  ```python
  pattern = re.compile(pattern, flags=0)
  ```

#### When to use `re.compile()`:
When your application applies the exact same regex pattern hundreds or thousands of times (e.g., inside a `for` loop processing an entire server log file), pre-compiling avoids the overhead of re-parsing the regex syntax on every iteration.

#### Example 1: Reusing a Pattern Across Multiple Datasets
```python
import re

# Compile once
digit_pattern = re.compile(r"\d+")

# Reuse multiple times
marks = digit_pattern.findall("Age 21, Marks 95")
years = digit_pattern.findall("Session 2026 Batch 02")

print("Marks:", marks)  # ['21', '95']
print("Years:", years)  # ['2026', '02']
```

#### Example 2: Calling Methods Directly on the Compiled Pattern Object
A compiled `Pattern` object provides its own built-in methods: `.search()`, `.match()`, `.findall()`, `.finditer()`, `.fullmatch()`, `.split()`, and `.sub()`:

```python
import re

py_pattern = re.compile(r"Python")
result = py_pattern.search("I am learning Python today")

if result:
    print("Found match:", result.group())  # 'Python'
```

---

### 7.9 Side-by-Side Comparison of All Eight Methods

| Method | Primary Purpose | Returned Data Type | When to Choose |
| :--- | :--- | :---: | :--- |
| `re.match()` | Test pattern strictly at the **start** | `Match` object or `None` | Verifying leading command prefixes or line start tokens. |
| `re.search()` | Find the **first** match anywhere | `Match` object or `None` | Locating a keyword, timestamp, or code anywhere in a string. |
| `re.findall()` | Extract **all** matches | `list` of strings/tuples | Quick extraction of all phone numbers, prices, or tokens. |
| `re.finditer()` | Extract **all** matches with **index spans** | Iterator of `Match` objects | Highlighting keywords, logging index coordinates, large files. |
| `re.fullmatch()` | Validate the **entire** string | `Match` object or `None` | Input validation (passwords, PIN codes, emails, usernames). |
| `re.split()` | Split string on dynamic delimiters | `list` of strings | Parsing CSV/log lines with multiple variable separators. |
| `re.sub()` | Replace matched text | `str` (new string) | Data cleaning, masking confidential data, normalizing spaces. |
| `re.compile()` | Cache and reuse a regex pattern | `Pattern` object | High-throughput loops, web scrapers, data pipelines. |

---

### 7.10 The Ultimate 1-Screen Quick Revision Sandbox

Students can run this single unified script to instantly inspect and compare all 8 methods on the exact same input string:

```python
import re

text = "Python 101 and Python 202"

# 1. match(): Checks only start
print("1. match:    ", re.match(r"Python", text).group())

# 2. search(): First occurrence anywhere
print("2. search:   ", re.search(r"\d+", text).group())

# 3. findall(): All matches as a list
print("3. findall:  ", re.findall(r"\d+", text))

# 4. finditer(): Matches with position coordinates
print("4. finditer: ")
for item in re.finditer(r"\d+", text):
    print(f"   Value: {item.group()}, Span: {item.span()}")

# 5. fullmatch(): Strict whole-string check
print("5. fullmatch:", bool(re.fullmatch(r"\d+", "123")))

# 6. split(): Multi-delimiter separation
print("6. split:    ", re.split(r"\s+", text))

# 7. sub(): Text replacement
print("7. sub:      ", re.sub(r"\d+", "XXX", text))

# 8. compile(): Reusable compiled pattern
pattern = re.compile(r"Python")
print("8. compile:  ", pattern.findall(text))
```

#### Console Output:
```text
1. match:     Python
2. search:    101
3. findall:   ['101', '202']
4. finditer: 
   Value: 101, Span: (7, 10)
   Value: 202, Span: (22, 25)
5. fullmatch: True
6. split:     ['Python', '101', 'and', 'Python', '202']
7. sub:       Python XXX and Python XXX
8. compile:   ['Python', 'Python']
```

> [!TIP]
> **Summary Memory Anchor:**  
> - **`match`** = Front door check.  
> - **`search`** = First room check.  
> - **`findall`** = Search the whole house.  
> - **`fullmatch`** = Measure the whole house.  
> - **`split`** = Tear down the walls.  
> - **`sub`** = Repaint the walls.


---

# 8. Match Objects & Methods

When `re.search()` or `re.match()` finds a match, it returns a **Match object**. If nothing matches, it returns `None`.

```python
import re
result = re.search(r"a*b", "fooaaabcde")

if result:
    print("Match text:  ", result.group())   # 'aaab'
    print("Start index: ", result.start())   # 3
    print("End index:   ", result.end())     # 7
    print("Span tuple:  ", result.span())    # (3, 7)
```

> [!CAUTION]
> Always verify `if result is not None:` before invoking `.group()`, otherwise your code will raise an `AttributeError: 'NoneType' object has no attribute 'group'`.

---

# 9. Capturing Groups and Named Groups

Parentheses capture sub-portions of a pattern, allowing individual parts to be accessed by index or name:

```python
import re
result = re.search(r"(\d{2})-(\d{2})-(\d{4})", "Date: 12-10-2026")

if result:
    print("Full match (0):", result.group(0)) # '12-10-2026'
    print("Day (1):       ", result.group(1)) # '12'
    print("Month (2):     ", result.group(2)) # '10'
    print("Year (3):      ", result.group(3)) # '2026'
    print("All groups:    ", result.groups())   # ('12', '10', '2026')
```

### Named Groups: `(?P<name>...)`
Named groups make code readable and self-documenting:

```python
import re
pattern = r"(?P<username>\w+)@(?P<domain>(\w+\.)+(com|org|net|edu))"
result = re.match(pattern, "finin@cs.umbc.edu")

if result:
    print("Username:", result.group("username"))  # 'finin'
    print("Domain:  ", result.group("domain"))    # 'cs.umbc.edu'
```

---

# 10. Backreferences (`\1`, `\2`)

A **backreference** matches the exact same text that was captured earlier by a numbered group.

### Finding Repeated Consecutive Words:
```python
import re
text = "This is is a test test"
# \1 refers to the text matched by the first (\w+)
matches = re.findall(r"\b(\w+)\s+\1\b", text)
print(matches)  # ['is', 'test']
```

### Finding Repeated Consecutive Characters:
```python
import re
# Matches doubled letters like 'oo', 'kk', 'ee' in bookkeeper
print(re.findall(r"(.)\1", "bookkeeper"))  # ['o', 'k', 'e']
```

---

# 11. Greedy vs. Non-Greedy (Lazy) Matching

Standard quantifiers (`*`, `+`, `{m,n}`) are **greedy**: they consume as much text as possible while still allowing the pattern to match. Adding a question mark `?` makes them **non-greedy (lazy)**.

```python
import re
text = "<b>Python</b><b>Java</b>"

# Greedy: consumes from first <b> to last </b>
print(re.findall(r"<b>.*</b>", text))   # ['<b>Python</b><b>Java</b>']

# Non-greedy: stops at the earliest closing </b>
print(re.findall(r"<b>.*?</b>", text))  # ['<b>Python</b>', '<b>Java</b>']
```

| Greedy | Non-Greedy (Lazy) | Description |
| :---: | :---: | :--- |
| `*` | `*?` | 0 or more, minimal match |
| `+` | `+?` | 1 or more, minimal match |
| `?` | `??` | 0 or 1, minimal match |
| `{n,m}` | `{n,m}?` | Between $n$ and $m$, minimal match |

---

# 12. Lookahead and Lookbehind Assertions

Lookarounds match a position based on what follows or precedes it, **without consuming or including that text in the match**.

| Syntax | Type | Condition |
| :--- | :--- | :--- |
| `(?=...)` | Positive Lookahead | Succeeds if pattern matches **immediately after** |
| `(?!...)` | Negative Lookahead | Succeeds if pattern **does not match** immediately after |
| `(?<=...)` | Positive Lookbehind | Succeeds if pattern matches **immediately before** |
| `(?<!...)` | Negative Lookbehind | Succeeds if pattern **does not match** immediately before |

### Examples:
```python
import re

# 1. Positive Lookahead: Match numbers only if followed by 'kg'
text1 = "Weight: 60kg, Height: 170cm, Load: 25kg"
print(re.findall(r"\d+(?=kg)", text1))  # ['60', '25']

# 2. Negative Lookahead: Find words that contain NO digits
text2 = "item1 item apple2 apple"
print(re.findall(r"\b(?!\w*\d)\w+\b", text2))  # ['item', 'apple']

# 3. Positive Lookbehind: Extract amount preceded by Rupee sign ₹
text3 = "Price ₹500, delivery ₹40"
print(re.findall(r"(?<=₹)\d+", text3))  # ['500', '40']

# 4. Negative Lookbehind: Extract numbers NOT preceded by ₹
text4 = "₹500, $300, 200"
print(re.findall(r"(?<!₹)\b\d+\b", text4))  # ['300', '200']
```

> [!NOTE]
> Python's standard `re` module requires lookbehind patterns `(?<=...)` to have a **fixed length** (e.g., `(?<=abc)` is valid, but `(?<=a+)` raises an error).

---

# 13. Regex Compilation Flags

Flags alter the execution behavior of pattern matching:

| Flag | Short Form | Effect |
| :--- | :---: | :--- |
| `re.IGNORECASE` | `re.I` | Case-insensitive matching |
| `re.MULTILINE` | `re.M` | `^` and `$` match at line breaks (`\n`), not just string boundaries |
| `re.DOTALL` | `re.S` | The dot `.` matches any character including newline `\n` |
| `re.ASCII` | `re.A` | Restricts `\w`, `\d`, `\s` to ASCII characters only |
| `re.VERBOSE` | `re.X` | Allows formatting with whitespace and inline `#` comments |

### Example: Verbose Mode for Complex Patterns
```python
import re

pattern = re.compile(
    r"""
    ^          # Start of string
    [A-Z]      # First character uppercase
    [a-z]+     # One or more lowercase letters
    \d{2}      # Exactly two trailing digits
    $          # End of string
    """,
    re.VERBOSE
)

print(bool(pattern.fullmatch("Python25")))  # True
print(bool(pattern.fullmatch("python25")))  # False
```

---

# 14. 12 Practical Real-World Programs

Here are the 12 complete, production-ready programs from the lecture slides:

### Program 1: Extract All Numbers
```python
import re
text = "I bought 3 books for 450 rupees and 2 pens for 30 rupees."
print(re.findall(r"\d+", text))
# Output: ['3', '450', '2', '30']
```

### Program 2: Count Digits in String
```python
import re
text = "Python2026Programming"
print("Number of digits:", len(re.findall(r"\d", text)))
# Output: Number of digits: 4
```

### Program 3: Sanitize Text (Remove Special Characters)
```python
import re
text = "Hello@Python#2026!"
print(re.sub(r"[^a-zA-Z0-9 ]", "", text))
# Output: HelloPython2026
```

### Program 4: Count Word-Like Sequences
```python
import re
text = "Python is easy to learn"
words = re.findall(r"\b\w+\b", text)
print("Word count:", len(words))
# Output: Word count: 5
```

### Program 5: Validate 6-Digit PIN Code (Non-Zero First Digit)
```python
import re
pin = "600028"

if re.fullmatch(r"[1-9]\d{5}", pin):
    print("Valid PIN format")
else:
    print("Invalid PIN format")
# Output: Valid PIN format
```

### Program 6: Validate Indian 10-Digit Mobile Number
```python
import re
mobile = "9876543210"

# Must begin with 6, 7, 8, or 9 and have 10 digits
if re.fullmatch(r"[6-9]\d{9}", mobile):
    print("Valid mobile format")
else:
    print("Invalid mobile format")
# Output: Valid mobile format
```

### Program 7: Extract Email Addresses
```python
import re
text = """
Contact: student@example.com
Support: help.team@company.in
Invalid: student@
"""
pattern = r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b"
print(re.findall(pattern, text))
# Output: ['student@example.com', 'help.team@company.in']
```

### Program 8: Strong Password Format Validator (Using Lookaheads)
Requires: $\ge 8$ chars, at least 1 uppercase, 1 lowercase, 1 digit, 1 special char (`@#$%`).
```python
import re
password = "Code#2026Secure"
pattern = r"(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%]).{8,}"

if re.fullmatch(pattern, password):
    print("Password format is valid")
else:
    print("Password does not meet requirements")
# Output: Password format is valid
```

### Program 9: Extract Dates in `DD-MM-YYYY` Format
```python
import re
text = "Classes start on 12-10-2026 and end on 30-11-2026."
print(re.findall(r"\b\d{2}-\d{2}-\d{4}\b", text))
# Output: ['12-10-2026', '30-11-2026']
```

### Program 10: Split by Multiple Punctuation Separators
```python
import re
text = "Python,Java;C++ HTML"
print(re.split(r"[,;\s]+", text))
# Output: ['Python', 'Java', 'C++', 'HTML']
```

### Program 11: Normalize Consecutive Whitespaces
```python
import re
text = "Python     is    easy      to learn"
print(re.sub(r"\s+", " ", text))
# Output: Python is easy to learn
```

### Program 12: Find Words Beginning with a Capital Letter
```python
import re
text = "Abhijith teaches Python at Saveetha College"
print(re.findall(r"\b[A-Z][a-z]*\b", text))
# Output: ['Abhijith', 'Python', 'Saveetha', 'College']
```

---

# 15. Pig Latin Case Study (From Slides)

### Rules for this Classroom Example:
1. If a word starts with one or more consonants, move those consonants to the end and append `"ay"`.
2. Otherwise (starts with a vowel), append `"zay"`.

### Pattern Construction:
Pattern: `r"([bcdfghjklmnpqrstvwxyz]+)(\w+)"`
- **Group 1:** Captures one or more lowercase consonants at the word start.
- **Group 2:** Captures the remaining word characters.

```python
import re

pattern = re.compile(r"([bcdfghjklmnpqrstvwxyz]+)(\w+)")

def piglatin_word(word):
    match = pattern.match(word)
    if match:
        consonants = match.group(1)
        rest = match.group(2)
        return rest + consonants + "ay"
    else:
        return word + "zay"

def piglatin(text):
    return " ".join(piglatin_word(word) for word in text.split())

print(piglatin("hello apple string"))
# Output: ellohay applezay ingstray
```

### Step-by-Step Execution Trace:
- `"hello"`: Consonants = `"h"`, Rest = `"ello"` $\rightarrow$ `"ello"` + `"h"` + `"ay"` = `"ellohay"`.
- `"apple"`: Starts with vowel `'a'` (no match on leading consonants) $\rightarrow$ `"apple"` + `"zay"` = `"applezay"`.
- `"string"`: Consonants = `"str"`, Rest = `"ing"` $\rightarrow$ `"ing"` + `"str"` + `"ay"` = `"ingstray"`.

---

# 16. Common Mistakes & Traps to Avoid

1. **Using `re.match()` instead of `re.search()`:**  
   `re.match()` only looks at index 0. If your pattern occurs mid-string, `re.match()` returns `None`.
2. **Forgetting that `*` allows zero occurrences:**  
   `r"a*"` matches an empty string `""` successfully! Use `+` if you require at least one character.
3. **Using unescaped dot `.` for a literal period:**  
   `r"google.com"` matches `"googleXcom"`. Use `r"google\.com"` to match a literal period.
4. **Omitting the `r` raw string prefix:**  
   Writing `"\b"` in regular strings creates an ASCII backspace. Always use `r"\b"`.
5. **Capturing groups altering `re.findall()` output:**  
   When capturing groups are present, `re.findall()` returns tuples of groups rather than full matches. Use `(?:...)` if you only need grouping without capturing.
6. **Calling `.group()` on a `None` result:**  
   Always check `if match:` before calling methods on the result object.
7. **Assuming Regex guarantees real-world semantic validity:**  
   Matching `\d{2}-\d{2}-\d{4}` validates syntax shape, not that `31-02-2026` is a valid calendar date!
8. **Using complex regex to parse HTML/XML:**  
   HTML is not a regular language. Use `BeautifulSoup` or `lxml` for structured DOM parsing.

---

# 17. Practice Questions

### Beginner:
1. Extract all numbers from `"Python 2026 has 3 units and 25 lessons."`
2. Extract all lowercase vowels from a user-supplied string.
3. Replace multiple consecutive spaces with a single space.

### Intermediate:
4. Validate that an input contains exactly six digits and does not start with zero (`0`).
5. Extract all standard email-like addresses from a multi-line paragraph.
6. Find consecutive repeated words, such as `"Python Python is easy easy"`.

### Advanced:
7. Validate a password with at least eight characters, one uppercase, one lowercase, one digit, and one special symbol using lookaheads.
8. Extract dates in `DD-MM-YYYY` format and convert them to `YYYY/MM/DD` using `re.sub()` with replacement group backreferences.
9. Extract IP-address-like patterns (`\b(?:\d{1,3}\.){3}\d{1,3}\b`) from server logs and explain why regex alone cannot verify IP validity.

---

# 18. Quick Revision Cheat Sheet

| Symbol | Meaning | Example | Matches |
| :---: | :--- | :--- | :--- |
| `.` | Any character except `\n` | `a.b` | `acb`, `a1b` |
| `[abc]` | One character from the set | `[aeiou]` | Any vowel |
| `[^abc]` | One character NOT in the set | `[^0-9]` | Non-digit |
| `*` | 0 or more occurrences | `ab*` | `a`, `ab`, `abbb` |
| `+` | 1 or more occurrences | `ab+` | `ab`, `abbb` |
| `?` | 0 or 1 occurrence | `colou?r` | `color`, `colour` |
| `{n}` | Exactly $n$ times | `\d{4}` | `2026` |
| `{n,m}` | Between $n$ and $m$ times | `\d{2,4}` | `12`, `123`, `1234` |
| `^` | Start of string / line | `^Hello` | `"Hello world"` |
| `$` | End of string / line | `end$` | `"The end"` |
| `\d` / `\D` | Digit / Non-digit | `\d+` | Numbers |
| `\w` / `\W` | Word / Non-word char | `\w+` | Variable names |
| `\s` / `\S` | Whitespace / Non-whitespace | `\s+` | Spaces, tabs |
| `\b` / `\B` | Word boundary / Non-boundary | `\bcat\b` | Whole word `"cat"` |
| `(abc)` | Capturing group | `(\d{2})-(\d{2})` | Groups `1` and `2` |
| `(?:abc)` | Non-capturing group | `(?:abc)+` | Repeated `"abc"` |
| `(?=...)` | Positive lookahead | `\d+(?=kg)` | Number before `"kg"` |
| `(?<=...)` | Positive lookbehind | `(?<=₹)\d+` | Number after `"₹"` |

---

# 19. Summary & Learning Path

1. **Master the Primitives:** Start with raw strings (`r""`), character classes `[abc]`, and quantifiers `*`, `+`, `?`.
2. **Learn Key Functions:** Practice the differences between `match()` (start), `search()` (first), and `findall()` (all).
3. **Harness Groups:** Use `( )` for data extraction and `(?P<name>)` for clean code.
4. **Leverage Lookarounds:** Apply `(?=...)` and `(?<=...)` for sophisticated parsing without consuming text.
5. **Test Thoroughly:** Always test your regex patterns against edge cases, empty strings, and adversarial inputs.
