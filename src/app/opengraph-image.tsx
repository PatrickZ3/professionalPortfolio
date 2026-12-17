import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Patrick Lay, full-stack developer in Toronto";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Full-stack developer · Originally from Indonesia", title: "Patrick Lay", path: "" });
}
