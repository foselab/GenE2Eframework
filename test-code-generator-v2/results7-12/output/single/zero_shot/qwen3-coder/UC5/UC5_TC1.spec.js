import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { selectItalianLanguage } from './UC5_TC1.functions.js';

test.describe('UC5_TC1 - Selezione lingua italiana', () => {
  test('should select italian language and verify the portal is displayed in italian', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC1", "Selezione lingua italiana");
    
    await performLogin({ page, reporter });
    
    await selectItalianLanguage({ page, reporter });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});