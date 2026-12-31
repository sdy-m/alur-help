---
title: Installing Alur on Android
description: Install Alur from Google Play, enable the free daily writing reminder, and protect your app switcher preview.
tag: Mobile
order: 5
updated: 2026-12-31
appVersion: 0.2.3
---

The Android app (`com.sdyworks.alur`) packages Alur as a native offline app with Android-specific privacy and convenience features.

## Getting started on Android

- Install **Alur** from [Google Play](https://play.google.com/store/apps/details?id=com.sdyworks.alur) (or open the web app at [alur.sdyworks.com](https://alur.sdyworks.com) in Chrome if you prefer the PWA).
- Use **Settings → Sync & Backup → Restore from `.json`** if you are migrating entries from an earlier browser session.
- **Hardware Back navigation** closes the editor (flushing any unsaved edits first) and open modals step by step before exiting the app.

## Free daily writing reminder

Android includes a built-in **Daily writing reminder** at no cost, off by default:

1. Open **Settings → Journal & Library**.
2. Toggle **Gentle evening nudge** on and pick your preferred **Reminder time**.
3. Grant notification permission when prompted.

The reminder uses battery-friendly local scheduling on your device—no cloud push server—and automatically skips days when you have already written an entry. Notification text is static and never shows any preview of your journal on the lock screen.

## Extra Android privacy controls

- **Hide from Recents (`FLAG_SECURE`):** In **Settings → Privacy & Security → App Lock**, keep screen-capture protection enabled so your journal does not appear in Android's app-switcher thumbnail or screenshots while App Lock is active.
- **Biometric quick-unlock (Alur Pro):** Layer fingerprint or face unlock on top of your App Lock password. Your password and App Lock Recovery Code remain required as fallback.
- **Automatic local backups (Alur Pro):** Choose any local or cloud-synced folder once via Android's folder picker so Alur writes rolling plain or encrypted `.json` snapshots automatically.
