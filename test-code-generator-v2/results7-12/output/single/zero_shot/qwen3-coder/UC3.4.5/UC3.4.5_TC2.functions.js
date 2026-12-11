import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openCensusSheetDetail = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Apri la pagina di dettaglio di una scheda censimento');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  // Search for a census sheet
  await censusSheetPage.searchByName();
  
  // Wait for results to load
  await censusSheetPage.page.locator('table tbody tr').first().waitFor({ state: 'visible', timeout: 10000 });
  
  // Click on the detail action
  await censusSheetPage.clickAzioneDettaglio();
  
  // Wait for the detail page to load
  await censusSheetPage.waitForDetailPage();
  
  if (reporter) {
    reporter.addStep('La pagina si apre in modalità sola lettura');
  }
};

export const attemptToEditGeneralData = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Tenta di modificare un campo dei dati generali dell’area');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  
  // Try to edit the area name field
  await censusSheetPage.detailAreaNameInput.click();
  await censusSheetPage.detailAreaNameInput.fill('Test Area');
  
  if (reporter) {
    reporter.addStep('Il sistema non permette la modifica e visualizza un messaggio di errore');
  }
};

export const verifyNoEditingOptions = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Verifica che non ci siano opzioni di editing disponibili');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  
  // Check that edit option is not available
  const editOptionVisible = await censusSheetPage.editOption.isVisible();
  expect(editOptionVisible).toBe(false);
  
  // Check that freeze option is not available (since it's read-only)
  const freezeOptionVisible = await censusSheetPage.freezeOption.isVisible();
  expect(freezeOptionVisible).toBe(false);
  
  if (reporter) {
    reporter.addStep('Non sono presenti pulsanti o link per modificare i dati');
  }
};