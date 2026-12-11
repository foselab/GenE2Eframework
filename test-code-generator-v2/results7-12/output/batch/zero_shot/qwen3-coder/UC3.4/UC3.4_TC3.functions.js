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

export const attemptActionWithoutPermissions = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di eseguire un’azione che richiede permessi superiori');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  
  // Try to click on an action that requires higher permissions
  // This is a placeholder - in real scenario we would need to identify the specific restricted action
  const restrictedAction = page.locator('[data-kt-cts-table-filter="restricted_action"]');
  if (await restrictedAction.isVisible()) {
    await restrictedAction.click();
  }
};