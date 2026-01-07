const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:3099',
      changeOrigin: true,
      secure: false,
      // This ensures all methods (POST, PUT, DELETE) are passed through
      xfwd: true, 
    })
  );
};