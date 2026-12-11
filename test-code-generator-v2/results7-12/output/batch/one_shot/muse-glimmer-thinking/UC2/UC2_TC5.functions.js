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
        reporter.addStep('UC2_TC5_ID0', 'Precondition UC1', 'Login eseguito', 'Precondition completata', true, '', executionTime);
    }
};

export const accessViaMobileDevice = async (page, reporter) => {
    const startTime = new Date().getTime();
    const sidebar = new SidebarPage(page);
    await sidebar.clickDashboardLink();
    await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID1', 'Accedi alla piattaforma tramite smartphone o tablet', 'La dashboard si adatta allo schermo del dispositivo mobile', 'Dashboard aperta', true, '', executionTime);
    }
};

export const verifyMobileNavigation = async (page, reporter) => {
    const startTime = new Date().getTime();
    const sidebar = new SidebarPage(page);
    await expect(sidebar.dashboardLink).toBeVisible({ timeout: 10000 });
    await expect(sidebar.censusSheetLink).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC5_ID2', 'Verifica la navigazione e l’accesso alle funzionalità principali', 'Tutte le funzioni sono accessibili su dispositivi mobili', 'Link principali visibili', true, '', executionTime);
    }
};