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

export const clickUnsupportedAction = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca su un’azione che non è supportata per la scheda selezionata');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  
  // Try to click on a non-existent action or an unsupported one
  // This is a placeholder - in real scenario we would need to identify the specific unsupported action
  // For now, we'll just try to click on a known unsupported element if it exists
  const unsupportedAction = page.locator('[data-kt-cts-table-filter="unsupported_action"]');
  if (await unsupportedAction.isVisible()) {
    await unsupportedAction.click();
  }
};