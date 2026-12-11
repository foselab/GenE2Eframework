import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from './UC3_TC1.functions.js';

test.describe('UC3_TC1: Apertura interfaccia gestione schede censimento con successo', () => {
  test('Apertura interfaccia gestione schede censimento con successo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC1", "Apertura interfaccia gestione schede censimento con successo");

    await performLogin(page, reporter);

    await openCensusSheetSection(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});