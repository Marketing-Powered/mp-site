import type { Metadata } from "next";
import { SITE_NAME, SITE_TITLE, SITE_URL } from "./site";

const image = {
  url: "/images/pages/home/og-share.jpg",
  width: 1200,
  height: 630,
  alt: SITE_TITLE,
};

export function publicPageMetadata(title: string, description: string, path: string): Metadata {
  const url = `${SITE_URL}${path.replace(/\/+$/, "")}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: SITE_NAME, title, description, url, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
