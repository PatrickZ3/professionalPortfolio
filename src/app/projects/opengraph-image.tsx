import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Everything I've built · Patrick Lay";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Projects", title: "Everything I've built", path: "/projects" });
}
