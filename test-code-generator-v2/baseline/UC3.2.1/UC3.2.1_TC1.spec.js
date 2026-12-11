import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  preconditionAccessCensusSearch,
  step1InsertValidName,
  step2ConfirmSearch,
  step3ViewSheetDetails
} from './UC3.2.1_TC1.functions.js';

test.describe('UC3.2.1_TC1: Ricerca scheda censimento per nome con risultati validi', () => {
  test('Ricerca scheda censimento per nome con risultati validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC1", "Ricerca scheda censimento per nome con risultati validi");

    await preconditionAccessCensusSearch(page, null);
    await step1InsertValidName(page, reporter);
    await step2ConfirmSearch(page, reporter);
    await step3ViewSheetDetails(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});
