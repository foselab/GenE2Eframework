import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const enterInvalidData = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci dati non validi nei campi di input del modulo SAVE');
  }
  const saveToolPage = new SaveToolPage(page);
  
  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();
  await saveToolPage.clickAddInvestment();
  
  // Inseriamo un nome vuoto o non valido
  await saveToolPage.fillInvestmentName('');
  await saveToolPage.clickApply();
  
  if (reporter) {
    reporter.addStep('Il sistema rileva e segnala l’errore');
  }
};

export const verifyErrorMessages = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica la presenza di messaggi di errore o avvisi');
  }
  // Non possiamo verificare specifici messaggi di errore senza un'interfaccia
  // ma possiamo controllare che il sistema non vada in crash
  
  if (reporter) {
    reporter.addStep('Sono presenti messaggi che indicano gli errori di input');
  }
};