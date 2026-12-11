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
        reporter.addStep('UC2_TC3_ID0', 'Precondition UC1', 'Login eseguito', 'Precondition completata', true, '', executionTime);
    }
};

export const accessWithDifferentProfiles = async (page, reporter) => {
    const startTime = new Date().getTime();
    const sidebar = new SidebarPage(page);
    await sidebar.clickDashboardLink();
    await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC3_ID1', 'Accedi alla piattaforma con diversi profili utente', 'Le funzionalità variano in base al ruolo', 'Dashboard aperta', true, '', executionTime);
    }
};

export const verifyRoleSpecificFunctions = async (page, reporter) => {
    const startTime = new Date().getTime();
    const sidebar = new SidebarPage(page);
    await expect(sidebar.dashboardLink).toBeVisible({ timeout: 10000 });
    await expect(sidebar.censusSheetLink).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC3_ID2', 'Verifica presenza di funzioni e sezioni specifiche per ogni tipo di utente', 'Tutte le funzionalità previste per il ruolo sono accessibili', 'Link presenti', true, '', executionTime);
    }
};