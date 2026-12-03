import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Calcuu",
    short_name: "Calcuu",
    description: "De app voor schilders: calculatie en offerte op locatie.",
    start_url: "/",
    display: "browser",
    background_color: "#F9F9F9",
    theme_color: "#242447",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
