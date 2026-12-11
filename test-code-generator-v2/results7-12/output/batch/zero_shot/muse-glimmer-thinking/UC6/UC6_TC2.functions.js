import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  await page.goto(process.env.E2E_BASE_URL);
  if (reporter) reporter.addStep('Opened base URL without login', true);
};

export const step1 = async (page, reporter) => {
  const navbar = new NavbarPage(page);
  await expect(navbar.userIcon).toBeHidden({ timeout: 10000 });
  if (reporter) reporter.addStep('Login page displayed, user not authenticated', true);
};

export const step2 = async (page, reporter) => {
  const navbar = new NavbarPage(page);
  await expect(navbar.logoutSelection).toBeHidden({ timeout: 10000 });
  if (reporter) reporter.addStep('Logout not accessible, authentication required', true);
};