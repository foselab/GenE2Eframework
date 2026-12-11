import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessHomeAsUnregistered, tryAccessDashboardDirectly } from './UC2_TC2.functions.js';

test('UC2_TC2 - Tentativo di accesso alla dashboard senza autorizzazione', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2_TC2', 'Tentativo di accesso alla dashboard senza autorizzazione');

    await accessHomeAsUnregistered(page, reporter);
    await tryAccessDashboardDirectly(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});