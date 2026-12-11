import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openCensusSheetSection = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Seleziona la voce del menù laterale relativa alle schede censimento');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  if (reporter) {
    reporter.addStep('La sezione delle schede censimento si apre correttamente');
  }
};

export const clickActionsButtonOnCensusSheet = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto azioni di una scheda censimento');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  
  if (reporter) {
    reporter.addStep('Viene visualizzata la palette di operazioni disponibili');
  }
};

export const clickDetailActionOnCensusSheet = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Seleziona l\'operazione di dettaglio su una scheda esistente');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  
  if (reporter) {
    reporter.addStep('La pagina di dettaglio si apre correttamente');
  }
};

export const verifyGeneralDataAndHierarchy = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Verifica la presenza dei dati generali dell\'area e della gerarchia dei POD e Aree Omogenee');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.waitForDetailPage();
  
  // Verify general data section is visible
  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  
  // Verify POD tree is visible
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
  
  // Verify homogeneous areas tree is visible
  await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  
  if (reporter) {
    reporter.addStep('Tutti i dati richiesti sono visualizzati correttamente');
  }
};

export const navigateHierarchy = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Prova a navigare nella gerarchia dei POD e Aree Omogenee');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  
  // Verify POD tree has nodes
  const podsCount = await censusSheetPage.getDetailPodsCount();
  if (podsCount > 0) {
    await censusSheetPage.clickFirstPod();
  }
  
  // Verify homogeneous areas tree has nodes
  const areasCount = await censusSheetPage.getDetailHomogeneousAreasCount();
  if (areasCount > 0) {
    await censusSheetPage.detailHomogeneousAreaTree.locator('.jstree-anchor').first().click();
  }
  
  if (reporter) {
    reporter.addStep('La navigazione avviene senza errori');
  }
};