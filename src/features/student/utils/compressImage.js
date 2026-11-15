// Prepares a picked image for upload: checks the type, strips metadata (GPS/EXIF) by
// re-drawing on a canvas, and shrinks it to fit the server's 1 MB-per-image limit.
// GIFs are sent as-is (re-drawing would flatten the animation) but must already be small.

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const SERVER_LIMIT = 1024 * 1024;
const TARGET_BYTES = 900 * 1024; // headroom under the server limit

const readImage = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("This image could not be read. Try a JPG or PNG."));
    };
    img.src = url;
  });

const toBlob = (canvas, quality) => new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));

export async function prepareImage(file, { maxSide = 1600 } = {}) {
  if (!ALLOWED.includes(file.type)) {
    throw new Error("Only JPG, PNG, WebP or GIF images can be attached.");
  }
  if (file.type === "image/gif") {
    if (file.size > SERVER_LIMIT) throw new Error("GIFs must be smaller than 1 MB.");
    return file;
  }

  const img = await readImage(file);
  let side = Math.min(maxSide, Math.max(img.naturalWidth, img.naturalHeight));
  const baseName = (file.name || "image").replace(/\.[^.]+$/, "") || "image";

  for (let attempt = 0; attempt < 6; attempt += 1) {
    const scale = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; // transparent PNGs would turn black as JPEG otherwise
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    for (const quality of [0.85, 0.75, 0.65, 0.55]) {
      const out = await toBlob(canvas, quality);
      if (out && out.size <= TARGET_BYTES) {
        return new File([out], `${baseName}.jpg`, { type: "image/jpeg" });
      }
    }
    side = Math.round(side * 0.8);
  }
  throw new Error("This image is too large to attach. Try a smaller screenshot.");
}
