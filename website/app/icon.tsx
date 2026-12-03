import { letterIcon } from "../lib/letter-icon";

// Auto browser-tab icon: the business's first letter on the brand accent
// color. To use a real logo icon instead, delete this file (and
// apple-icon.tsx) and drop icon.png / apple-icon.png into app/.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return letterIcon(64);
}
