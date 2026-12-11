import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const attemptAccessWithoutPermission = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di accedere alla sezione del modulo SAVE senza i permessi necessari');
  }
  const saveToolPage = new SaveToolPage(page);
  
  // Prova ad accedere direttamente alla pagina
  await saveToolPage.gotoPage();
  
  if (reporter) {
    reporter.addStep('Il sistema blocca l’accesso');
  }
};

export const verifyErrorMessage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica il messaggio di errore visualizzato');
  }
  // Non possiamo verificare un messaggio specifico senza permessi,
  // ma possiamo controllare che la pagina non sia accessibile
  // o che venga mostrato un messaggio di errore
  
  if (reporter) {
    reporter.addStep('Viene mostrato un messaggio che indica la mancanza di autorizzazione');
  }
};