import { expect } from '@playwright/test';

import { DashboardPagePdfDownload } from '../../models/page_object_models/dashboard_page_pdf_download.js';

import { accessPlatformAsRegisteredUser, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

let pendingDownload = null;

export const prepareDashboard = async (page, reporter) => {
  await accessPlatformAsRegisteredUser(page, null);
  await selectDashboardMenu(page, null);
  if (reporter) {
    reporter.addStep('Precondition UC2 executed: user authenticated and dashboard opened', true);
  }
};

export const clickDownloadPDF = async (page, reporter) => {
  const dashboardPage = new DashboardPagePdfDownload(page);
  await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    dashboardPage.downloadPDF()
  ]);
  pendingDownload = download;
  const filename = await download.suggestedFilename();
  expect(filename).toBeTruthy();
  if (reporter) {
    reporter.addStep(`Download initiated for file ${filename}`, true);
  }
};

export const confirmDownload = async (page, reporter) => {
  if (!pendingDownload) {
    throw new Error('No pending download found');
  }
  const filename = await pendingDownload.suggestedFilename();
  expect(filename.length).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep(`Download confirmed for file ${filename}`, true);
  }
};

export const verifyCompletion = async (page, reporter) => {
  if (!pendingDownload) {
    throw new Error('No pending download found');
  }
  const dashboardPage = new DashboardPagePdfDownload(page);
  await expect(dashboardPage.downloadPDFButton).toBeVisible({ timeout: 10000 });
  const path = await pendingDownload.path();
  expect(path).toBeTruthy();
  if (reporter) {
    reporter.addStep(`Download completed, file saved at ${path}`, true);
  }
};