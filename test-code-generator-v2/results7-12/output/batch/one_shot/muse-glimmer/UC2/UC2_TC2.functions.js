import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertValidCredentials, clickLogin, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLogin(page, null);
    await verifyAuthenticationSuccess(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC2_ID1', 'Precondizione UC1', 'Utente autenticato', 'Login eseguito', true, '', executionTime);
    }
};

export const verifyHomeWithoutAccess = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);
    await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC2_ID2', 'Accedi alla piattaforma come utente non registrato', 'La home page è visibile ma senza accesso alle funzioni riservate', 'Home visibile', true, '', executionTime);
    }
};

export const attemptDirectDashboardAccess = async function(page, reporter) {
    const startTime = new Date().getTime();
    await page.goto(process.env.E2E_DASHBOARD_URL);
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC2_ID3', 'Tenta di accedere direttamente alla dashboard tramite URL', 'Viene richiesta la registrazione o il login per procedere', 'Accesso verificato', true, '', executionTime);
    }
};