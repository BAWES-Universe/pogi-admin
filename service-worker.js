/**
 * Check out https://googlechromelabs.github.io/sw-toolbox/ for
 * more info on how to use sw-toolbox to custom configure your service worker.
 */

'use strict';
importScripts('./build/sw-toolbox.js');

self.toolbox.options.cache = {
  name: 'pogi-admin-cache-1.005'
};

// pre-cache our key assets
self.toolbox.precache(
  [
    './build/polyfills.js',
    './build/vendor.js',
    './build/main.js',
    './build/main.css',
    'index.html',
    'manifest.json'
  ]
);

//for api 
self.toolbox.router.any('/api*', self.toolbox.networkFirst);

//all images + icons + fonts + translate files  
toolbox.router.any('/assets/*', self.toolbox.networkFirst);

// dynamically cache any other local assets
self.toolbox.router.any('/*', self.toolbox.networkFirst);

// for any other requests go to the network, cache,
// and then only use that cached resource if your user goes offline
//self.toolbox.router.default = self.toolbox.fastest;

self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
  }
});
