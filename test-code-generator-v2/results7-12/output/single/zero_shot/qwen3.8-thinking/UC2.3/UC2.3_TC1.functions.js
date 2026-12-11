import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import {
  precondition_loggedIn,
  step2_selectDashboard
} from '../UC2/UC2_TC1.functions.js';

export const step1_accessDashboard = async (page, reporter) => {
  await precondition_loggedIn(page, null);
  await step2_selectDashboard(page, null);
  if (reporter) {
    reporter.addStep('Sezione dashboard visualizzata correttamente', true);
  }
};

export const step2_verifyGeneralDataTable = async (page, reporter) => {
  const dataTable = new DashboardPageGeneralDataTable(page);
  await expect(dataTable.dataTable).toBeVisible({ timeout: 10000 });
  const content = await dataTable.getTableContent();
  expect(content.length).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep(`Tabella dati generali visibile con contenuto: ${content.substring(0, 80)}`, true);
  }
};

export const step3_verifyPaginationAndElementsPerPage = async (page, reporter) => {
  const dataTable = new DashboardPageGeneralDataTable(page);

  await expect(dataTable.nextButton).toBeVisible({ timeout: 10000 });
  await expect(dataTable.elementsDropdown).toBeVisible({ timeout: 10000 });

  await dataTable.changeElementsPerPage('25');
  await page.waitForLoadState('networkidle');

  const content = await dataTable.getTableContent();
  expect(content.length).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('Paginazione e selezione elementi per pagina funzionanti correttamente', true);
  }
};