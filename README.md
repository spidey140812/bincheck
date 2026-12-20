# BinCheck

Photograph a waste item and learn which of India's four bins it belongs in
(wet, dry, sanitary, special care: Solid Waste Management Rules, 2026).

- Photo recognition of cardboard, glass, metal, paper, plastic and mixed "trash", running in the browser. Photos are not uploaded.
- Name search for wet, sanitary and special care items, which the model does not recognise.
- Nearest bins and recycling points from OpenStreetMap, with directions.
- English, Hindi and Telugu, with read-aloud where the phone has a voice for the language.
- Scrap value estimate using indicative Hyderabad rates from [The Kabadiwala](https://www.thekabadiwala.com/scrap-rates/Hyderabad) (checked 14 Dec 2026).
- A five-question sorting quiz.
- Laptop and phone layouts, an Install button (laptop, Android, iPhone), a QR code to open it on a phone, and drag-and-drop photos on a laptop.
- Shared reports of overflowing bins (needs setup, below).
- A personal sorting record kept in the browser.

## How it works
MobileNetV3-Large, pretrained on ImageNet (timm), fine-tuned on [TrashNet](https://github.com/garythung/trashnet) (MIT licence),
exported to ONNX and run in the browser with onnxruntime-web. Each photo is averaged with its mirror image, and answers under 70% confidence are reported as "Not sure".
The libraries are bundled in `vendor/`, and a service worker caches the app so scanning works offline after the first visit.

## Accuracy (383 held-out TrashNet photos, same method as the app)
| Condition | First version | Final version |
|---|---|---|
| Original photos | 90.3% (no mirror averaging) | 90.9% |
| Busy background (item pasted on clutter) | 62.4% | 85.1% |
| Dark | 88.0% | 85.9% |
| Rotated 90° | 88.3% | 87.7% |
| Blurry | 86.4% | 79.9% (answers only 43% of the time) |

The first version scored poorly on busy backgrounds because every TrashNet photo has a plain one. Retraining with busy-background augmentation (`training/train2.py`) fixed that at a small cost on blurry photos.
The "busy background" test is synthetic (an item pasted on a blurred noise background), not real-world photos, so real accuracy may differ.
Full results: `model/ml_report.json`; reproduce with `training/evaluate.py`.

## Turn on shared overflow reports
1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste `reports.sql`, and run it.
3. Copy the project URL and the public **anon** (publishable) key from the project's API settings into `config.js`.

Never put the `service_role` or secret key in the site. Anyone can add a report, so there is no spam protection beyond basic limits on values. Reports older than 7 days are not shown.

## Run
Static site: host it anywhere, such as GitHub Pages. Retrain with `training/train.py`.

Built with AI assistance.
