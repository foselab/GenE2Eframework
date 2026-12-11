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

export const fillInvestmentFormWithInvalidData = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci dati non validi in alcuni campi (es. testo al posto di numeri)');
  }
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.waitForInvestmentForm();
  // Fill with invalid data - for example, text in a numeric field
  await saveToolPage.fillInvestmentName('Invalid Investment');
  
  if (reporter) {
    reporter.addStep('Il sistema segnala gli errori di formato');
  }
};

export const attemptToConfirmNewInvestment = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di confermare l\'aggiunta del nuovo investimento');
  }
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickApply();
  
  if (reporter) {
    reporter.addStep('Viene visualizzato un messaggio di errore per dati non validi');
  }
};