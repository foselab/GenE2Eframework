import { LoginPage } from '../../models/page_object_models/login_page.js';

import { expect } from '@playwright/test';

export const loginWithValidCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  if (reporter) reporter.addStep('Precondition: L\'utente non è autenticato', true);

  await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
  if (reporter) reporter.addStep('Inserisci le credenziali corrette nel form di login', true);

  await loginPage.waitForAuthentication();
  if (reporter) reporter.addStep('Clicca il tasto "Login"', true);

  await expect(page).toHaveURL(/^(?!.*idp\.smartcityplatform).*/ , { timeout: 10000 });
  if (reporter) reporter.addStep('Visualizza il messaggio di operazione completata con successo', true);
};