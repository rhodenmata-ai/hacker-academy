# Hacker Academy 

## Try it on a computer
In this folder run `python -m http.server 8000`, then open http://localhost:8000
(Opening index.html directly also plays, but cannot be installed.)

## Install on Android
Easiest: upload these files to a free static host with HTTPS (such as GitHub Pages),
open the address in Chrome, wait a few seconds, then menu ⋮ > Add to Home screen / Install app.
Open it once, then turn on airplane mode to check it works offline.

Without hosting: install Termux, run `pkg install python`, `termux-setup-storage`,
`cd` to this folder, `python -m http.server 8000`, then open http://localhost:8000 in Chrome.

Progress is stored in the browser. Clearing site data erases it.
After editing files, raise the version number in sw.js, or the old copy stays cached.

## Included
All 12 worlds, rated Level 1 to 6, with lessons, quizzes, practice and bosses.
Updating from the first version: replace all the files; progress is kept if the web address stays the same.
