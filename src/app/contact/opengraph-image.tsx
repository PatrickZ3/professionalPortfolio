import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Let's build something. · Patrick Lay";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Contact", title: "Let's build something.", path: "/contact" });
}
