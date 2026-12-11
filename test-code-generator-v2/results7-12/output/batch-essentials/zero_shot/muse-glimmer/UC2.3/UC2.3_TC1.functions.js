import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_3_tc1Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageGeneralDataTable(page);

  if (reporter) reporter.addStep('Accedi alla sezione dashboard tramite il menù apposito', true);
  await expect(page).toHaveURL(new RegExp(process.env.E2E_DASHBOARD_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), { timeout: 10000 });

  if (reporter) reporter.addStep('Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali', true);
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
  await expect(dashboard.isTableVisible()).resolves.toBeTruthy();

  const content = await dashboard.getTableContent();
  await expect(content.length).toBeGreaterThan(0);

  if (reporter) reporter.addStep('Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina', true);
  await expect(dashboard.isNextButtonVisible()).resolves.toBeTruthy();
  await expect(dashboard.isElementsDropdownVisible()).resolves.toBeTruthy();
  await dashboard.changeElementsPerPage('25');
  await dashboard.navigateToNextPage();
  await dashboard.navigateToPageOne();

  if (reporter) reporter.addStep('Le funzionalità di scrolling e selezione del numero di elementi per pagina funzionano correttamente', true);
};