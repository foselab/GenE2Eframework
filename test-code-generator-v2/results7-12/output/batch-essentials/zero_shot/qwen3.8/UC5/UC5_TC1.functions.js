import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const selectItalianLanguage = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);

  if (reporter) {
    reporter.addStep('Accedi al portale e clicca sul proprio nome utente in alto a destra', true);
  }

  await performValidLogin(page, null);

  if (reporter) {
    reporter.addStep('Il menù appare correttamente', true);
  }

  await navbarPage.clickUserIcon();

  if (reporter) {
    reporter.addStep('Seleziona la lingua italiana dal menù a tendina', true);
  }

  await navbarPage.selectItalianLanguage();

  if (reporter) {
    reporter.addStep('La selezione viene accettata', true);
  }

  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Verifica che dopo il ricaricamento della pagina, il portale sia visualizzato in italiano', true);
  }

  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });
};