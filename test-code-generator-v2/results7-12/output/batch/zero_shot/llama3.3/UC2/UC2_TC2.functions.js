import { test, expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const tryAccessDashboardWithoutAuthorization = async (page, reporter) => {
  await page.goto(process.env.E2E_DASHBOARD_URL);
  if (reporter) {
    reporter.addStep('Try access dashboard without authorization', true);
  }
};

export const verifyAccessDenied = async (page, reporter) => {
  await expect(page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify access denied', true);
  }
};