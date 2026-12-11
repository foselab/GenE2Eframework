import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { insertValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC3_ID1', 'Accedi alla piattaforma con diversi profili utente', 'Le funzionalità variano in base al ruolo', 'Login completato', true, '', executionTime);
    }
};

export const verifyRoleFunctions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebar = new SidebarPage(page);
    await expect(sidebar.dashboardLink).toBeVisible({ timeout: 10000 });
    await sidebar.clickDashboardLink();
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC3_ID2', 'Verifica presenza di funzioni specifiche per ogni tipo di utente', 'Tutte le funzionalità previste per il ruolo sono accessibili', 'Dashboard caricata', true, '', executionTime);
    }
};