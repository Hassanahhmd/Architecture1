// Writes public/qr-whatsapp.svg: the QR code printed on the estimator's proposal PDF.
// It points to the WhatsApp number in src/config/site.ts. Run `npm run qr` after changing it.
import QRCode from "qrcode";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const config = await readFile(path.join(root, "src/config/site.ts"), "utf8");
const match = config.match(/whatsappBase:\s*"([^"]+)"/);
if (!match) throw new Error("whatsappBase not found in src/config/site.ts");

const svg = await QRCode.toString(match[1], { type: "svg", margin: 4, errorCorrectionLevel: "M", color: { dark: "#1f2a1c", light: "#ffffff" } });
await writeFile(path.join(root, "public/qr-whatsapp.svg"), svg);
console.log(`qr-whatsapp.svg -> ${match[1]}`);
