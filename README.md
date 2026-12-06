# Math & Reading Practice

A home worksheet app for a young child, with math and early reading. Worksheets are numbered 1–200 in each level. Every worksheet has a timer, red-pen marking and corrections until it reaches 100. A sticker chart and a record book track his progress.

It runs in the browser, installs on an iPhone or iPad from Safari, and works offline. Progress is saved on each device; nothing is sent anywhere.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app: page, styles and code |
| `sw.js` | Lets the app open offline |
| `manifest.webmanifest` | App name and icon for the home screen |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | Home screen icons |
| `fonts/` | Andika, Fredoka and Patrick Hand fonts (SIL Open Font License), so it looks right offline |

## Put it on GitHub Pages

1. On github.com, create a new repository, for example `practice`. On a free account it must be **Public** to use Pages.
2. Click **Add file**, then **Upload files**. Drag in everything from this folder: the files and the `fonts` folder, not the folder itself. Then click **Commit changes**.
3. Go to **Settings**, then **Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick **main** and **/ (root)**, then click **Save**.
4. After a minute or two the address appears at the top of that page, like `https://your-name.github.io/practice/`.

## Install on iPhone or iPad

1. Open the address in **Safari**.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Always open it from the **Practice** icon. It runs full screen, works offline, and the device keeps its saved progress. Safari can clear a plain website's data after a week without use.

## Keep his place on two devices

Each device saves its own progress. To move it, open **Grown-ups** (press and hold) on the device he used last and tap **Copy progress code**. Send the code to yourself, then on the other device paste it and tap **Load this code**.

Deleting the home screen icon deletes the progress on that device, so copy the code first.

## Updating

Upload the changed files to the repository again. Devices get the new version the next time the app opens with internet.

## Note

The worksheet numbers and topics follow Kumon Singapore's published Table of Learning Materials so parents can compare levels. This app is not made by or linked to Kumon and does not use their worksheets.
