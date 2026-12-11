import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const openSaveModule = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);

  if (reporter) {
    reporter.addStep('Accedi alla sezione relativa al modulo SAVE tramite il menù laterale di sinistra', true);
  }

  await saveToolPage.open();

  if (reporter) {
    reporter.addStep('La sezione del modulo SAVE viene visualizzata', true);
  }

  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
};

export const verifySaveInterfaceElements = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);

  if (reporter) {
    reporter.addStep('Verifica la presenza di tutti gli elementi dell’interfaccia', true);
  }

  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.applyButton).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.backButton).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Tutti gli elementi sono presenti e visibili', true);
  }
};