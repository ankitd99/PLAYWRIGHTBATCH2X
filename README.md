# Playwright Batch 2x

This repository is used to learn **Playwright** using **JavaScript** and **TypeScript**. It contains chapter-wise code examples, exercises, and reference materials covering JavaScript fundamentals, identifiers, literals, comments, variables, functions, scope, hoisting, and VS Code shortcuts.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Repository Structure](#repository-structure)
3. [Chapters](#chapters)
4. [Getting Started](#getting-started)
5. [VS Code Shortcuts](#vs-code-shortcuts)
6. [JavaScript Naming Conventions Covered](#javascript-naming-conventions-covered)
7. [Contributing](#contributing)

---

## Project Overview

| Detail | Information |
|--------|-------------|
| **Topic** | Playwright Automation Testing |
| **Languages** | JavaScript, TypeScript |
| **Platform** | Cross-platform (macOS, Windows, Linux) |
| **Runtime** | Node.js |

This repo serves as a learning companion for the Playwright Batch 2x course, starting with JavaScript basics and progressing toward advanced Playwright concepts.

---

## Repository Structure

```
PlaywrightBatch2x/
├── chapter_01_Basics/                          # JavaScript Basics & Setup
│   ├── 01_Basics.js
│   ├── 02_JS.js
│   ├── 03_JS_Verify_Setup.js
│   └── 04_HotCode.js
├── chapter_02_Javascript_Concepts/             # Core JS Concepts
│   └── 05_JS_Basics.js
├── chapter_03_Identifier_Literals/             # Identifiers, Literals & Shortcuts
│   ├── 06_Identfier_Rules
│   ├── 07_Identifier_Part2.js
│   ├── 08_Comments.js
│   ├── javascript_identifiers.js
│   ├── VS_Code_MAC_Keyboardshortcut.md
│   └── VS_Code_WIN_Keyboardshortcut.md
├── chapter_04_Javascript_Concepts/             # Variables, Functions, Scope & Hoisting
│   ├── 09_var_let_cons.js
│   ├── 10_functions.js
│   ├── 11_var_explained.js
│   ├── 12_let_people_love.js
│   ├── 13_const_explained.js
│   ├── 14_var_functionscoped.js
│   ├── 15_let_scope.js
│   ├── 16_Hoisting.js
│   └── 17_hoisting_fn.js
└── README.md                                   # You are here!
```

---

## Chapters

### Chapter 01: Basics
| File | Description |
|------|-------------|
| `01_Basics.js` | Hello World program |
| `02_JS.js` | Variables, loops, and functions |
| `03_JS_Verify_Setup.js` | Verify Node.js setup and platform info |
| `04_HotCode.js` | Function calls in a loop |

### Chapter 02: JavaScript Concepts
| File | Description |
|------|-------------|
| `05_JS_Basics.js` | Variable declaration with `var` |

### Chapter 03: Identifiers, Literals & Comments
| File | Description |
|------|-------------|
| `06_Identfier_Rules` | Rules for valid JS identifiers |
| `07_Identifier_Part2.js` | Naming conventions (camelCase, PascalCase, snake_case, Hungarian, etc.) |
| `08_Comments.js` | Single-line and multi-line comments |
| `javascript_identifiers.js` | Comprehensive examples of valid vs invalid identifiers |

### Chapter 04: Variables, Functions, Scope & Hoisting
| File | Description |
|------|-------------|
| `09_var_let_cons.js` | Overview of `var`, `let`, and `const` |
| `10_functions.js` | Functions in JavaScript |
| `11_var_explained.js` | `var` explained |
| `12_let_people_love.js` | `let` declarations |
| `13_const_explained.js` | `const` explained |
| `14_var_functionscoped.js` | `var` function scope |
| `15_let_scope.js` | `let` block scope |
| `16_Hoisting.js` | Hoisting concepts |
| `17_hoisting_fn.js` | Function hoisting |

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine
- [VS Code](https://code.visualstudio.com/) (recommended editor)

### Run a JavaScript File
```bash
node chapter_01_Basics/01_Basics.js
```

### Verify Your Setup
```bash
node chapter_01_Basics/03_JS_Verify_Setup.js
```

---

## VS Code Shortcuts

Quick reference guides are available for both macOS and Windows:

| Platform | File |
|----------|------|
| macOS | [`VS_Code_MAC_Keyboardshortcut.md`](chapter_03_Identifier_Literals/VS_Code_MAC_Keyboardshortcut.md) |
| Windows | [`VS_Code_WIN_Keyboardshortcut.md`](chapter_03_Identifier_Literals/VS_Code_WIN_Keyboardshortcut.md) |

---

## JavaScript Naming Conventions Covered

| Convention | Example | Use Case |
|------------|---------|----------|
| **camelCase** | `firstName` | Variables, functions |
| **PascalCase** | `FullName` | Classes, constructors, React components |
| **snake_case** | `full_name` | Constants, configuration (legacy/PHP style) |
| **SCREAMING_SNAKE_CASE** | `FULL_NAME` | Constants |
| **Hungarian Notation** | `strName`, `nAge` | Legacy type-prefixed naming |
| **_underscore prefix** | `_privateVar` | "Private" by convention |
| **$dollar prefix** | `$jqueryVar` | jQuery / DOM element convention |
| **kebab-case** | `full-name` | **NOT VALID** as JS identifier |

---

## Contributing

This is a personal learning repository. Feel free to fork and use it for your own Playwright + JavaScript learning journey.

---

> **Note:** This repo is actively updated as the course progresses. New chapters and examples will be added regularly.
