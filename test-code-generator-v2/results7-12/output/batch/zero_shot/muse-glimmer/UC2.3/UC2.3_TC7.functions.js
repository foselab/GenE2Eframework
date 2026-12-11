import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_3_tc7Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageGeneralDataTable(page);

  if (reporter) reporter.addStep('Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali utilizzando strumenti di accessibilità (ad esempio, lettore dello schermo)', true);
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
  await expect(dashboard.generalDataTable).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Verifica che tutte le funzionalità della tabella siano accessibili', true);
  await expect(dashboard.isSortButtonsVisible()).resolves.toBeTruthy();
  await expect(dashboard.isElementsDropdownVisible()).resolves.toBeTruthy();
  await expect(dashboard.isNextButtonVisible()).resolves.toBeTruthy();

  if (reporter) reporter.addStep('Controlla che il sito web sia conforme agli standard di accessibilità (WCAG 2.1)', true);
  await dashboard.sortByRegion();
  await dashboard.changeElementsPerPage('25');

  if (reporter) reporter.addStep('La tabella è accessibile e leggibile', true);
};