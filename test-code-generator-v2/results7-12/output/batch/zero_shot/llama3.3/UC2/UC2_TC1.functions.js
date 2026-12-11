import { test, expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openDashboard = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();
  if (reporter) {
    reporter.addStep('Open dashboard', true);
  }
};

export const verifyDashboardOpened = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify dashboard opened', true);
  }
};