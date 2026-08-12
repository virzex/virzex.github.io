# Virzex Blog

A custom Jekyll blog for GitHub Pages.

## Publish a post

Create a Markdown file inside `_posts` named `YYYY-MM-DD-title.md` and begin it with:

```yaml
---
title: Your article title
description: A short description shown on the homepage.
category: Evasion
tags: [evasion]
read_time: 8
---
```

Write the article below that block using Markdown headings, paragraphs, lists, and code fences. Use `Evasion` or `Red Teaming` as the category.

## Configure links

Edit `_config.yml` and replace the values under `social` with the correct GitHub and LinkedIn URLs.

## GitHub Pages

Create a public repository named `virzex.github.io`, upload these files to its `main` branch, then select **Settings → Pages → Deploy from a branch → main / root**.
