import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginUser, openUserMenu, performLogout } from './UC6_TC1.functions.js';

test('UC6_TC1 - Logout utente con successo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC6_TC1', 'Logout utente con successo');

    await loginUser(page, reporter);
    await openUserMenu(page, reporter);
    await performLogout(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});