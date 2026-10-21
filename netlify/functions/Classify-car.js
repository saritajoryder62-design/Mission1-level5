// netlify/functions/classify-car.js
// Runs on Netlify's server (not in the browser), so the Azure key stays secret.
//
// Flow:  React app  --(photo)-->  this function  --(photo + key)-->  Azure Custom Vision
//        React app  <--(result)--  this function  <--(predictions)--  Azure Custom Vision

export default async (req) => {
  // 1. Only accept POST requests (the app sends the photo with POST)
  if (req.method !== "POST") {
    return Response.json(
      { error: "Please send a POST request." },
      { status: 405 },
    );
  }

  // 2. Read the secret settings from Netlify environment variables
  const predictionUrl = process.env.AZURE_PREDICTION_URL;
  const predictionKey = process.env.AZURE_PREDICTION_KEY;

  // 3. Read the photo the app sent (raw image bytes)
  const imageBytes = await req.arrayBuffer();

  if (!imageBytes || imageBytes.byteLength === 0) {
    return Response.json({ error: "No image was received." }, { status: 400 });
  }

  // Azure Custom Vision only accepts images up to 4 MB
  if (imageBytes.byteLength > 4 * 1024 * 1024) {
    return Response.json(
      { error: "That photo is too big. Please use an image under 4 MB." },
      { status: 413 },
    );
  }

  // 4. MOCK MODE: no Azure details yet, so send back a fake result.
  //    Once you add the env variables, this part is skipped automatically.
  if (!predictionUrl || !predictionKey) {
    return Response.json({ tagName: "SUV", probability: 0.94, mock: true });
  }

  try {
    // 5. Send the photo to Azure with the secret key
    const azureResponse = await fetch(predictionUrl, {
      method: "POST",
      headers: {
        "Prediction-Key": predictionKey,
        "Content-Type": "application/octet-stream",
      },
      body: imageBytes,
    });

    if (!azureResponse.ok) {
      const details = await azureResponse.text();
      console.error("Azure error:", azureResponse.status, details);
      return Response.json(
        {
          error: "The car checker couldn't read that photo. Please try again.",
        },
        { status: 502 },
      );
    }

    // 6. Azure returns a list of predictions, e.g.
    //    { predictions: [ { tagName: "SUV", probability: 0.94 }, { tagName: "sedan", probability: 0.04 }, ... ] }
    const data = await azureResponse.json();

    if (!data.predictions || data.predictions.length === 0) {
      return Response.json(
        { error: "No car type was found." },
        { status: 404 },
      );
    }

    // 7. Pick the prediction with the highest probability
    const best = data.predictions.reduce((top, current) =>
      current.probability > top.probability ? current : top,
    );

    // 8. Send back only what the app needs (same shape as the old fake result)
    return Response.json({
      tagName: best.tagName,
      probability: best.probability,
    });
  } catch (err) {
    console.error("Function error:", err);
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
};

// This gives the function a nice address: /api/classify-car
export const config = {
  path: "/api/classify-car",
};
