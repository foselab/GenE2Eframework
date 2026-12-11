import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const openSaveToolSection = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione relativa al modulo SAVE tramite il menù laterale di sinistra');
  }
  
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  
  if (reporter) {
    reporter.addStep('La sezione del modulo SAVE viene visualizzata');
  }
};

export const verifySaveToolInterfaceElements = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Verifica la presenza di tutti gli elementi dell’interfaccia');
  }
  
  const saveToolPage = new SaveToolPage(page);
  
  // Verifica che i principali elementi siano visibili
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.backButton).toBeVisible({ timeout: 10000 });
  
  if (reporter) {
    reporter.addStep('Tutti gli elementi sono presenti e visibili');
  }
};