import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenDashboardOnMobileDevice = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginWithValidCredentials(page, null);
    const sidebarPage = new SidebarPage(page);
    await sidebarPage.clickDashboardLink();
    await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID1', 'Accedi alla piattaforma come utente registrato e apri la dashboard su dispositivo mobile', 'La dashboard si apre correttamente su dispositivo mobile', 'Dashboard aperta su dispositivo mobile', true, '', executionTime);
    }
};