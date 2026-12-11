import { test, expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

export const uploadValidSheet = async (page, reporter) => {
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadSchedaModalButton();
  await censusSheetPageUpload.clickUploadSchedaModalButton();
  await censusSheetPageUpload.waitForUploadModal();
  await censusSheetPageUpload.uploadValidSheet();
  await censusSheetPageUpload.waitForUploadApplyButton();
  await censusSheetPageUpload.clickUploadApplyButton();
  await censusSheetPageUpload.waitForUploadSuccess();
  if (reporter) {
    reporter.addStep('Upload valid sheet', true);
  }
};

export const verifyUploadSuccess = async (page, reporter) => {
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await expect(censusSheetPageUpload.uploadSuccessMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify upload success', true);
  }
};