---
title: How Alur protects your journal
description: Plain-English privacy architecture, local-first storage, and what Alur can and cannot see.
tag: Privacy
order: 2
updated: 2026-12-12
appVersion: 0.2.1
---

Alur is designed so your journal belongs to you alone. There is no Alur backend server storing your entries, no user accounts, and no analytics reading what you write.

## Local-first storage

By default, your entries live only in private storage on your device (IndexedDB in your browser or Android app). When you write offline—on a flight, in airplane mode, or with no signal—everything works identically.

On Android native builds, Alur also disables Android Auto Backup (`allowBackup="false"`) so the operating system does not silently upload unencrypted app data to cloud backups behind your back.

## Three layers of protection

Alur separates on-device screen privacy from off-device encryption so each layer does one job well:

| Layer | What it protects | How it works |
| --- | --- | --- |
| **App Lock** | Casual access on your unlocked phone or computer | Salted PBKDF2-SHA-256 (`210,000` iterations) password lock with inactivity auto-lock, optional lock-on-background, Android `FLAG_SECURE` screen-capture protection, and optional Android biometric quick-unlock (Alur Pro). |
| **Encrypted `.json` Backups** | Manual backup files saved to Downloads, USB, or cloud folders | AES-256-GCM encryption derived from a backup passphrase you choose. Safe to store anywhere off-device. |
| **E2EE Drive Sync (Alur Pro)** | Multi-device sync via your own Google Drive | Client-side AES-256-GCM encryption inside Drive's hidden `drive.appdata` folder. Keys are wrapped by your Sync Passphrase and Sync Recovery Code before leaving your device. |

## Understanding the local threat model

App Lock gates access to the Alur screen on your device—hiding entries from the DOM while locked and flushing pending edits before locking. However, to keep offline search and scrolling instant across thousands of entries, local on-device storage is not encrypted at rest against someone who already has full OS root access or browser DevTools access on your unlocked computer.

<aside class="callout-tip">
  <span class="callout-title">Rule of thumb</span>
  Use <strong>App Lock</strong> for day-to-day device privacy, and use <strong>Encrypted Backups</strong> or <strong>E2EE Drive Sync</strong> whenever a copy of your journal leaves your device.
</aside>

## What Alur and Google Drive cannot see

- **SDY Works** has no server that receives your journal entries, tags, moods, passphrases, or recovery codes.
- **Google Drive** (when E2EE Sync is enabled) only receives encrypted blobs (`manifest.enc` and `entry-<id>.enc`) inside its app-private `drive.appdata` folder. Alur never requests access to your personal Drive files, folders, or documents.
- **Google Play Billing** (on Android) handles Alur Pro purchases natively through Google Play without creating an Alur account.

For the full legal policy, read the [Alur Privacy Policy](https://alur.sdyworks.com/privacy).
