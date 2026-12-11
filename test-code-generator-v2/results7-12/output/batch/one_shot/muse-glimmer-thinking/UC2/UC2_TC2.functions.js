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
        reporter.addStep('UC2_TC2_ID0', 'Precondition UC1', 'Login eseguito', 'Precondition completata', true, '', executionTime);
    }
};

export const accessAsNonRegisteredUser = async (page, reporter) => {
    const startTime = new Date().getTime();
    await page.goto(process.env.E2E_HOME_URL);
    await expect(page).toHaveURL(process.env.E2E_HOME_URL);
    const sidebar = new SidebarPage(page);
    await expect(sidebar.dashboardLink).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC2_ID1', 'Accedi alla piattaforma come utente non registrato', 'La home page è visibile ma senza accesso alle funzioni riservate', 'Home caricata', true, '', executionTime);
    }
};

export const attemptDirectDashboardAccess = async (page, reporter) => {
    const startTime = new Date().getTime();
    await page.goto(process.env.E2E_DASHBOARD_URL);
    await expect(page).toHaveURL(/login/);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC2_ID2', 'Tenta di accedere direttamente alla dashboard tramite URL', 'Viene richiesta la registrazione o il login per procedere', 'Redirect a login rilevato', true, '', executionTime);
    }
};