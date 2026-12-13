---
title: Installing Alur on iPhone
description: Add Alur to your iPhone or iPad Home Screen and understand how Safari tab storage works.
tag: Mobile
order: 4
updated: 2026-12-13
appVersion: 0.2.2
---

On iPhone and iPad, Alur runs as a full-screen offline Home Screen web app (`https://alur.sdyworks.com`) at zero cost—no App Store download required.

## Add Alur to your Home Screen

1. Open [alur.sdyworks.com](https://alur.sdyworks.com) in **Safari** (other iOS browsers cannot install Home Screen web apps with full offline storage).
2. Tap the **Share** button in Safari's toolbar.
3. Scroll down and tap **Add to Home Screen**.
4. Confirm the name (**Alur**) and tap **Add**.
5. Launch Alur from the new icon on your Home Screen.

<figure class="alur-figure">
  <div class="alur-steps-diagram" role="list" aria-label="Three steps to install Alur on iPhone">
    <div class="alur-step-card" role="listitem">
      <span class="alur-step-badge">Step 1</span>
      <svg class="alur-step-visual" viewBox="0 0 140 84" fill="none" aria-hidden="true">
        <rect class="alur-svg-surface" x="6" y="18" width="128" height="48" rx="14" stroke-width="1.5" />
        <path class="alur-svg-muted-stroke" d="M26 42l-7-6 7-6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <path class="alur-svg-muted-stroke" d="M44 42l7-6-7-6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <circle class="alur-svg-sage-soft" cx="72" cy="42" r="18" />
        <rect class="alur-svg-sage-stroke" x="63" y="38" width="18" height="14" rx="2.5" stroke-width="2" />
        <path class="alur-svg-sage-stroke" d="M72 44V31M67.5 35.5L72 31l4.5 4.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <rect class="alur-svg-muted" x="102" y="34" width="12" height="12" rx="2.5" opacity="0.35" />
        <rect class="alur-svg-muted" x="106" y="38" width="12" height="12" rx="2.5" opacity="0.55" />
      </svg>
      <span class="alur-step-label">Tap Share in Safari</span>
    </div>
    <div class="alur-step-card" role="listitem">
      <span class="alur-step-badge">Step 2</span>
      <svg class="alur-step-visual" viewBox="0 0 140 84" fill="none" aria-hidden="true">
        <rect class="alur-svg-surface" x="6" y="12" width="128" height="60" rx="12" stroke-width="1.5" />
        <rect class="alur-svg-card" x="14" y="24" width="112" height="36" rx="8" stroke-width="1.5" />
        <rect class="alur-svg-muted" x="24" y="38" width="52" height="4" rx="2" />
        <rect class="alur-svg-muted" x="24" y="45" width="34" height="3.5" rx="1.75" opacity="0.55" />
        <rect class="alur-svg-sage-soft" x="90" y="30" width="24" height="24" rx="6" />
        <rect class="alur-svg-sage-stroke" x="94" y="34" width="16" height="16" rx="3" stroke-width="1.8" />
        <path class="alur-svg-sage-stroke" d="M102 38v8M98 42h8" stroke-width="1.8" stroke-linecap="round" />
      </svg>
      <span class="alur-step-label">Add to Home Screen</span>
    </div>
    <div class="alur-step-card" role="listitem">
      <span class="alur-step-badge">Step 3</span>
      <svg class="alur-step-visual" viewBox="0 0 140 84" fill="none" aria-hidden="true">
        <rect class="alur-svg-surface" x="6" y="6" width="128" height="72" rx="14" stroke-width="1.5" />
        <rect class="alur-svg-card" x="45" y="16" width="50" height="50" rx="12" stroke-width="1.5" />
        <g transform="translate(49, 20) scale(0.42)">
          <rect class="alur-svg-sage" x="34" y="20" width="32" height="15" rx="7.5" />
          <circle class="alur-svg-ochre" cx="79" cy="27.5" r="7.5" />
          <rect class="alur-svg-sage" x="23" y="42.5" width="44" height="15" rx="7.5" />
          <rect class="alur-svg-ink" x="12" y="65" width="44" height="15" rx="7.5" />
        </g>
      </svg>
      <span class="alur-step-label">Launch from Home Screen</span>
    </div>
  </div>
  <figcaption>Once added, Alur opens full-screen without Safari's address bar and works offline.</figcaption>
</figure>

Once installed, Alur opens without Safari's address bar and works offline on flights or in areas without signal.

<aside class="callout-tip">
  <span class="callout-title">Safari tab storage vs. Home Screen storage</span>
  On iOS, Safari browser tabs and installed Home Screen apps keep <strong>separate local storage</strong>. Entries written inside a Safari tab will not automatically appear in the Home Screen app.
</aside>

## Already wrote entries in a Safari tab?

You can move them over in under a minute:

1. Open Alur in **Safari**, go to **Settings → Sync & Backup**, and export a **`.json` backup** (Save to Files).
2. Open the **Alur Home Screen app**, go to **Settings → Sync & Backup**, and **Restore from `.json`** using **Merge (keep newest)**.

If you use **Alur Pro** with Google Drive sync, you can also sign in with the same Google account in the Home Screen app and unlock your encrypted vault.
