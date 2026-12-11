import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { accessPlatformAsRegisteredUser, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const preconditionUC2 = async (page, reporter) => {
  await accessPlatformAsRegisteredUser(page, reporter);
  if (reporter) {
    reporter.addStep('Precondizione UC2 eseguita: utente autenticato', true);
  }
};

export const step1_accessDashboard = async (page, reporter) => {
  await selectDashboardMenu(page, reporter);
  if (reporter) {
    reporter.addStep('La sezione dashboard viene visualizzata correttamente', true);
  }
};

export const step2_verifyTableVisible = async (page, reporter) => {
  const dashboard = new DashboardPageGeneralDataTable(page);
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
  const content = await dashboard.getTableContent();
  await expect(content.length).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep('La tabella dei dati generali è visibile e contiene le informazioni attese', true);
  }
};

export const step3_verifyPaginationAndElements = async (page, reporter) => {
  const dashboard = new DashboardPageGeneralDataTable(page);
  await expect(dashboard.nextButton).toBeVisible({ timeout: 10000 });
  await expect(dashboard.elementsDropdown).toBeVisible({ timeout: 10000 });
  await dashboard.changeElementsPerPage('25');
  await page.waitForLoadState('networkidle');
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
  await dashboard.navigateToNextPage();
  await page.waitForLoadState('networkidle');
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
  await dashboard.navigateToPageOne();
  await page.waitForLoadState('networkidle');
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Le funzionalità di scrolling e selezione del numero di elementi per pagina funzionano correttamente', true);
  }
};