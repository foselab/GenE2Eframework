import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4.5_TC4.functions.js';

import { openDetailPage } from './UC3.4.5_TC4.functions.js';

import { verifyHierarchyVisibility } from './UC3.4.5_TC4.functions.js';

import { selectHierarchyNode } from './UC3.4.5_TC4.functions.js';

import { verifyNodeDetails } from './UC3.4.5_TC4.functions.js';

import { navigateBackAndSelectAnotherNode } from './UC3.4.5_TC4.functions.js';

test.describe('UC3.4.5_TC4 - Navigazione nella gerarchia dei POD e Aree Omogenee', () => {
  test('should navigate hierarchy correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC4", "Navigazione nella gerarchia dei POD e Aree Omogenee");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      await openDetailPage(page, reporter);
      
      await verifyHierarchyVisibility(page, reporter);
      
      await selectHierarchyNode(page, reporter);
      
      await verifyNodeDetails(page, reporter);
      
      await navigateBackAndSelectAnotherNode(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});