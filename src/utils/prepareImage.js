// Azure Custom Vision only accepts JPG, PNG, BMP and GIF photos up to 4 MB.
// This redraws any photo the browser can open (including WebP and big phone photos)
// as a smaller JPG before it is sent.

const MAX_SIDE = 1600; // longest side in pixels, plenty for the model

// Returns a JPG Blob, or null if the browser can't open the file (e.g. HEIC in Chrome)
export async function prepareImage(file) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    return null;
  }

  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext("2d");
  context.fillStyle = "#ffffff"; // see-through PNGs would otherwise turn black
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
}
