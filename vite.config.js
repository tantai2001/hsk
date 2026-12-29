import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Automatically scans public/clips/ (optional user .mp4/.gif transformation clips)
 * and public/sfx/ (real anime transformation .mp3/.wav/.ogg audio) at dev & build time
 * so the browser never makes speculative 404 requests.
 */
function mediaManifestPlugin() {
  const clipsVirtualId = 'virtual:clips-manifest';
  const clipsResolvedId = '\0' + clipsVirtualId;
  const sfxVirtualId = 'virtual:sfx-manifest';
  const sfxResolvedId = '\0' + sfxVirtualId;

  const scanClips = () => {
    const clipsDir = path.resolve(process.cwd(), 'public', 'clips');
    const manifest = {};
    if (!fs.existsSync(clipsDir)) return manifest;

    const files = fs.readdirSync(clipsDir);
    for (const ext of ['.gif', '.mp4']) {
      for (const f of files) {
        if (f.toLowerCase().endsWith(ext)) {
          const id = f.slice(0, -ext.length).toLowerCase();
          manifest[id] = {
            file: f,
            kind: ext === '.mp4' ? 'video' : 'gif',
          };
        }
      }
    }
    return manifest;
  };

  const scanSfx = () => {
    const sfxDir = path.resolve(process.cwd(), 'public', 'sfx');
    const manifest = {};
    if (!fs.existsSync(sfxDir)) return manifest;

    const files = fs.readdirSync(sfxDir);
    for (const ext of ['.ogg', '.wav', '.mp3']) {
      for (const f of files) {
        if (f.toLowerCase().endsWith(ext)) {
          const id = f.slice(0, -ext.length).toLowerCase();
          manifest[id] = f;
        }
      }
    }
    return manifest;
  };

  return {
    name: 'media-manifest',
    resolveId(id) {
      if (id === clipsVirtualId) return clipsResolvedId;
      if (id === sfxVirtualId) return sfxResolvedId;
    },
    load(id) {
      if (id === clipsResolvedId) {
        return `export default ${JSON.stringify(scanClips())};`;
      }
      if (id === sfxResolvedId) {
        return `export default ${JSON.stringify(scanSfx())};`;
      }
    },
  };
}

export default defineConfig({
  base: '/hsk/',
  plugins: [react(), tailwindcss(), mediaManifestPlugin()],
});
