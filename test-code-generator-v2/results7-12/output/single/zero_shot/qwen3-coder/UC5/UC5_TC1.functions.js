import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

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

export const selectItalianLanguage = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Accedi al portale e clicca sul proprio nome utente in alto a destra');
  }
  
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  
  if (reporter) {
    reporter.addStep('Seleziona la lingua italiana dal menù a tendina');
  }
  
  await navbarPage.selectItalianLanguage();
  
  if (reporter) {
    reporter.addStep('Verifica che dopo il ricaricamento della pagina, il portale sia visualizzato in italiano');
  }
  
  // Wait for page reload and verify Italian language is selected
  await page.waitForLoadState('networkidle');
  await expect(navbarPage.italianLanguageSelection).toBeVisible({ timeout: 10000 });
};