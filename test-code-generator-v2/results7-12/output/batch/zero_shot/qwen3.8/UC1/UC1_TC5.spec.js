import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performInvalidPasswordCharacters } from './UC1_TC5.functions.js';

test.describe('UC1_TC5: Inserimento di caratteri non ammessi nella password', () => {
  test('Inserimento di caratteri non ammessi nella password', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC5", "Inserimento di caratteri non ammessi nella password");

    await performInvalidPasswordCharacters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});