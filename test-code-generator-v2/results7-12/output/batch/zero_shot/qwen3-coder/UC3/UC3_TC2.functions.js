import { LoginPage } from '../../models/page_object_models/login_page.js';

export const attemptAccessWithoutAuthentication = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di accedere direttamente all’URL della sezione schede censimento senza login');
  }
  await page.goto(process.env.E2E_CTS_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
  
  if (reporter) {
    reporter.addStep('Inserisci credenziali non valide o lascia i campi vuoti');
  }
  const loginPage = new LoginPage(page);
  await loginPage.login('invalid@example.com', 'wrongpassword');
  
  if (reporter) {
    reporter.addStep('L’accesso viene negato e compare un messaggio di errore');
  }
  await loginPage.waitForAuthentication();
};