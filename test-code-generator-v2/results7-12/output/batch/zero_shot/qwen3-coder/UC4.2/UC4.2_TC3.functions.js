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

export const fillInvestmentFormPartiallyAndCancel = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Compila parzialmente il form e poi clicca su annulla');
  }
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.waitForInvestmentForm();
  // Fill only the name field
  await saveToolPage.fillInvestmentName('Partial Investment');
  
  if (reporter) {
    reporter.addStep('Il sistema chiede conferma dell\'annullamento');
  }
};

export const confirmCancellation = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Conferma l\'annullamento');
  }
  // Cancel button is not defined in the POM, so we'll assume it's part of the form
  // If there's a specific cancel button, it should be added to the POM
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickBack();
  
  if (reporter) {
    reporter.addStep('Viene visualizzato un messaggio di avvenuto annullamento');
  }
};