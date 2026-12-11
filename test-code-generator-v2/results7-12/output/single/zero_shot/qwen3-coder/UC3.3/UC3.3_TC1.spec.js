import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { uploadValidCensusSheet } from './UC3.3_TC1.functions.js';

test.describe('UC3.3_TC1 - Caricamento scheda censimento con dati validi e formato supportato', () => {
  test('should upload a valid census sheet successfully', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC1", "Caricamento scheda censimento con dati validi e formato supportato");
    
    await performLogin({ page, reporter });
    
    // Verify the user is authenticated by checking the navbar
    const navbarPage = new (await import('../../models/page_object_models/navbar_page.js')).NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    
    await openCensusSheetSection({ page, reporter });
    
    // Verify the census sheet section is opened
    await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
    
    await uploadValidCensusSheet({ page, reporter });
    
    // Verify the upload was successful
    const censusSheetPageUpload = new (await import('../../models/page_object_models/census_sheet_page_upload.js')).CensusSheetPageUpload(page);
    expect(await censusSheetPageUpload.isUploadSuccessVisible()).toBe(true);
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});