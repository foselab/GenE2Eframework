import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4.5_TC1.functions.js';

import { clickDetailAction } from './UC3.4.5_TC1.functions.js';

import { verifyDetailPageOpened } from './UC3.4.5_TC1.functions.js';

import { verifyGeneralDataAndHierarchy } from './UC3.4.5_TC1.functions.js';

import { verifyHierarchyNavigation } from './UC3.4.5_TC1.functions.js';

test.describe('UC3.4.5_TC1 - Visualizzazione dettaglio scheda censimento con dati validi', () => {
  test('should display census sheet detail with valid data', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC1", "Visualizzazione dettaglio scheda censimento con dati validi");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      await clickDetailAction(page, reporter);
      
      await verifyDetailPageOpened(page, reporter);
      
      await verifyGeneralDataAndHierarchy(page, reporter);
      
      await verifyHierarchyNavigation(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});