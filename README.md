# Typefaces

The lettering the ledger can use, in the Latin set only, as WOFF2 files. The published page loads the same
faces from Google Fonts; the offline copy (`build_app.py`) carries these files instead, so it looks the
same with no signal from the first time it is opened. Every face is under the SIL Open Font License 1.1;
each one's licence and copyright is in `LICENSE-<name>.txt` beside it, and goes out with the offline copy.

| Look in the Lettering setting | Names and titles | Headings and labels |
|---|---|---|
| Cormorant (the default) | Cormorant Garamond SemiBold | Cormorant SC SemiBold |
| Blackletter | UnifrakturMaguntia | IM Fell English SC |
| Old print | IM Fell English | IM Fell English SC |
| Garamond | EB Garamond Medium | EB Garamond Medium, small capitals |
| Carved capitals | Cinzel Medium | Cinzel Medium |
| Alegreya | Alegreya Medium | Alegreya SC Medium |

The words of the sheet are Alegreya Sans (Regular, Medium, Bold, ExtraBold and Italic) in every lettering.
Glass keeps the device's own system font for headings and words, and takes only the names from the lettering.
