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

export const clickDetailActionForPartialData = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona l\'operazione di dettaglio su una scheda con dati parziali o mancanti');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
};

export const verifyPartialDataMessage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('La pagina di dettaglio si apre ma segnala la mancanza di informazioni');
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  // Verify the page opened
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};

export const verifyErrorMessageVisibility = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica la presenza di un messaggio che indica la mancanza di dati');
  }
  // This would be a custom locator for the error message
  // Since we don't have a specific locator for this in the POM, we'll check for any error-like text or element
  const errorMessage = page.locator('.alert.alert-warning').first();
  await expect(errorMessage).toBeVisible({ timeout: 10000 });
};

export const verifyAddDataOptions = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Controlla se sono presenti link o opzioni per aggiungere i dati mancanti');
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  // Verify add data options are visible
  await expect(censusSheetPage.uploadButton).toBeVisible({ timeout: 10000 });
};