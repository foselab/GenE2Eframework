import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { precondition as uc2Precondition, step2 as uc2Step2 } from '../UC2/UC2_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc2Precondition(page, null);
  if (reporter) { reporter.addStep('Precondition UC2 executed', true); }
};

export const step1 = async (page, reporter) => {
  await uc2Step2(page, null);
  const dashboard = new DashboardPageGeneralDataTable(page);
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) { reporter.addStep('Dashboard section opened and table visible', true); }
};

export const step2 = async (page, reporter) => {
  const dashboard = new DashboardPageGeneralDataTable(page);
  await dashboard.navigateToPageOne();
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) { reporter.addStep('Quick selection navigates to page one', true); }
};

export const step3 = async (page, reporter) => {
  const dashboard = new DashboardPageGeneralDataTable(page);
  await expect(dashboard.pageOneLink).toBeVisible({ timeout: 10000 });
  if (reporter) { reporter.addStep('Quick selection functionality is usable', true); }
};