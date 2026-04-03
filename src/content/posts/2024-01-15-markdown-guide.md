---
title: Markdown Style Guide
subtitle: Everything this theme supports
date: 2024-01-15
author: Your Name
catalog: true
tags:
  - guide
  - markdown
---

# Headings

Headings from `h1` through `h6` are supported. Hover over any heading to see the anchor link.

## Second Level

### Third Level

#### Fourth Level

# Paragraphs

Regular paragraphs are rendered with comfortable line-height and spacing. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

# Emphasis

- **Bold text** using `**`
- *Italic text* using `*`
- ~~Strikethrough~~ using `~~`
- `Inline code` using backticks

# Links

[External link](https://astro.build) to Astro's website.

# Blockquotes

> This is a blockquote. It can span multiple lines and is styled with a left border.
>
> — Someone wise

# Lists

Unordered:

- First item
- Second item
  - Nested item
- Third item

Ordered:

1. First step
2. Second step
3. Third step

# Code Blocks

```python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

for i in range(10):
    print(fibonacci(i))
```

# Tables

| Feature | Status |
|---------|--------|
| Markdown | ✅ Supported |
| Code Highlighting | ✅ Shiki |
| Table of Contents | ✅ Catalog |
| Comments | ✅ Giscus |
| RSS Feed | ✅ Built-in |
| Responsive | ✅ Mobile-first |

# Images

Images are centered and responsive by default. Just use standard markdown:

```markdown
![Alt text](https://example.com/image.jpg)
```

# Horizontal Rule

---

That's it! This theme supports all standard GFM features.
