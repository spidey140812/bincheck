# Devpost text (Theme Track: Rethinking Waste)

## What it does
BinCheck tells you which of India's four waste bins an item goes in. Take a photo of a dry item, or search by name. It then shows the nearest mapped bins and recycling points with directions, using OpenStreetMap (coverage varies by area).

It works in English, Hindi and Telugu with read-aloud, estimates scrap value for recyclables, and has a short sorting quiz.

## How we built it
We fine-tuned MobileNetV3 on the public TrashNet dataset and run it inside the browser with onnxruntime-web, so it needs no server and photos stay on the device. It scored 90.9% on 383 test images it had not trained on. Testing showed it was weak on busy backgrounds (62%), so we retrained with cluttered-background augmentation, which raised that to 85% (on synthetic clutter) at a small cost on blurry photos. The app works offline after the first visit, can be installed on a phone, and shows these results in a "How the AI works" section. We used an AI assistant to help build it.

## Waste problem and how we would measure success
Since April 2026, India's rules require waste to be split into four streams at source. People unsure where an item goes mix it, which contaminates recyclables. We would measure success by giving a group a set of items to sort with and without BinCheck and comparing correct placements, and by checking contamination in the dry bin before and after. We have not yet run this trial.

## What's next
Train on photos with cluttered Indian backgrounds, add wet-waste recognition, and map more collection points, especially for special care waste.

# Demo video script (under 3 minutes)
1. 0:00 The problem: four bins since April 2026, and people are unsure.
2. 0:20 Scan a plastic bottle: show the result and tap "I binned it".
3. 0:50 Scan cardboard and a can.
4. 1:10 Search "battery" and "diaper".
5. 1:20 Tap "Where can I drop it?" and show the map and directions.
6. 1:30 Show the sorting record. Say the photo stays on the phone.
7. 1:40 Switch to Telugu and play the read-aloud; show scrap value and one quiz question.
8. 2:00 How the AI works: show the test results, the busy-background problem we found and fixed, and the limits. Then what's next.
