const Sentry = require("@sentry/node");

Sentry.init({
  dsn: "YOUR_DSN",
  sendDefaultPii: true,
  debug: true,
  beforeSendMetric: (metric) => {
    console.log("beforeSendMetric", metric);
    return metric;
  },
});
