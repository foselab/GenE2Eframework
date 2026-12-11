import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetSection, selectMultipleActions } from './UC3.4_TC4.functions.js';

test('UC3.4_TC4 - Selezione multipla di azioni sulla stessa scheda censimento', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.4_TC4', 'Selezione multipla di azioni sulla stessa scheda censimento');

    await accessCensusSheetSection(page, reporter);
    await selectMultipleActions(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});