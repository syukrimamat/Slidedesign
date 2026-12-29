# Slidedesign

## Malaysian SNR Workshop V3 (60 slides)

Lives in `workshop-v3/`. `python3 build.py` writes the slides to `workshop-v3/project/`. Slide content is in `act1.py`, `act2.py` and `act3.py`; chart and frame helpers are in `lib.py`; shared styles are in `project_deck.css`. Read `workshop-v3/PRODUCTION_CHECKLIST.md` before presenting.

---

# Malaysian SNR Masterclass (earlier 32-slide deck)

A premium redesign of the 32-slide **MALAYSIAN SNR MASTERCLASS** deck: *From Following Signals to Understanding the Market.*

## Contents

| Path | What it is |
|---|---|
| `deck/MALAYSIAN_SNR_MASTERCLASS_PREMIUM.pptx` | Editable 32-slide PowerPoint (16:9). Native text, shapes, diagrams and candlesticks. Each slide has newly written presenter cues. |
| `deck/MALAYSIAN_SNR_MASTERCLASS_PREMIUM.pdf` | PDF preview |
| `PRODUCTION_CHECKLIST.md` | Missing assets, `[confirm]` fields and content decisions. **Read this before presenting.** |
| `source/build_deck.js` | pptxgenjs script that generates the deck |
| `source/make_backgrounds.py` | Generates the textured background images |
| `source/assets/` | Background images used by the slide layouts |

## Status

**Not ready for live delivery.** The official logo, presenter photo, verified charts, community screenshots, the access/broker information, the QR code and the onboarding steps are still placeholders. See `PRODUCTION_CHECKLIST.md`.

## Rebuilding the deck

```bash
cd source
npm install pptxgenjs
node build_deck.js
```

The output goes to `deck/MALAYSIAN_SNR_MASTERCLASS_PREMIUM.pptx`. Font: **Inter**. Install it on the presenting computer, or switch the theme fonts in PowerPoint.

Brand palette: Near Black `#0B0B0D` · Electric Pink `#FF1B8D` · Brand Pink `#FF6699` · Off White `#F5F5F5` · Grey `#A1A1AA` · Charcoal `#18181B`.
