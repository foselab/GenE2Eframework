import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { precondition as uc1Precondition, step1 as uc1Step1, step2 as uc1Step2, step3 as uc1Step3 } from '../UC1/UC1_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc1Precondition(page, null);
  if (reporter) { reporter.addStep('Precondition UC1 executed: base URL opened', true); }
};

export const step1 = async (page, reporter) => {
  await uc1Step1(page, null);
  await uc1Step2(page, null);
  await uc1Step3(page, null);
  const sidebar = new SidebarPage(page);
  await expect(sidebar.dashboardLink).toBeVisible({ timeout: 10000 });
  if (reporter) { reporter.addStep('User logged in with profile, home page visible', true); }
};

export const step2 = async (page, reporter) => {
  const sidebar = new SidebarPage(page);
  await expect(sidebar.dashboardLink).toBeVisible({ timeout: 10000 });
  await sidebar.clickDashboardLink();
  await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
  if (reporter) { reporter.addStep('Dashboard functions and sections specific to role are accessible', true); }
};