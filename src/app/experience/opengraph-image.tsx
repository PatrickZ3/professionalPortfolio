import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Experience · Patrick Lay";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Where I've worked, studied and built things", title: "Experience", path: "/experience" });
}
