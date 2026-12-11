import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const openSaveModule = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);

  await saveToolPage.open();
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La sezione del modulo SAVE è visualizzata', true);
  }
};

export const verifySaveInterfaceElements = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);

  await saveToolPage.clickStep2Investments();

  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La scheda Investimenti e il tasto Aggiungi Investimento sono presenti e visibili', true);
  }
};
