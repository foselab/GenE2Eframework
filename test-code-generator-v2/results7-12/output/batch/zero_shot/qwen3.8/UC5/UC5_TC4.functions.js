import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const repeatedLanguageChange = async (page, reporter) => {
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
    reporter.addStep('Seleziona una lingua, poi selezionala nuovamente dopo il ricaricamento della pagina', true);
  }

  // Select Italian
  await navbarPage.selectItalianLanguage();
  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

  // Select English
  await navbarPage.selectEnglishLanguage();
  await expect(navbarPage.englishLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

  // Select Italian again
  await navbarPage.selectItalianLanguage();
  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

  if (reporter) {
    reporter.addStep('La selezione viene accettata e il portale si aggiorna di conseguenza', true);
  }

  if (reporter) {
    reporter.addStep('Verifica che il portale rimanga nella lingua selezionata anche dopo più cambi', true);
  }

  // Verify that the language remains Italian after multiple changes
  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });
};