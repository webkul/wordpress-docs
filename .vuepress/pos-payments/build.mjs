import {
  cpSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  readdirSync,
  unlinkSync,
  mkdtempSync,
  rmSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";

const providers = ["sumup", "payarc", "mercadopago", "windcave", "teya"];
const requested = process.argv.slice(2);
mkdirSync(".work", { recursive: true });
for (const id of requested.length ? requested : providers) {
  if (!providers.includes(id))
    throw new Error("Unknown payment provider " + id);
  const site = JSON.parse(readFileSync(join("guides", id, "site.json")));
  const slug = site.slug ?? id + "-payment-for-woocommerce-pos";
  const output = resolve("../..", slug);
  const work = mkdtempSync(resolve(".work", id + "-"));
  try {
    const theme = join(work, ".vuepress");
    const dist = join(theme, "dist");
    cpSync(join("guides", id), work, { recursive: true });
    cpSync("theme", theme, { recursive: true });
    // Bundle the POS assistant styles into each standalone payment guide.
    cpSync(
      resolve("../../pos-for-woocommerce/assets/pos-ai-search.css"),
      join(theme, "pos-ai-search.css"),
    );
    // The published images are also the source assets. Keep just one copy in Git.
    for (const file of ["images", "pos.png"]) {
      cpSync(join(output, file), join(theme, "public", file), {
        recursive: true,
      });
    }
    const { title, description } = site;
    writeFileSync(
      join(theme, "public", "manifest.webmanifest"),
      JSON.stringify(
        {
          name: title,
          short_name: site.brand,
          description,
          lang: "en-US",
          start_url: "/" + slug + "/",
          scope: "/" + slug + "/",
          display: "standalone",
          icons: [{ src: "pos.png", sizes: "196x196", type: "image/png" }],
        },
        null,
        2,
      ) + "\n",
    );
    execFileSync("vuepress", ["build", work], {
      stdio: "inherit",
      env: { ...process.env, PAYMENT_ID: id, PAYMENT_BASE: "/" + slug + "/" },
    });
    for (const file of readdirSync(dist)) {
      if (!["pos.png", "images"].includes(file))
        cpSync(join(dist, file), join(output, file), { recursive: true });
    }
    // Clean obsolete bundles only in this guide after a successful build.
    for (const file of readdirSync(join(output, "assets"))) {
      if (
        /\.(js|css)$/.test(file) &&
        !readdirSync(join(dist, "assets")).includes(file)
      ) {
        unlinkSync(join(output, "assets", file));
      }
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}
