import type { NextConfig } from "next";

// Sin cacheComponents: OpenNext (Cloudflare) aún no lo soporta bien (respuestas 500 al regenerar).
// El contenido de Sanity se actualiza con ISR clásico (fetch con revalidate en lib/contenido.ts).
const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
};

export default nextConfig;
