import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const navigateToCensusSheetSection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e autenticati correttamente');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  if (reporter) {
    reporter.addStep('Seleziona la voce del menù laterale relativa alle schede censimento');
  }
  await page.waitForURL(/censustechsheet/, { timeout: 20000 });
};

export const selectMultipleActions = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona più azioni sulla stessa scheda censimento');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  
  // Select multiple actions
  const downloadAction = page.locator('[data-kt-cts-table-filter="download_row"]');
  const editAction = page.locator('[data-kt-cts-table-filter="edit_row"]');
  
  if (await downloadAction.isVisible()) {
    await downloadAction.click();
  }
  
  if (await editAction.isVisible()) {
    await editAction.click();
  }
};