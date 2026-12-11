import { precondition as uc1Precondition, step1 as uc1Step1, step2 as uc1Step2, step3 as uc1Step3 } from '../UC1/UC1_TC1.functions.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  await uc1Precondition(page, null);
  if (reporter) reporter.addStep('Precondition UC1: opened base URL', true);
};

export const step1 = async (page, reporter) => {
  await uc1Step1(page, null);
  await uc1Step2(page, null);
  await uc1Step3(page, null);
  const sidebar = new SidebarPage(page);
  await sidebar.clickCensusSheetLink();
  const census = new CensusSheetPage(page);
  await census.searchInput.waitFor({ state: 'visible', timeout: 20000 });
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Sezione schede censimento aperta', true);
};

export const step2 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  await expect(census.azioniColumn).toBeVisible({ timeout: 10000 });
  await expect(census.schedaColumn).toBeVisible({ timeout: 10000 });
  await expect(census.proprietarioColumn).toBeVisible({ timeout: 10000 });
  await expect(census.comuneColumn).toBeVisible({ timeout: 10000 });
  await expect(census.statoColumn).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Tutti gli elementi previsti presenti e funzionanti', true);
};