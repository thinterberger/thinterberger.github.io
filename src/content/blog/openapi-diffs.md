---
title: OpenAPI diffs humans can read
description: How to spot breaking changes before your clients do.
date: 2026-09-02
tags: [api, openapi]
---

## Not all changes are equal

Adding an optional field is harmless. Removing one, tightening a type or making a parameter required breaks someone's integration.

## Diff the meaning, not the text

A line-based diff of two specs is noise. Comparing the resolved schemas tells you what actually changed for a client — and whether it is breaking.

## Make it part of CI

Run the check on every pull request that touches the spec, and fail the build on breaking changes unless the version is bumped.
