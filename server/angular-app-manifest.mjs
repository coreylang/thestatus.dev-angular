
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://coreylang.github.io/thestatus.dev-angular/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/thestatus.dev-angular"
  },
  {
    "renderMode": 2,
    "route": "/thestatus.dev-angular/login"
  },
  {
    "renderMode": 2,
    "route": "/thestatus.dev-angular/signup"
  },
  {
    "renderMode": 2,
    "route": "/thestatus.dev-angular/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 8422, hash: '3d7c6e9ac80d3b20b62e58e2bcd003048306fd97c80d2268a7a53a05166b44a9', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1076, hash: '2e37a077e7c458ef530efdffb45b7549c2469e058f14860a71a6d6d764562822', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'login/index.html': {size: 22867, hash: '62ec2b70d3efb20dedeab3246ba73c1bf868962f7e0aab355184e76c23493eb5', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'index.html': {size: 29561, hash: '8adcc00d9de6c30056fe89811c036bb83d7a5669d7eda5a8f42d3e5a4edc091e', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'signup/index.html': {size: 23377, hash: '3d8c5dc30ca9842d1c5b0da7d9c1b51018d8093d5eb7105b64eb09a3cbcd524c', text: () => import('./assets-chunks/signup_index_html.mjs').then(m => m.default)},
    'styles-GEFLGTUY.css': {size: 26889, hash: 'fZ+yiroqs9A', text: () => import('./assets-chunks/styles-GEFLGTUY_css.mjs').then(m => m.default)}
  },
};
