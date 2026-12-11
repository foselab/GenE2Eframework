import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const accessHomeAsUnregistered = async function (page, reporter) {
    const startTime = new Date().getTime();

    await page.goto(process.env.E2E_HOME_URL, { timeout: 20000 });
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(process.env.E2E_HOME_URL, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC2_ID1', 'Accedi alla piattaforma come utente non registrato', 'La home page della piattaforma è visibile ma senza accesso alle funzioni riservate', 'Home page caricata senza autenticazione', true, '', executionTime);
    }
};

export const tryAccessDashboardDirectly = async function (page, reporter) {
    const startTime = new Date().getTime();

    await page.goto(process.env.E2E_DASHBOARD_URL, { timeout: 20000 });
    await page.waitForLoadState('networkidle');
    await expect(page).not.toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC2_ID2', 'Tenta di accedere direttamente alla dashboard tramite URL', 'Viene richiesta la registrazione o il login per procedere', 'Accesso negato, reindirizzato dalla dashboard', true, '', executionTime);
    }
};