# BinCheck

Photograph a waste item and learn which of India's four bins it belongs in
(wet, dry, sanitary, special care: Solid Waste Management Rules, 2026).

- Photo recognition of cardboard, glass, metal, paper, plastic and mixed "trash", running in the browser. Photos are not uploaded.
- Name search for wet, sanitary and special care items, which the model does not recognise.
- Nearest bins and recycling points from OpenStreetMap, with directions.
- English, Hindi and Telugu, with read-aloud where the phone has a voice for the language.
- Scrap value estimate using indicative Hyderabad rates from [The Kabadiwala](https://www.thekabadiwala.com/scrap-rates/Hyderabad) (checked 14 Dec 2026).
- A five-question sorting quiz.
- Shared reports of overflowing bins (needs setup, below).
- A personal sorting record kept in the browser.

## How it works
MobileNetV3-Large, pretrained on ImageNet (timm), fine-tuned on [TrashNet](https://github.com/garythung/trashnet) (MIT licence),
exported to ONNX and run with onnxruntime-web. Answers under 70% confidence are reported as "Not sure".

## Accuracy
90.3% on 383 held-out TrashNet images (plastic is weakest at 82%). See `model/metrics.json`.
TrashNet photos have plain backgrounds, so accuracy on cluttered real-world photos will be lower.

## Turn on shared overflow reports
1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste `reports.sql`, and run it.
3. Copy the project URL and the public **anon** (publishable) key from the project's API settings into `config.js`.

Never put the `service_role` or secret key in the site. Anyone can add a report, so there is no spam protection beyond basic limits on values. Reports older than 7 days are not shown.

## Run
Static site: host it anywhere, such as GitHub Pages. Retrain with `training/train.py`.

Built with AI assistance.
