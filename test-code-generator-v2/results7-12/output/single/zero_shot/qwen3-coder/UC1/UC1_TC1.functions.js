import { LoginPage } from '../../models/page_object_models/login_page.js';

export const performLogin = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Inserisci le credenziali corrette nel form di login');
  }
  
  const loginPage = new LoginPage(page);
  await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
  
  if (reporter) {
    reporter.addStep('Clicca il tasto “Login”');
  }
  
  await loginPage.waitForAuthentication();
  
  if (reporter) {
    reporter.addStep('Visualizza il messaggio di operazione completata con successo');
  }
};