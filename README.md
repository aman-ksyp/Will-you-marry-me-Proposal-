# Will You Marry Me? 💍

Designed and developed by **[Aman Kashyap](https://github.com/aman-ksyp)**

An interactive proposal that starts with a sealed letter and ends with a postcard you can keep. Fully responsive across phones, tablets and desktops.

Built with HTML, CSS and vanilla JavaScript. No build step or backend required.

**[Open the live proposal](https://aman-ksyp.github.io/Will-you-marry-me-Proposal-/)** · [Watch the walkthrough](#video-walkthrough) · [Personalize it](#make-it-yours)

[![Two bunnies on a swing under the moon, with three stars hiding wishes](docs/moonlight.jpg)](https://aman-ksyp.github.io/Will-you-marry-me-Proposal-/)

## Inside the letter

- **Find a wish.** Tap the golden stars above the swing, then follow the timeline and the live counter of time together.
- **Hear the story.** Play *Moonlit Waltz*, an original piano-style loop synthesized with Web Audio, or use the browser’s read-aloud feature for the letter.
- **Reveal a message.** Turn over six illustrated cards, scratch away the foil, hold the love meter and send a kiss.
- **Keep the moment.** Choosing “Yes” starts a celebration and generates a personalized PNG postcard with the local date and time. The answer is not sent to a server.

![The reasons grid with one card turned over to reveal its message](docs/cards.jpg)

## Video walkthrough

**[▶ Play all three recordings with sound · 1:35](https://aman-ksyp.github.io/Will-you-marry-me-Proposal-/docs/walkthrough.mp4)**

Select an animated preview to start the video at that chapter.

| Part 1 · 0:00 | Part 2 · 0:26 | Part 3 · 1:01 |
| :---: | :---: | :---: |
| [![Play recording 1](docs/part-1.gif)](https://aman-ksyp.github.io/Will-you-marry-me-Proposal-/docs/walkthrough.mp4#t=0) | [![Play recording 2](docs/part-2.gif)](https://aman-ksyp.github.io/Will-you-marry-me-Proposal-/docs/walkthrough.mp4#t=26.01) | [![Play recording 3](docs/part-3.gif)](https://aman-ksyp.github.io/Will-you-marry-me-Proposal-/docs/walkthrough.mp4#t=61.08) |

## Make it yours

1. [Download the ZIP](https://github.com/aman-ksyp/Will-you-marry-me-Proposal-/archive/refs/heads/main.zip) and extract it, or clone the repository:

   ```bash
   git clone https://github.com/aman-ksyp/Will-you-marry-me-Proposal-.git
   ```

2. Open [index.html](index.html) in a modern browser. Keep the stylesheets, script and SVG in the same directory.
3. Edit `CONFIG` at the top of [script.js](script.js), save and refresh.

   | Setting | What to change |
   | --- | --- |
   | `herName`, `yourName` | Recipient and signature |
   | `sinceDate` | Start date in `YYYY-MM-DD` format |
   | `story`, `reasons` | Timeline entries and flip-card messages |
   | `secretMessage` | Text beneath the scratch foil |

4. Update the letter in [index.html](index.html) and the `wishes` array in [script.js](script.js). Test the postcard on your phone before sharing.

> **Privacy:** The scratch card is a visual reveal, not a password lock. Anyone with access to the site can read its source. Keep private details out of public deployments.

## Themes

Preview a theme by opening its link. The fragment selects a background without changing the content.

[Moonlight](https://aman-ksyp.github.io/Will-you-marry-me-Proposal-/#moon) · [Pastel](https://aman-ksyp.github.io/Will-you-marry-me-Proposal-/#pastel) · [Sunset](https://aman-ksyp.github.io/Will-you-marry-me-Proposal-/#sunset) · [Starry](https://aman-ksyp.github.io/Will-you-marry-me-Proposal-/#starry) · [Clouds](https://aman-ksyp.github.io/Will-you-marry-me-Proposal-/#clouds)

Layout and animations live in [styles.css](styles.css), backgrounds in [themes.css](themes.css) and the swing illustration in [moonlit.svg](moonlit.svg). Google Fonts loads the display fonts when online. Available narration voices depend on the device.

## Publishing

This repository serves the site from the root of `gh-pages`. Changes to `main` alone do not update the live site. After testing and committing a site update on `main`, publish with `git push origin main:gh-pages`.

For a fork, choose **Settings → Pages → Deploy from a branch**, select the branch containing your customized files and choose **/(root)**. Replace the demo links above with your own Pages URL.
