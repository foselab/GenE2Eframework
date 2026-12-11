import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openSaveModule, verifySaveInterfaceElements } from './UC4_TC1.functions.js';

test.describe('UC4_TC1: Apertura modulo SAVE con successo', () => {
  test('Apertura modulo SAVE con successo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC1", "Apertura modulo SAVE con successo");

    await performValidLogin(page, null);
    await openSaveModule(page, reporter);
    await verifySaveInterfaceElements(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});