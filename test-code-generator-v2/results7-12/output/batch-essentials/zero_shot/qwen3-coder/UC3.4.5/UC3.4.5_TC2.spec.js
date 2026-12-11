import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4.5_TC2.functions.js';

import { openDetailPage } from './UC3.4.5_TC2.functions.js';

import { verifyReadOnlyMode } from './UC3.4.5_TC2.functions.js';

import { attemptToModifyGeneralData } from './UC3.4.5_TC2.functions.js';

import { verifyNoEditingOptions } from './UC3.4.5_TC2.functions.js';

test.describe('UC3.4.5_TC2 - Tentativo di modifica dei dati in pagina di dettaglio', () => {
  test('should not allow data modification in detail page', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC2", "Tentativo di modifica dei dati in pagina di dettaglio");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      await openDetailPage(page, reporter);
      
      await verifyReadOnlyMode(page, reporter);
      
      await attemptToModifyGeneralData(page, reporter);
      
      await verifyNoEditingOptions(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});