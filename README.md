# Mantel demo

A private, clickable demo of the Mantel proposal experience, made for iPad.

**Open it:** https://gugustavoavo.github.io/mantel-slideshow/

## Getting access

You need a login and password. They are not in this repository. Ask the person who shared this link with you, and they will send them separately.

## How to use it

1. Open the link above in Safari (iPad) or any current browser on a computer.
2. Enter the login and password.
3. Tap through the demo. **Menu** and the controls let you switch views and versions.

- Your device stays signed in for 12 hours. **Log out** in the menu ends it sooner.
- You don't need to clone or download anything to view the demo.
- It needs a browser with service workers. If it says it can't open, leave private browsing and try again.

## What is in this repository

This repository only holds the built demo that GitHub Pages serves. It is encrypted on purpose, so the files are not readable here.

| File | What it does |
| --- | --- |
| `index.html` | The login page |
| `sw.js` | Unlocks the files in your browser after you sign in |
| `x/` | The demo itself: every screen and image, encrypted |
| `robots.txt` | Asks search engines not to index the site |

The files are encrypted with AES-256-GCM, using a key made from the login and password (PBKDF2, 600,000 rounds). They are decrypted on your own device. There is no server and no account.

## Source code

The source is not in this repository, and cloning it will not give you editable code. If you need the source, ask for it: it is shared separately.

Please don't edit the files here by hand. Every publish replaces them.
