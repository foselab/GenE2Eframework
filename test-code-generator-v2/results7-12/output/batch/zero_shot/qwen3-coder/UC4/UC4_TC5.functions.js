import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const enterBoundaryValues = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci valori al limite (minimo e massimo) nei campi del modulo SAVE');
  }
  const saveToolPage = new SaveToolPage(page);
  
  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();
  await saveToolPage.clickAddInvestment();
  
  // Inseriamo un nome limite (es. massimo numero di caratteri)
  const maxName = 'A'.repeat(100); // Assumendo che il limite sia 100 caratteri
  await saveToolPage.fillInvestmentName(maxName);
  await saveToolPage.clickApply();
  
  if (reporter) {
    reporter.addStep('Il sistema accetta e processa questi valori senza errori');
  }
};

export const verifyBoundaryBehavior = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica il comportamento del sistema con questi valori estremi');
  }
  const saveToolPage = new SaveToolPage(page);
  
  // Verifichiamo che l'investimento sia stato creato correttamente
  await expect(saveToolPage.page.getByText('A'.repeat(100), { exact: false })).toBeVisible({ timeout: 10000 });
  
  if (reporter) {
    reporter.addStep('Il sistema si comporta come atteso anche con i valori di boundary');
  }
};