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

export const clickActionsButton = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto azioni di una scheda censimento');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
};

export const clickDeleteAction = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona l\'operazione di cancellazione di una scheda censimento esistente');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDelete();
};

export const confirmDeleteAction = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Conferma l\'eliminazione della scheda indicata');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickConfirmAzioneDelete();
};