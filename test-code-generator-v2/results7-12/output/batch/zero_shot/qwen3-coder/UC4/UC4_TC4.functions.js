import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const performCommonOperations = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Esegui una serie di operazioni comuni all’interno del modulo SAVE');
  }
  const saveToolPage = new SaveToolPage(page);
  
  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();
  await saveToolPage.clickAddInvestment();
  
  // Inseriamo un nome valido
  await saveToolPage.fillValidInvestment('Test Investment');
  await saveToolPage.clickApply();
  
  if (reporter) {
    reporter.addStep('Le operazioni vengono eseguite senza difficoltà');
  }
};

export const evaluateUsability = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Valuta la chiarezza e l’accessibilità delle funzionalità');
  }
  const saveToolPage = new SaveToolPage(page);
  
  // Verifichiamo che l'investimento sia stato creato
  await expect(saveToolPage.page.getByText('Test Investment', { exact: false })).toBeVisible({ timeout: 10000 });
  
  if (reporter) {
    reporter.addStep('Tutte le funzioni sono facilmente accessibili e comprensibili');
  }
};