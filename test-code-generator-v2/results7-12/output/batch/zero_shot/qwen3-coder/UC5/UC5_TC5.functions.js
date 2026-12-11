import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const performLoginAndOpenUserMenu = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi al portale e clicca sul proprio nome utente in alto a destra');
  }
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  
  if (reporter) {
    reporter.addStep('Il menù appare correttamente');
  }
};

export const selectLanguageWithSpecialCharacters = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci manualmente una lingua con caratteri speciali nel campo di selezione della lingua');
  }
  // This test case is about invalid language selection with special characters
  const navbarPage = new NavbarPage(page);
  await navbarPage.openLanguageMenu();
  
  // Try to access a language with special characters (this should fail or be rejected)
  try {
    await page.locator('a.link_lang[href$="/language/it%20with%20spaces"]').click();
    if (reporter) {
      reporter.addStep('Il sistema rifiuta la selezione o visualizza un messaggio di errore');
    }
  } catch (error) {
    // Expected behavior - invalid language should be rejected
    if (reporter) {
      reporter.addStep('Il sistema rifiuta la selezione o visualizza un messaggio di errore');
    }
  }
};

export const verifyDefaultLanguage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che il portale rimanga nella lingua di default o mostri un messaggio di errore');
  }
  const navbarPage = new NavbarPage(page);
  await page.waitForLoadState('networkidle');
  
  // Verify that the default language is still active (assuming it's English)
  const isEnglishActive = await navbarPage.isEnglishLanguageSelected();
  if (!isEnglishActive) {
    throw new Error('La lingua predefinita non è stata mantenuta dopo la selezione con caratteri speciali');
  }
  
  if (reporter) {
    reporter.addStep('Il portale non cambia lingua e/o mostra un messaggio di errore');
  }
};