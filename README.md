# namyeH Studios site

Official site for [namyeH Studios](https://namyeh.com) and our first game, **Swarmfall: Extract or Die** — a dark wave-survival extraction shooter for Android.

Live at [namyeh.com](https://namyeh.com), hosted free on GitHub Pages.

## Structure

```
index.html      Home
about.html      About the studio
privacy.html    Privacy policy (required for the Google Play listing)
contact.html    Support / business contact
styles.css      Shared styles for all pages
site.js         Navigation, screenshots, video viewer and wave comparison
assets/         Local images, video, font and license
CNAME           Custom domain config (namyeh.com)
```

GitHub Pages serves the static files from the root of `main` at namyeh.com.
There is no build step or framework. Pushing to `main` triggers deployment.
Keep previews on a separate branch until approved.

The shared stylesheet covers all four pages. The navigation, screenshots and
MP4 are also ordinary links when JavaScript is disabled. The video is loaded
only when someone follows the watch link.

## Gameplay media

The WebPs and silent 24-second MP4 show pre-release gameplay from the Swarmfall
Astra experiment. These are staged Unity Editor captures with test profiles,
including invulnerability in some scenes. They do not establish Play Store
availability or the contents of a distributed build.

| Asset | Source in Astra | Capture |
| --- | --- | --- |
| charge | RosterProof/Mixed.mp4 | 0.56 s |
| pursuit | DWChaseB/Pursuit.mp4 | 2.32 s |
| king | CityDusk/Fight15.png | Wave 5 |
| mods | DuskNewUI/Choice.png | Wave clear |
| evac | DWEvacB/Evac.mp4 | 14.85 s |
| clinic-1, clinic-5, clinic-6 | MoodAfter/Clinic1.png, Clinic5.png, Clinic6.png | Matched camera positions |

The reel cuts between Mixed (0–3 s), Pursuit (1–6 s), Choice (3 s still),
MoodFight/Fight.mp4 (0–5 s) and Evac (4.3–8.3 s and 12.5–16.5 s).
The Anton typeface is included with its [SIL Open Font License](assets/Anton%20OFL.txt).

## Restore point

The original 2026 site design is preserved at the Git tag:

```
checkpoint-pre-website-overhaul-2026-08-08
```

## Local preview

Open `index.html` in a browser or run `python -m http.server 4173 --bind 127.0.0.1`
in the repository root and visit [the local site](http://127.0.0.1:4173/).
