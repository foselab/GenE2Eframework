import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const navigateToInvestmentsSection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Naviga nella sezione dedicata agli investimenti');
  }
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickStep2Investments();
  
  if (reporter) {
    reporter.addStep('La sezione viene visualizzata correttamente');
  }
};

export const clickAddInvestmentButton = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto per aggiungere un nuovo investimento');
  }
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickAddInvestment();
  
  if (reporter) {
    reporter.addStep('Il form di inserimento dati si apre');
  }
};

export const fillInvestmentFormWithValidData = async (page, reporter, investmentName) => {
  if (reporter) {
    reporter.addStep('Compila il form con tutti i parametri richiesti in modo corretto');
  }
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.fillValidInvestment(investmentName);
  
  if (reporter) {
    reporter.addStep('Il form viene compilato senza errori');
  }
};

export const confirmNewInvestment = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Conferma l\'aggiunta del nuovo investimento');
  }
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickApply();
  
  if (reporter) {
    reporter.addStep('Viene visualizzato un messaggio di conferma');
  }
};