---
title: Backups & E2EE Drive sync
description: Moving your journal between devices, restoring a backup, and keeping your recovery codes safe.
tag: Technical
order: 3
updated: 2026-12-12
appVersion: 0.2.1
---

Whether you use free manual backups or Alur Pro's end-to-end encrypted Google Drive sync, your data stays portable and recoverable without lock-in.

## Manual backups and exports

Open **Settings → Sync & Backup** to export your journal at any time:

- **Plain `.json` backup:** Full journal metadata, content, tags, moods, and bookmarks. Readable by Alur on any platform.
- **Encrypted `.json` backup:** Protected with AES-256-GCM using a backup passphrase you choose.
- **Markdown (`.md`) export:** Export a single entry from the editor menu or your entire journal from Settings.
- **PDF Book export (Alur Pro):** Typeset single entries or your archive for printing or saving as PDF.

## Restoring a `.json` backup (Smart Merge)

When you import a `.json` backup, Alur previews a dry-run summary showing how many entries will be **Added**, **Updated**, or **Skipped** before touching your journal.

- **Merge (keep newest)** *(default)* compares each entry's last-edited timestamp and keeps the newest version without overwriting newer local notes. Purged entries stay deleted so old backups do not resurrect them.
- **Replace all** wipes the current local journal on that device and replaces it with the backup file.

## End-to-end encrypted Google Drive sync (Alur Pro)

Alur Pro includes zero-backend E2EE sync across Android, Desktop Web, and iOS Home Screen PWA using your Google account's hidden `drive.appdata` folder.

When you set up sync on your first device, Alur generates a random 256-bit encryption key and wraps it twice:

1. With your **Sync Passphrase** (at least 8 characters).
2. With a one-time **Sync Recovery Code** (`XXXX-XXXX-XXXX-XXXX`).

Once unlocked, **Remember passphrase on this device** (enabled by default) stores the vault key securely in hardware-backed Android Keystore or a non-extractable browser `CryptoKey` so daily sync runs quietly in the background.

## App Lock Recovery Code vs. Sync Recovery Code

Alur has two separate recovery codes because device screen lock and cloud vault encryption are intentionally independent:

| Code | What it unlocks | When you get it | Format |
| --- | --- | --- | --- |
| **App Lock Recovery Code** | Your local screen lock on **one device** if you forget your App Lock password | Shown once when enabling **Privacy & Security → App Lock** | `XXXX-XXXX-XXXX-XXXX` (single-use; rotates when used) |
| **Sync Recovery Code** | Your **encrypted Google Drive vault** on a new or wiped device if you forget your Sync Passphrase | Shown once when creating an encrypted Drive vault | `XXXX-XXXX-XXXX-XXXX` |

<aside class="callout-warning" role="note">
  <span class="callout-title">Important</span>
  Neither SDY Works nor Google can reset a forgotten <strong>Sync Passphrase</strong> or recover a lost <strong>Sync Recovery Code</strong>. Save both offline—for example, printed or in a password manager—before wiping or replacing a device.
</aside>

## Lost-device recovery & vault reset

- **If you lost your device or wiped your browser:** Sign in to Google Drive in **Settings → Sync & Backup** and unlock with your **Sync Passphrase** or **Sync Recovery Code** to restore your entire encrypted journal.
- **If you lost both your Sync Passphrase and Sync Recovery Code, but still have an unlocked device:** Open **Settings → Sync & Backup** on that unlocked device and use **Replace remote vault** to generate a fresh encryption key and re-upload your local entries.
