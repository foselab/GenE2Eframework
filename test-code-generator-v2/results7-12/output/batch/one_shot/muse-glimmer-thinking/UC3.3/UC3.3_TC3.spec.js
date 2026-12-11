import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3, clickUploadButton, selectFile, proceedUpload } from './UC3.3_TC3.functions.js';

test("UC3.3_TC3 - Caricamento scheda censimento con dimensione file eccessiva", async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC3.3_TC3", "Caricamento scheda censimento con dimensione file eccessiva");
  await preconditionUC3(page, reporter);
  await clickUploadButton(page, reporter);
  await selectFile(page, reporter);
  await proceedUpload(page, reporter);
  reporter.onTestEnd(test, { status: "passed" });
});