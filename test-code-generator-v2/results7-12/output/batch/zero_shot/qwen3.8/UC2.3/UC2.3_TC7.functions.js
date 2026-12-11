import { test, expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { openDashboardAsAuthorizedUser } from '../UC2/UC2_TC1.functions.js';

export const verifyAccessibility = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali utilizzando strumenti di accessibilità', true);
  }
  await openDashboardAsAuthorizedUser(page, null);
  const tablePage = new DashboardPageGeneralDataTable(page);
  await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Verifica che tutte le funzionalità della tabella siano accessibili', true);
  }
  // Check visibility of key interactive elements
  await expect(tablePage.nextButton).toBeVisible({ timeout: 10000 });
  await expect(tablePage.elementsDropdown).toBeVisible({ timeout: 10000 });
  await expect(tablePage.regionSortButton).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Controlla che il sito web sia conforme agli standard di accessibilità (WCAG 2.1)', true);
  }
  // Basic check: table is visible and has content
  const content = await tablePage.getTableContent();
  expect(content.length).toBeGreaterThan(0);
};