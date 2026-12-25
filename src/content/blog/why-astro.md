---
title: Why I moved my site to Astro
description: Less JavaScript, more content.
date: 2026-10-14
tags: [web, astro]
---

## Static by default

A personal site is mostly text. Astro renders everything to HTML at build time and ships no JavaScript unless you ask for it — this site ships a few hundred bytes, just for the theme toggle.

## Content collections

Posts are plain Markdown files with typed frontmatter. If a date is missing or malformed, the build fails instead of the page.

## Deploying

A single GitHub Actions workflow builds the site and publishes it to GitHub Pages on every push to `main`.
