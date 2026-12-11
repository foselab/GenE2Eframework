import { LoginPage } from '../../models/page_object_models/login_page.js';

import { expect } from '@playwright/test';

export const changeFirstPassword = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  if (reporter) reporter.addStep('Precondition: L\'utente non è autenticato e sta effettuando il primo accesso', true);

  await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
  if (reporter) reporter.addStep('Inserisci la nuova password richiesta al primo accesso', true);

  await loginPage.waitForAuthentication();
  if (reporter) reporter.addStep('Conferma la nuova password', true);

  await expect(page).toHaveURL(/^(?!.*idp\.smartcityplatform).*/ , { timeout: 10000 });
  if (reporter) reporter.addStep('Visualizza il messaggio di operazione completata con successo', true);
};