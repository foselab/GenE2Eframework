import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { enterCredentials, submitLogin, verifyAuthentication } from '../UC1/UC1_TC1.functions.js';

export const accessPlatform = async function(page, reporter) {
    const startTime = new Date().getTime();

    await enterCredentials(page, null);
    await submitLogin(page, null);
    await verifyAuthentication(page, null);

    const sidebarPage = new SidebarPage(page);
    await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC1_ID1', 'Accedi alla piattaforma come utente registrato', 'La home page della piattaforma è visibile', 'Home page visibile', true, '', executionTime);
    }
};

export const openDashboard = async function(page, reporter) {
    const startTime = new Date().getTime();

    const sidebarPage = new SidebarPage(page);
    await sidebarPage.clickDashboardLink();
    await expect(page).toHaveURL(/pell-ip\/dashboard/, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC1_ID2', 'Seleziona la voce di menù relativa alla dashboard', 'La sezione della dashboard si apre correttamente', 'Dashboard aperta', true, '', executionTime);
    }
};