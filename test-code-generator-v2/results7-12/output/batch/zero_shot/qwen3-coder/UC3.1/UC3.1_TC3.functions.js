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

export const sortCensusSheetsByMultipleColumns = async (page, columnNames, reporter) => {
  if (reporter) {
    reporter.addStep(`Seleziona più colonne per l'ordinamento e clicca sul nome delle colonne: ${columnNames.join(', ')}`);
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  for (const columnName of columnNames) {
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
  }
  
  if (reporter) {
    reporter.addStep('Le righe vengono ordinate in base alle selezioni multiple');
  }
};