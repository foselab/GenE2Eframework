import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const clickUploadButton = async (page, reporter) => {
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadSchedaModalButton();
  await censusSheetPageUpload.clickUploadSchedaModalButton();
  if (reporter) {
    reporter.addStep('Click upload button', true);
  }
};

export const uploadValidSheet = async (page, reporter) => {
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadModal();
  await censusSheetPageUpload.uploadValidSheet();
  if (reporter) {
    reporter.addStep('Upload valid sheet', true);
  }
};

export const proceedToUpload = async (page, reporter) => {
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadApplyButton();
  await censusSheetPageUpload.clickUploadApplyButton();
  await censusSheetPageUpload.waitForUploadSuccess();
  if (reporter) {
    reporter.addStep('Proceed to upload', true);
  }
};