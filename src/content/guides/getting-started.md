---
title: Getting started with Alur
description: Write your first entry, switch between Day and All views, and organise notes with tags, moods, and bookmarks.
tag: Guide
order: 1
updated: 2026-12-13
appVersion: 0.2.2
---

Alur is a calm, local-first timeline journal. Everything you write lives privately on your device first, so you can open the app and write offline without creating an account.

## Writing your first entry

Tap the **+** button at the bottom right to open the distraction-free editor. Entries are stamped with the current date and time, which you can adjust in the editor header if you are logging something from earlier.

Your writing saves automatically as you type. When you close the editor, Alur flushes any pending changes to local storage and returns you to the same scroll position on the timeline.

The editor supports rich text via toolbar buttons or standard Markdown shortcuts:

- Headings (`#`, `##`, `###`)
- Bold and italic
- Bullet lists, numbered lists, and interactive checklists
- Blockquotes and code blocks

<aside class="callout-tip">
  <span class="callout-title">Tip</span>
  Titles, entry types, tags, and moods are all optional. You can write a quick three-line thought or a long-form reflection without filling in any metadata.
</aside>

## Navigating the timeline

At the top of the timeline, you can switch between two views:

- **Day** shows entries for the selected date, paired with the 7-day strip and monthly calendar picker.
- **All** shows your entire journal as one continuous chronological stream with date headers.

<figure class="alur-figure">
  <picture>
    <source srcset="/images/timeline-dark.jpg" media="(prefers-color-scheme: dark)" />
    <img class="alur-figure-phone" src="/images/timeline-light.jpg" alt="Alur vertical timeline showing Day and All views, entry filters, chronological timestamps, and tags" width="540" height="960" loading="lazy" decoding="async" />
  </picture>
  <figcaption>Alur's vertical timeline automatically matches your chosen light or soft-dark theme.</figcaption>
</figure>

You can toggle sort order between **Newest** first and **Oldest** first. Your view and sort preferences are remembered across sessions.

## Tags, moods, bookmarks, and entry types

Every entry can optionally carry:

- **Entry type:** `Journal`, `Note`, or `Event` to distinguish reflections from quick notes or dated events.
- **Tags:** Tap the tags field to pick from existing tags (sorted by recent use) or add a new `#tag`. Tapping a `#tag` on any timeline card opens Search filtered to that tag.
- **Mood:** Choose from calm presets or type your own mood word.
- **Bookmark:** Tap the bookmark icon in the editor header to mark meaningful entries for quick revisiting without changing their timeline order.

If you prefer a simpler interface, open **Settings → Journal & Library** to hide **Entry types**, **Tags**, **Moods**, or **Bookmarks** at any time. Hiding a feature only removes it from view—your existing data stays intact.

## Search, Trash, and keyboard shortcuts

Tap the search icon to search offline across titles, full note bodies, tags, moods, entry types, and bookmarked entries.

Deleting an entry moves it to **Trash** rather than erasing it immediately. A 5-second **Undo** toast appears right after deletion, and trashed entries stay recoverable in **Settings → Journal & Library → Trash** for 30 days before automatic permanent purge.

On desktop, four keyboard shortcuts work from the timeline:

| Shortcut | Action |
| --- | --- |
| `N` | Start a new entry |
| `T` | Jump to today |
| `Ctrl/Cmd + K` or `/` | Open offline search |
| `Ctrl/Cmd + Shift + L` | Lock immediately (when App Lock is enabled) |
