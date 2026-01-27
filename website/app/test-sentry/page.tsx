"use client"
import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function TestSentry() {
  useEffect(() => {
    // Test Sentry logging
    Sentry.logger.info('User triggered test log', { log_source: 'sentry_test' });

    // Also test console logging that should be captured
    console.log('This is a test console.log');
    console.warn('This is a test console.warn');
    console.error('This is a test console.error');
  }, []);

  const triggerError = () => {
    // Test error capturing
    try {
      throw new Error('Test error from Stage AI website');
    } catch (error) {
      Sentry.captureException(error);
    }
  };

  const sendCustomLog = () => {
    Sentry.logger.info('Button clicked - custom log', {
      log_source: 'button_click',
      timestamp: new Date().toISOString()
    });
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Sentry Test Page</h1>
      <div className="space-y-4">
        <button
          onClick={triggerError}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Trigger Test Error
        </button>
        <button
          onClick={sendCustomLog}
          className="px-4 py-2 bg-blue-500 text-white rounded ml-4"
        >
          Send Custom Log
        </button>
        <p className="text-sm text-gray-600">
          Check your Sentry dashboard to see the logs and errors.
        </p>
      </div>
    </div>
  );
}