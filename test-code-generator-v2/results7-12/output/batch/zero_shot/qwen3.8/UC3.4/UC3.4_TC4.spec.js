import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetAndVerifyList, selectMultipleActionsAndVerify } from './UC3.4_TC4.functions.js';

test.describe('UC3.4_TC4: Selezione multipla di azioni sulla stessa scheda censimento', () => {
  test('Selezione multipla di azioni sulla stessa scheda censimento', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC4", "Selezione multipla di azioni sulla stessa scheda censimento");

    await openCensusSheetAndVerifyList(page, reporter);
    await selectMultipleActionsAndVerify(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});