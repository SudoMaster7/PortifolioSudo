import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Leonardo Brito · SUDO — Portfólio técnico",
    short_name: "Leonardo Brito",
    description:
      "Portfólio técnico de Leonardo Brito, fundador da SUDO: atendentes de IA no WhatsApp, sistemas de gestão e sites.",
    start_url: "/pt",
    display: "standalone",
    background_color: "#f3f6fd",
    theme_color: "#2457f5",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
