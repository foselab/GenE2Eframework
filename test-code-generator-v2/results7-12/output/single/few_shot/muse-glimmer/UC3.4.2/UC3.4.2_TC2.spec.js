import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { verifyCensusListVisible } from '../UC3.4/UC3.4_TC1.functions.js';

import { selectDeleteOperation, cancelDeletion } from './UC3.4.2_TC2.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

test("UC3.4.2_TC2 - Annullamento eliminazione scheda censimento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC2", "Annullamento eliminazione scheda censimento");

    const censusPage = new CensusSheetPage(page);
    await censusPage.open();

    await verifyCensusListVisible(page, null);

    await selectDeleteOperation(page, reporter);
    await cancelDeletion(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});