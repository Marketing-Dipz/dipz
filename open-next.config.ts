import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

// Configuración de OpenNext para Cloudflare Workers (plan gratis).
// - La caché de páginas vive en Workers KV (incluido en el plan gratis, sin tarjeta).
// - memoryQueue regenera una página vencida en segundo plano: así lo que se publica en Sanity
//   aparece en el sitio en uno o dos minutos, igual que en el servidor anterior.
export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
  queue: memoryQueue,
});
