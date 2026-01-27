// This file configures the initialization of Sentry on the client.
// The config you add here will be used whenever a users loads a page in their browser.

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://d8c2687fbf7c64436b91ea582e7ba7e3@o4510095518990336.ingest.de.sentry.io/4510095520956496",

  integrations: [
    // send console.log, console.warn, and console.error calls as logs to Sentry
    Sentry.consoleLoggingIntegration({ levels: ["log", "warn", "error"] }),
  ],

  // Enable logs to be sent to Sentry
  enableLogs: true,

  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: 1,

  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,

  // Uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: process.env.NODE_ENV === 'development',
});