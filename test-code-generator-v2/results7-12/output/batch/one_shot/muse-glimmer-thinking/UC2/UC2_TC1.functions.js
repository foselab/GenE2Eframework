import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { insertValidCredentials, clickLogin, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const performPrecondition = async (page, reporter) => {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLogin(page, null);
    await verifySuccessMessage(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC1_ID0', 'Precondition UC1', 'Login eseguito', 'Precondition completata', true, '', executionTime);
    }
};

export const verifyHomePageVisible = async (page, reporter) => {
    const startTime = new Date().getTime();
    const sidebar = new SidebarPage(page);
    await expect(sidebar.dashboardLink).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC1_ID1', 'Accedi alla piattaforma come utente registrato', 'La home page della piattaforma è visibile', 'Sidebar visibile', true, '', executionTime);
    }
};

export const selectDashboardMenu = async (page, reporter) => {
    const startTime = new Date().getTime();
    const sidebar = new SidebarPage(page);
    await sidebar.clickDashboardLink();
    await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC1_ID2', 'Seleziona la voce di menù relativa alla dashboard', 'La sezione della dashboard si apre correttamente', 'URL dashboard raggiunto', true, '', executionTime);
    }
};