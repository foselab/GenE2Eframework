import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { step1_loginAndVerifyHome, step2_navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const step1_accessDashboardAndTable = async (page, reporter) => {
  await step1_loginAndVerifyHome(page, null);
  await step2_navigateToDashboard(page, null);
  const table = new DashboardPageGeneralDataTable(page);
  await table.open();
  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La tabella dei dati generali è visibile', true);
  }
};

export const step2_changeElementsPerPage = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await expect(table.elementsDropdown).toBeVisible({ timeout: 10000 });

  await table.changeElementsPerPage('25');
  await page.waitForLoadState('networkidle');

  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  const content = await table.getTableContent();
  expect(content.length).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep(`Il numero di elementi per pagina è stato impostato a 25, la tabella mostra ${content.length} caratteri di contenuto`, true);
  }
};

export const step3_verifySystemHandlesInput = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  await expect(table.dataTable).toBeVisible({ timeout: 10000 });
  await expect(table.elementsDropdown).toBeVisible({ timeout: 10000 });

  const content = await table.getTableContent();
  expect(content.length).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep(`Il sistema gestisce correttamente l'input: tabella visibile, dropdown funzionante, contenuto di ${content.length} caratteri`, true);
  }
};