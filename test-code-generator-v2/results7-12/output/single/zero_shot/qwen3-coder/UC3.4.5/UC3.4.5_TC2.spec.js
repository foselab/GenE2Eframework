import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetDetail } from './UC3.4.5_TC2.functions.js';

import { attemptToEditGeneralData } from './UC3.4.5_TC2.functions.js';

import { verifyNoEditingOptions } from './UC3.4.5_TC2.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

test.describe('UC3.4.5_TC2 - Tentativo di modifica dei dati in pagina di dettaglio', () => {
  test('should not allow editing in read-only detail page', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC2", "Tentativo di modifica dei dati in pagina di dettaglio");
    
    await performLogin({ page, reporter });
    
    // Verify the user is authenticated by checking the navbar
    const navbarPage = new (await import('../../models/page_object_models/navbar_page.js')).NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    
    await openCensusSheetDetail({ page, reporter });
    
    // Verify the detail page is in read-only mode
    const isReadOnly = await new CensusSheetPage(page).isDetailReadOnly();
    expect(isReadOnly).toBe(true);
    
    await attemptToEditGeneralData({ page, reporter });
    
    await verifyNoEditingOptions({ page, reporter });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});