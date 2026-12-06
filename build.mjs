// Bundles src/index.js (font loader + panel) into one self-contained file (HACS serves a single file), with the SVG
// icons from icons/ inlined as data: URLs and the Material Design Icons names (from @mdi/svg, the version Home
// Assistant ships) as "hcn:mdi" for the icon picker.
// `node build.mjs` is the release build: dist/ydkn-dashboards.js (HACS reads it from the release commit).
// `node build.mjs --local` (npm run dev) and `--watch` build into build/ only (git-ignored), for working on the code.
// `node build.mjs --dev` builds the dev variant into dist-dev/ydkn-dashboards-dev.js: element <ydkn-dashboard-dev>,
// card custom:ydkn-dashboard-dev-card and its own settings key, so it runs next to the HACS install.
import * as esbuild from "esbuild";
import { mkdirSync, readFileSync, readdirSync } from "node:fs";

const watch = process.argv.includes("--watch");
const dev = process.argv.includes("--dev");
const local = watch || process.argv.includes("--local");
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const version = pkg.version + (dev ? "-dev" : "");
const outdir = dev ? "dist-dev" : local ? "build" : "dist";
const name = dev ? "ydkn-dashboards-dev" : "ydkn-dashboards";
mkdirSync(outdir, { recursive: true });

const icons = {
  name: "icons",
  setup(build) {
    build.onResolve({ filter: /^hcn:icons$/ }, () => ({ path: "icons", namespace: "hcn" }));
    build.onLoad({ filter: /.*/, namespace: "hcn" }, () => {
      const map = {};
      for (const f of readdirSync("icons").filter(f => f.endsWith(".svg")).sort())   // sorted: NTFS and ext4 list files in different orders, the bundle must not depend on that
        map[f.slice(0, -4)] = "data:image/svg+xml," + encodeURIComponent(readFileSync(`icons/${f}`, "utf8").trim());
      return { contents: `export default ${JSON.stringify(map)};`, loader: "js", watchDirs: ["icons"] };
    });
  },
};

// "hcn:mdi" = one line per icon: name|extra alias words|categories as one character each (char code - 65 = index into TAGS); deprecated icons left out
const mdi = {
  name: "mdi",
  setup(build) {
    build.onResolve({ filter: /^hcn:mdi$/ }, () => ({ path: "mdi", namespace: "hcn-mdi" }));
    build.onLoad({ filter: /.*/, namespace: "hcn-mdi" }, () => {
      const meta = JSON.parse(readFileSync("node_modules/@mdi/svg/meta.json", "utf8")).filter(x => !x.deprecated).sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);   // code-unit order, the same on every machine
      const tags = [...new Set(meta.flatMap(x => x.tags))].sort();
      const lines = meta.map(x => { const own = new Set(x.name.split("-")), extra = [...new Set(x.aliases.flatMap(a => a.split("-")))].filter(w => !own.has(w));
        return [x.name, extra.join(" "), x.tags.map(tg => String.fromCharCode(65 + tags.indexOf(tg))).join("")].join("|").replace(/\|+$/, ""); });
      return { contents: `export const TAGS = ${JSON.stringify(tags)};\nexport default ${JSON.stringify(lines.join("\n"))};`, loader: "js" };
    });
  },
};

const stamp = {
  name: "version-stamp",
  setup(build) {
    build.onEnd(result => {
      if (result.errors.length) return;
      console.log(`[ydkn-dashboards] built ${version} -> ${outdir}/${name}.js`);
    });
  },
};

const ctx = await esbuild.context({
  entryPoints: ["src/index.js"],
  define: { __VERSION__: JSON.stringify(version), __SUFFIX__: JSON.stringify(dev ? "-dev" : "") },
  bundle: true,
  format: "esm",
  target: "es2020",
  minify: !watch,
  sourcemap: watch ? "inline" : false,
  outfile: `${outdir}/${name}.js`,
  legalComments: "eof",
  banner: { js: `/*! ydkn dashboards ${version} · MIT · https://github.com/ydkn/home-assistant-dashboards · based on HaCasa Nova (https://github.com/damianeickhoff/HaCasa) */` },
  plugins: [icons, mdi, stamp],
});

if (watch) await ctx.watch();
else { await ctx.rebuild(); await ctx.dispose(); }
