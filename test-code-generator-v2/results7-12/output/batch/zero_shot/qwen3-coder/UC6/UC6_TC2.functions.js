import { LoginPage } from '../../models/page_object_models/login_page.js';

export const navigateToLogin = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi al sito senza effettuare il login');
  }
  await page.goto(process.env.E2E_LOGIN_URL);
  
  if (reporter) {
    reporter.addStep('La pagina di login viene visualizzata');
  }
};

export const attemptLogout = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di accedere alla funzione di logout');
  }
  await page.goto(process.env.E2E_SAVE_URL + '/logout');
  
  if (reporter) {
    reporter.addStep('Il sistema richiede l’autenticazione');
  }
};