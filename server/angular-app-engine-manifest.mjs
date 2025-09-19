
export default {
  basePath: 'https://coreylang.github.io/thestatus.dev-angular',
  supportedLocales: {
  "en-US": ""
},
  entryPoints: {
    '': () => import('./main.server.mjs')
  },
};
