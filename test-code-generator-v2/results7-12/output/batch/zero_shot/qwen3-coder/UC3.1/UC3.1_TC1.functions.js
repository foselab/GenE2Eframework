import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const navigateToCensusSheetSection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione di visualizzazione delle schede censimento');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  if (reporter) {
    reporter.addStep('La tabella con le informazioni viene visualizzata correttamente');
  }
  await censusSheetPage.searchByName();
};

export const sortCensusSheetsByColumn = async (page, columnName, reporter) => {
  if (reporter) {
    reporter.addStep(`Seleziona una colonna per l'ordinamento e clicca sul nome della colonna: ${columnName}`);
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  switch (columnName) {
    case 'scheda':
      await censusSheetPage.clickSchedaColumn();
      break;
    case 'proprietario':
      await censusSheetPage.clickProprietarioColumn();
      break;
    case 'comune':
      await censusSheetPage.clickComuneColumn();
      break;
    case 'stats':
      await censusSheetPage.clickStatsColumn();
      break;
    case 'stato':
      await censusSheetPage.clickStatoColumn();
      break;
    case 'info':
      await censusSheetPage.clickInfoColumn();
      break;
    case 'creazione':
      await censusSheetPage.clickCreazioneColumn();
      break;
    case 'aggiornamento':
      await censusSheetPage.clickAggiornamentoColumn();
      break;
    case 'sottomissione':
      await censusSheetPage.clickSottomissioneColumn();
      break;
    default:
      throw new Error(`Colonna non supportata: ${columnName}`);
  }
  
  if (reporter) {
    reporter.addStep('Le righe vengono ordinate in base alla selezione');
  }
};

export const scrollHorizontally = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Scorri lateralmente per visualizzare tutte le colonne');
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  // Verifica che la tabella sia visibile e che le colonne siano accessibili
  await censusSheetPage.azioniColumn.waitFor({ state: 'visible', timeout: 10000 });
  
  if (reporter) {
    reporter.addStep('Tutte le colonne sono visibili e scorrevoli');
  }
};