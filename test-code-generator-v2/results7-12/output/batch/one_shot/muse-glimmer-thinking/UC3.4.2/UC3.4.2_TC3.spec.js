import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, selectDeleteNonExistent, attemptConfirmDeletion } from './UC3.4.2_TC3.functions.js';

test("UC3.4.2_TC3 - Elimina scheda censimento non esistente", async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC3.4.2_TC3", "Elimina scheda censimento non esistente");
  await precondition(page, reporter);
  await selectDeleteNonExistent(page, reporter);
  await attemptConfirmDeletion(page, reporter);
  reporter.onTestEnd(test, { status: "passed" });
});