# nodeJS-instrumentation

A very simple sample ecommerce application built with Node.js, Express, and EJS.

## Features

- Product catalog with 3 sample products
- Add products to cart
- View cart and remove items
- Checkout using Cash on Delivery (COD)
- Order confirmation page

## Install and run

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm start
```

3. Open a browser and visit:

```text
http://localhost:3000
```

## Run with Docker Compose

This repository includes a Docker Compose stack for OpenTelemetry, Prometheus, Grafana, and Jaeger.

```bash
docker compose up --build
```

- Application: `http://localhost:3000`
- Prometheus: `http://localhost:9090`
- Grafana: `http://localhost:3001`
- Jaeger: `http://localhost:16686`

### Observability setup

- OpenTelemetry metrics are exported to the collector and scraped by Prometheus.
- Grafana is preconfigured with Prometheus as its default data source.
- Traces are sent to Jaeger via the OpenTelemetry Collector.
- Service name is set to `vgunti-ecommerece` and deployment environment is `TEST`.

