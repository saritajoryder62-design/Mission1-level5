# Turners Car Type Checker

A prototype web app for the **Turners Car Insurance** project. A customer uploads a photo of a car, and the app uses an **Azure Custom Vision** model to identify the vehicle type (sedan, SUV or truck). The customer can then send their contact details, together with the result, to the insurance team.

**Live demo:** <https://turners-mission.netlify.app/>

Built for **Mission Ready – Level 5, Mission 1 (Task 4: Prototype to Showcase AI Solution)**.

> **Prototype only.** This app is not connected to Turners. It does not calculate a premium, and contact form submissions go to the project owner, not to Turners.

---

## Contents

- [Features](#features)
- [How it works](#how-it-works)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Setting up Azure Custom Vision](#setting-up-azure-custom-vision)
- [Available scripts](#available-scripts)
- [API reference](#api-reference)
- [Contact form (Netlify Forms)](#contact-form-netlify-forms)
- [Deploying to Netlify](#deploying-to-netlify)
- [Security notes](#security-notes)
- [Limitations and next steps](#limitations-and-next-steps)
- [Credits](#credits)

---

## Features

- **Photo upload with preview** – choose any image the browser can open and see it before checking.
- **Vehicle type recognition** – the photo is classified by a custom-trained Azure model. The app shows the top vehicle type and a confidence percentage.
- **Automatic image preparation** – large phone photos and formats such as WebP are resized and converted to JPG in the browser, so they meet Azure's size and format limits.
- **Secure server-side API call** – the Azure key lives in a Netlify Function and is never sent to the browser.
- **Mock mode** – without Azure credentials, the function returns a fixed sample result, so the UI can be developed and demoed offline.
- **"Get a quote" contact form** – sends name, phone, optional address and message, plus the detected vehicle type and confidence, through Netlify Forms. Includes a honeypot field to block spam bots.
- **Insurance information** – Turners/Autosure benefits, contact details and a link to the Turners car insurance FAQ.
- **Accessible markup** – labelled inputs, `aria-live` status messages and keyboard-friendly navigation.

## How it works

```text
 Browser (React)                     Netlify Function                    Azure Custom Vision
 ───────────────                     ────────────────                    ───────────────────
 1. User picks a photo
 2. prepareImage() resizes it
    to max 1600px and converts
    it to JPG
 3. POST /api/classify-car  ───────▶ 4. Checks method, size (≤ 4 MB)
    (raw image bytes)                5. Adds Prediction-Key  ──────────▶ 6. Classifies the image
                                     8. Picks the prediction  ◀────────── 7. Returns all tags
                                        with the highest                    with probabilities
                                        probability
 9. Shows "Vehicle type: SUV"  ◀──── { tagName, probability }
    "Confidence: 94%"

10. User submits the contact form ──▶ Netlify Forms (stored in the Netlify dashboard)
```

## Tech stack

| Area            | Technology                                                    |
| --------------- | ------------------------------------------------------------- |
| Front end       | React 19, Vite 8, CSS Modules                                 |
| Back end        | Netlify Functions (Node.js, Web `Request`/`Response` API)     |
| AI service      | Azure AI Custom Vision (image classification)                 |
| Forms           | Netlify Forms                                                 |
| Hosting         | Netlify                                                       |
| Linting         | Oxlint (React and Oxc plugins)                                |

## Project structure

```text
mission 1/
├── index.html                    # Page shell + hidden copy of the contact form for Netlify
├── netlify.toml                  # Build, publish and functions settings for Netlify
├── vite.config.js                # Vite config (React plugin)
├── .oxlintrc.json                # Lint rules
├── .env                          # Local Azure settings (not committed)
├── netlify/
│   └── functions/
│       └── Classify-car.js       # Serverless function, served at /api/classify-car
├── public/
│   └── favicon.png
└── src/
    ├── main.jsx                  # React entry point
    ├── App.jsx                   # Page layout, upload state and the classify request
    ├── App.css                   # Global styles
    ├── assets/                   # Turners and Autosure logos
    ├── utils/
    │   └── prepareImage.js       # Resizes and converts photos to JPG before upload
    └── components/
        ├── Header.jsx            # Logo, title and in-page navigation
        ├── ImageUpload.jsx       # File input and image preview
        ├── ResultCard.jsx        # Loading, error and result states
        ├── ContactForm.jsx       # "Get a quote" form (Netlify Forms)
        ├── InsuranceInfo.jsx     # Insurance benefits and contact details
        └── Footer.jsx            # Prototype notice and credits
```

Each component has a matching `*.module.css` file for its styles.

## Getting started

### Prerequisites

- **Node.js 20.19+ or 22.12+** (required by Vite 8)
- **Netlify CLI**, to run the front end and the function together:

  ```bash
  npm install -g netlify-cli
  ```

- An **Azure Custom Vision** prediction endpoint (optional – see [Mock mode](#mock-mode))

### 1. Clone and install

```bash
git clone https://github.com/saritajoryder62-design/Mission1-level5.git
cd Mission1-level5
npm install
```

### 2. Add environment variables

Create a `.env` file in the project root:

```env
AZURE_PREDICTION_URL=https://<your-resource>.cognitiveservices.azure.com/customvision/v3.0/Prediction/<project-id>/classify/iterations/<published-name>/image
AZURE_PREDICTION_KEY=<your-prediction-key>
```

| Variable               | Description                                                      |
| ---------------------- | ---------------------------------------------------------------- |
| `AZURE_PREDICTION_URL` | Custom Vision prediction URL for image files (ends in `/image`). |
| `AZURE_PREDICTION_KEY` | Prediction key for your Custom Vision prediction resource.       |

`.env` is listed in `.gitignore`. Never commit it.

### 3. Run the app

```bash
netlify dev
```

Open **<http://localhost:8888>**.

`netlify dev` starts the Vite dev server (port 5173) and serves it, together with the function at `/api/classify-car`, on port 8888. It also loads the variables from `.env`.

> Running `npm run dev` on its own starts only the front end. The page loads, but **Check car type** fails, because Vite does not serve Netlify Functions.

### Mock mode

If `AZURE_PREDICTION_URL` or `AZURE_PREDICTION_KEY` is missing, the function does not call Azure. It returns this sample result instead:

```json
{ "tagName": "SUV", "probability": 0.94, "mock": true }
```

Use mock mode to work on the UI without Azure credentials. Add the variables and restart `netlify dev` to switch to real predictions.

## Setting up Azure Custom Vision

1. In the [Azure portal](https://portal.azure.com), create a **Custom Vision** resource (training and prediction). The free F0 tier is enough for this project.
2. Go to [customvision.ai](https://www.customvision.ai) and create a project:
   - Project type: **Classification**
   - Classification type: **Multiclass (single tag per image)**
   - Domain: **General** (or **Automotive** if available)
3. Upload training photos and tag them, for example `sedan`, `SUV` and `truck`. Use at least 15 images per tag; more varied photos give better results.
4. Click **Train**, then test the model with **Quick Test**.
5. Click **Publish** on the trained iteration and choose your prediction resource.
6. Click **Prediction URL**. Copy the URL under **"If you have an image file"** into `AZURE_PREDICTION_URL`, and the `Prediction-Key` value into `AZURE_PREDICTION_KEY`.

The tag names you create in Azure are shown in the app exactly as you typed them.

## Available scripts

| Command           | What it does                                                       |
| ----------------- | ------------------------------------------------------------------ |
| `netlify dev`     | Runs the app and the function together on <http://localhost:8888>  |
| `npm run dev`     | Runs the Vite dev server only (no API) on <http://localhost:5173>  |
| `npm run build`   | Builds the production site into `dist/`                            |
| `npm run preview` | Serves the built `dist/` folder locally (no API)                   |
| `npm run lint`    | Runs Oxlint over the project                                       |

## API reference

### `POST /api/classify-car`

Classifies a car photo and returns the most likely vehicle type.

#### Request

- Method: `POST`
- Header: `Content-Type: image/jpeg`
- Body: raw image bytes, 4 MB or less

The front end always sends a JPG produced by `prepareImage()`. Azure also accepts PNG, BMP and GIF.

#### Success response – `200 OK`

```json
{ "tagName": "SUV", "probability": 0.94 }
```

`probability` is a number from 0 to 1. The app shows it as a rounded percentage.

#### Error responses

All errors return JSON in the form `{ "error": "<message>" }`.

| Status | When it happens                                                 |
| ------ | --------------------------------------------------------------- |
| `400`  | The request body is empty.                                      |
| `404`  | Azure returned no predictions.                                  |
| `405`  | The request method is not `POST`.                               |
| `413`  | The image is larger than 4 MB.                                  |
| `500`  | An unexpected error happened inside the function.               |
| `502`  | Azure rejected the request (for example, a wrong key or URL).   |

For `502` errors, the function writes the Azure status code and details to the Netlify function log.

#### Example with curl

```bash
curl -X POST http://localhost:8888/api/classify-car \
  -H "Content-Type: image/jpeg" \
  --data-binary @car.jpg
```

### Image preparation

Before upload, [`src/utils/prepareImage.js`](src/utils/prepareImage.js):

- opens the file with `createImageBitmap` and respects the photo's EXIF orientation;
- scales it down so the longest side is at most **1600 px**;
- fills transparent areas with white (so transparent PNGs do not turn black);
- exports it as a **JPG at 85% quality**.

If the browser cannot open the file (for example, HEIC photos in Chrome), the app asks the user for a JPG or PNG.

## Contact form (Netlify Forms)

The **Get a quote** form posts URL-encoded data to `/`, where Netlify Forms captures it. Each submission includes:

- `name` and `phone` (required)
- `address` and `message` (optional)
- `vehicleType` and `confidence` (hidden fields, filled from the latest result)
- `bot-field` (honeypot – real users never see it; submissions that fill it are discarded as spam)

Because React renders the form in the browser, Netlify cannot see it when it scans the build. For this reason, [`index.html`](index.html) contains a **hidden static copy** of the form. **If you add, rename or remove a field in `ContactForm.jsx`, make the same change in `index.html`**, or Netlify will drop that field.

Netlify Forms works only on a deployed Netlify site. When you submit the form locally, you will see the error message. View submissions in the Netlify dashboard under **Forms → contact**.

## Deploying to Netlify

[`netlify.toml`](netlify.toml) already contains the build settings:

```toml
[build]
  command = "npm run build"
  publish = "dist"
  functions = "netlify/functions"
```

1. Push the repository to GitHub.
2. In Netlify, select **Add new site → Import an existing project** and choose the repository.
3. Under **Site configuration → Environment variables**, add `AZURE_PREDICTION_URL` and `AZURE_PREDICTION_KEY`. Without them, the live site runs in [mock mode](#mock-mode).
4. Deploy. Netlify builds the site, deploys the function and detects the `contact` form.
5. In **Forms**, enable form detection if Netlify asks you to.

To deploy from your computer instead:

```bash
netlify login
netlify init        # link this folder to a Netlify site
netlify deploy --build --prod
```

## Security notes

- The Azure prediction key is read only inside the Netlify Function (`process.env`). It is never included in the front-end bundle or sent to the browser.
- `.env` is excluded from git by `.gitignore`. Keep it that way, and rotate the key in Azure if it is ever committed or shared.
- The function rejects non-`POST` requests, empty bodies and images over 4 MB before it calls Azure.
- The contact form uses a honeypot field and input length limits to reduce spam and oversized submissions.

## Limitations and next steps

- **No premium calculation.** The brief asks only for vehicle type recognition. A future version could use the detected type to estimate a premium.
- **Three vehicle types only.** The model knows only the tags it was trained on. Photos of other vehicles (vans, motorbikes) are still matched to the closest tag.
- **Top result only.** The function returns only the highest-probability tag. A future version could show a "not sure" message when confidence is low, or list the other predictions.
- **Possible extensions:** recognise car brands and models, add automated tests for the function, and rate-limit the API.

## Credits

- Built by **Sarita-Jo Ryder** for Mission Ready, Level 5 – Mission 1.
- Project brief and client context: Turners Car Insurance Project (Mission Ready).
- Turners and Autosure names and logos belong to their owners and are used here for a non-commercial training prototype only.
- Vehicle type recognition: [Azure AI Custom Vision](https://learn.microsoft.com/en-us/azure/ai-services/custom-vision-service/).
