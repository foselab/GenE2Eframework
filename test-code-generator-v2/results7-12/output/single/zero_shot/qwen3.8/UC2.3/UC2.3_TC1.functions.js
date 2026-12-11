import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

export const openDashboard = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione dashboard tramite il menù apposito', true);
  }

  await page.goto(process.env.E2E_DASHBOARD_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });

  if (reporter) {
    reporter.addStep('La sezione dashboard viene visualizzata correttamente', true);
  }
};

export const verifyGeneralDataTable = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  if (reporter) {
    reporter.addStep('Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali', true);
  }

  await expect(table.dataTable).toBeVisible({ timeout: 10000 });

  const content = await table.getTableContent();
  expect(content.length).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('La tabella dei dati generali è visibile e contiene le informazioni attese', true);
  }
};

export const verifyPaginationAndElementsPerPage = async (page, reporter) => {
  const table = new DashboardPageGeneralDataTable(page);

  if (reporter) {
    reporter.addStep('Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina', true);
  }

  await expect(table.nextButton).toBeVisible({ timeout: 10000 });
  await expect(table.elementsDropdown).toBeVisible({ timeout: 10000 });

  await table.navigateToNextPage();
  await page.waitForLoadState('networkidle', { timeout: 20000 });

  await table.navigateToPageOne();
  await page.waitForLoadState('networkidle', { timeout: 20000 });

  await table.changeElementsPerPage('25');
  await page.waitForLoadState('networkidle', { timeout: 20000 });

  if (reporter) {
    reporter.addStep('Le funzionalità di scrolling e selezione del numero di elementi per pagina funzionano correttamente', true);
  }
};