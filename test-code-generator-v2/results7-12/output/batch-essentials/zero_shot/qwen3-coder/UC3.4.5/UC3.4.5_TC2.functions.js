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

export const openDetailPage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Apri la pagina di dettaglio di una scheda censimento');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
};

export const verifyReadOnlyMode = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('La pagina si apre in modalità sola lettura');
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  // Verify read-only message is visible
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};

export const attemptToModifyGeneralData = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di modificare un campo dei dati generali dell\'area');
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  // Try to modify area name input (should not be editable)
  await expect(censusSheetPage.detailAreaNameInput).toBeDisabled({ timeout: 10000 });
};

export const verifyNoEditingOptions = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che non ci siano opzioni di editing disponibili');
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  // Verify no edit buttons are visible
  await expect(censusSheetPage.editOption).not.toBeVisible({ timeout: 10000 });
};