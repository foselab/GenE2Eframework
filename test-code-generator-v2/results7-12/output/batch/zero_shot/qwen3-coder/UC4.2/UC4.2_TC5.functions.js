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

export const fillInvestmentFormWithBoundaryData = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci dati esattamente al limite dei campi (es. numero massimo di caratteri)');
  }
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.waitForInvestmentForm();
  // Fill with boundary data - for example, maximum allowed characters
  await saveToolPage.fillInvestmentName('A'.repeat(100)); // Assuming max 100 chars
  
  if (reporter) {
    reporter.addStep('Il sistema accetta o rifiuta i dati con un messaggio appropriato');
  }
};

export const confirmNewInvestment = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Conferma l\'aggiunta del nuovo investimento');
  }
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickApply();
  
  if (reporter) {
    reporter.addStep('Viene visualizzato un messaggio di conferma o di errore a seconda della validità dei dati');
  }
};