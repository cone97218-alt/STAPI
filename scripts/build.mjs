import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const loaderDir = path.join(rootDir, 'loader');

const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));

async function build() {
  fs.mkdirSync(distDir, { recursive: true });
  fs.mkdirSync(loaderDir, { recursive: true });

  const result = await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/main.js')],
    bundle: true,
    write: false,
    format: 'iife',
    target: ['es2020'],
    charset: 'utf8',
    loader: { '.css': 'text' },
    legalComments: 'none',
  });

  const rawCode = result.outputFiles[0].text;
  const buildHash = crypto.createHash('sha256').update(rawCode).digest('hex').slice(0, 10);
  const buildTime = new Date().toISOString();
  const meta = {
    version: pkg.version,
    buildHash,
    buildTime,
  };

  const wrappedBundle = `// STAPI Bundle | v${pkg.version} | build ${buildHash} | ${buildTime}
// Repo: https://github.com/cone97218-alt/STAPI
(function (__iframeWindow) {
  'use strict';
  const __host = (__iframeWindow.parent && __iframeWindow.parent !== __iframeWindow)
    ? __iframeWindow.parent
    : __iframeWindow;

  __host.__STAPI_HOST__ = __host;
  __host.__STAPI_META__ = ${JSON.stringify(meta)};

  if (__iframeWindow !== __host) {
    try {
      __iframeWindow.addEventListener('unload', function () {
        try { __host[Symbol.for('stapi-runtime')]?.cleanup?.(); } catch {}
      }, { once: true });
    } catch {}
  }

  // Bind browser globals inside this bundle to the SillyTavern host window.
  const window = __host;
  const globalThis = __host;
  const document = __host.document;
  const location = __host.location;
  const localStorage = __host.localStorage;
  const sessionStorage = __host.sessionStorage;
  const navigator = __host.navigator;
  const fetch = __host.fetch.bind(__host);
  const getComputedStyle = __host.getComputedStyle.bind(__host);
  const matchMedia = __host.matchMedia.bind(__host);
  const requestAnimationFrame = __host.requestAnimationFrame.bind(__host);
  const cancelAnimationFrame = __host.cancelAnimationFrame.bind(__host);
  const setTimeout = __host.setTimeout.bind(__host);
  const clearTimeout = __host.clearTimeout.bind(__host);
  const setInterval = __host.setInterval.bind(__host);
  const clearInterval = __host.clearInterval.bind(__host);
  const MutationObserver = __host.MutationObserver;
  const ResizeObserver = __host.ResizeObserver;
  const AbortController = __host.AbortController;
  const Event = __host.Event;
  const CustomEvent = __host.CustomEvent;
  const Option = __host.Option;
  const Element = __host.Element;
  const HTMLElement = __host.HTMLElement;
  const HTMLInputElement = __host.HTMLInputElement;
  const HTMLTextAreaElement = __host.HTMLTextAreaElement;
  const HTMLSelectElement = __host.HTMLSelectElement;
  const HTMLDialogElement = __host.HTMLDialogElement;
  const Node = __host.Node;
  const CSS = __host.CSS;
  const SillyTavern = __host.SillyTavern;
  const jQuery = __host.jQuery;
  const toastr = __host.toastr;

${rawCode}
})(typeof window !== 'undefined' ? window : globalThis);
`;

  const bundlePath = path.join(distDir, 'stapi.bundle.js');
  fs.writeFileSync(bundlePath, wrappedBundle, 'utf8');

  // Fail-Fast syntax check before emitting version.json
  execFileSync(process.execPath, ['--check', bundlePath], { stdio: 'inherit' });

  const versionJson = {
    name: 'STAPI',
    version: pkg.version,
    buildHash,
    buildTime,
    bundle: 'dist/stapi.bundle.js',
    size: Buffer.byteLength(wrappedBundle, 'utf8'),
  };
  fs.writeFileSync(path.join(distDir, 'version.json'), JSON.stringify(versionJson, null, 2) + '\n', 'utf8');

  const loaderJsPath = path.join(loaderDir, 'loader.js');
  if (fs.existsSync(loaderJsPath)) {
    const loaderCode = fs.readFileSync(loaderJsPath, 'utf8');
    execFileSync(process.execPath, ['--check', loaderJsPath], { stdio: 'inherit' });
    const loaderJson = {
      type: 'script',
      enabled: true,
      name: 'STAPI (远程热更新)',
      id: 'stapi-remote-loader-v1',
      content: loaderCode,
      info: '自动从 GitHub (cone97218-alt/STAPI) 远程拉取并实时热加载 STAPI 脚本。在魔法棒菜单显示为「API」，支持自定义现代 UI、顶部实时渠道与完整模型名显示、一键热更新。',
      button: {
        enabled: false,
        buttons: [],
      },
      data: {},
      export_with: {
        data: true,
        button: true,
      },
    };
    fs.writeFileSync(
      path.join(loaderDir, 'stapi-loader.json'),
      JSON.stringify(loaderJson, null, 2) + '\n',
      'utf8',
    );
  }

  console.log(`[build] dist/stapi.bundle.js (${(versionJson.size / 1024).toFixed(1)} KB) v${pkg.version}+${buildHash}`);
}

build().catch(err => {
  console.error('[build] failed:', err);
  process.exit(1);
});
