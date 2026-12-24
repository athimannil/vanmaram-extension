/// <reference types="node" />
import { defineConfig } from 'vite';
import { resolve } from 'path';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { viteStaticCopy } from 'vite-plugin-static-copy';

const readJson = (path: string) =>
  JSON.parse(readFileSync(resolve(__dirname, path), 'utf8'));

// Every browser gets manifest/shared.json with the version from package.json.
// Settings in manifest/<browser>.json, if there is one, replace the shared ones.
function manifestPlugin(browser: string) {
  return {
    name: 'write-manifest',
    closeBundle() {
      const own = `manifest/${browser}.json`;
      const manifest = {
        ...readJson('manifest/shared.json'),
        version: readJson('package.json').version,
        ...(existsSync(resolve(__dirname, own)) ? readJson(own) : {}),
      };
      writeFileSync(
        resolve(__dirname, `dist/${browser}/manifest.json`),
        `${JSON.stringify(manifest, null, 2)}\n`
      );
    },
  };
}

export default defineConfig(({ mode }) => ({
  root: 'src',
  build: {
    outDir: `../dist/${mode}`,
    emptyOutDir: true,
    // Opera's reviewers do not accept minified code
    minify: mode === 'opera' ? false : 'esbuild',
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'src/popup/popup.html'),
      },
    },
  },
  plugins: [
    manifestPlugin(mode),
    viteStaticCopy({
      targets: [
        {
          src: resolve(__dirname, 'public/icons'),
          dest: '.',
        },
        {
          src: resolve(__dirname, 'public/logo.svg'),
          dest: '.',
        },
        // The App Store app gets its icon from the largest one
        ...(mode === 'safari'
          ? [
              {
                src: resolve(__dirname, 'public/safari-icons/*'),
                dest: 'icons',
              },
            ]
          : []),
      ],
    }),
  ],
}));
