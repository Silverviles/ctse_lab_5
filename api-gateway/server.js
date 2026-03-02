const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = process.env.PORT || 8080;

// Proxy configuration: route based on path prefix
app.use(
  '/items',
  createProxyMiddleware({
    target: 'http://item-service:8081',
    changeOrigin: true,
  }),
);

app.use(
  '/orders',
  createProxyMiddleware({
    target: 'http://order-service:8082',
    changeOrigin: true,
  }),
);

app.use(
  '/payments',
  createProxyMiddleware({
    target: 'http://payment-service:8083',
    changeOrigin: true,
  }),
);

app.get('/', (req, res) => {
  res.json({
    message: 'API Gateway for Microservices Lab',
    routes: ['/items', '/orders', '/payments'],
  });
});

app.listen(PORT, () => {
  console.log(`API Gateway listening on port ${PORT}`);
});

