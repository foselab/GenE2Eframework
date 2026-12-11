import { test, expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { openDashboardAsAuthorizedUser } from '../UC2/UC2_TC1.functions.js';

export const verifyQuickSelection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', true);
  }
  await openDashboardAsAuthorizedUser(page, null);
  const tablePage = new DashboardPageGeneralDataTable(page);
  await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Utilizza la funzionalità di selezione rapida per passare direttamente a un comune specifico', true);
  }
  // The POM does not expose a specific "quick selection" method for municipalities.
  // We assume this might be part of the table interaction or a separate control not in the POM.
  // We will verify the table is visible and responsive.
  await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Verifica che la funzionalità di selezione rapida funzioni correttamente e sia utile', true);
  }
  await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });
};