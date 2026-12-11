import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const step1_navigateToSave = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Sezione SAVE visualizzata: tab "Step 2 - Investimenti" visibile', true);
  }
};

export const step2_verifyElements = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.applyButton).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.backButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Tutti gli elementi dell\'interfaccia SAVE sono presenti e visibili: tab Step 2, Aggiungi Investimento, Applica, Torna', true);
  }
};