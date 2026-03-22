const { appendSw } = require('cra-append-sw');

module.exports = function override(config, env) {
  appendSw(config, env, './public/service-worker.js');
  return config;
};
