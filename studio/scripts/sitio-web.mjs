// Llena en Sanity el botón "Visitar sitio de…" de cada desarrollo (enlace y texto).
// Solo escribe donde el campo está vacío: no toca lo que ya se editó en el Studio.
//
//   npx sanity exec scripts/sitio-web.mjs --with-user-token

import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-01-01" });

const sitios = {
  "desarrollo-piamont": { url: "https://piamont.living/", label: "Visitar sitio de Piamont" },
  "desarrollo-copelia": { url: "https://copelia.mx/", label: "Visitar sitio de Copelia" },
  "desarrollo-amelia-santa-lucia": { url: "https://amelia.living/", label: "Visitar sitio de Amelia" },
};

for (const [id, sitio] of Object.entries(sitios)) {
  for (const docId of [id, `drafts.${id}`]) {
    const existe = await client.fetch("defined(*[_id == $id][0]._id)", { id: docId });
    if (!existe) continue;
    await client
      .patch(docId)
      .setIfMissing({ sitioWeb: {} })
      .setIfMissing({ "sitioWeb.url": sitio.url, "sitioWeb.label": sitio.label })
      .commit();
    console.log(`✓ ${docId}`);
  }
}
console.log("Listo.");
