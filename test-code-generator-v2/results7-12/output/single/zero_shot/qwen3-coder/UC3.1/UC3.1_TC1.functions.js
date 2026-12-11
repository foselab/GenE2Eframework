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

export const sortCensusSheetsByColumn = async ({ page, columnName, reporter }) => {
  if (reporter) {
    reporter.addStep(`Seleziona la colonna "${columnName}" per l'ordinamento`);
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  
  switch (columnName) {
    case 'Scheda':
      await censusSheetPage.clickSchedaColumn();
      break;
    case 'Proprietario':
      await censusSheetPage.clickProprietarioColumn();
      break;
    case 'Comune':
      await censusSheetPage.clickComuneColumn();
      break;
    case 'Stats':
      await censusSheetPage.clickStatsColumn();
      break;
    case 'Stato':
      await censusSheetPage.clickStatoColumn();
      break;
    case 'Info':
      await censusSheetPage.clickInfoColumn();
      break;
    case 'Creazione':
      await censusSheetPage.clickCreazioneColumn();
      break;
    case 'Aggiornamento':
      await censusSheetPage.clickAggiornamentoColumn();
      break;
    case 'Sottomissione':
      await censusSheetPage.clickSottomissioneColumn();
      break;
    default:
      throw new Error(`Colonna non supportata: ${columnName}`);
  }
  
  if (reporter) {
    reporter.addStep('Le righe vengono ordinate in base alla selezione');
  }
};