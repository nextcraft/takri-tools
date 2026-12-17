---
name: takri-verify
description: Lints Unicode Takri and round-trips it to Devanagari/Roman. Use when a file already contains Takri, when checking agent output, or when the user asks to verify, lint, or decode Takri.
---

# Takri verify

## Rules

- Do not accept Takri that was typed by a model from memory.
- Run `lint` on the Takri string or file. Lint follows Unicode 18.0.0: only the 68 assigned characters in U+11680–U+116CF are valid, and reserved slots are `unassigned_takri`.
- Run `decode` and compare the Devanagari to the author’s intended meaning.
- Report each issue `code` and `message`. When a note includes `suggestion`, show it and leave the Takri unchanged unless the user asks to apply it.
- `traditional_conjunct` and `nukta` are informational. `ok` stays true when those are the only notes.
- `decomposed_vowel`, `geminate_cluster`, and `other_cluster` mean the literal Unicode is not traditional Takri spelling. Do not silently rewrite it.

## Commands

```bash
npx @nextcraft/takri lint path/to/file.txt
npx @nextcraft/takri decode "𑚝𑚢𑚨𑚶𑚙𑚲"
```

MCP tools: `lint`, `decode`.

Report `ok`, each issue `code`/`message`/`suggestion`, and the decoded Devanagari.
