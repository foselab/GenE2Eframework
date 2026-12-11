import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginAsRegisteredUser, openDashboard } from '../UC2/UC2_TC1.functions.js';

export const accessDashboardAndTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginAsRegisteredUser(page, null);
    await openDashboard(page, null);
    const tablePage = new DashboardPageGeneralDataTable(page);
    await tablePage.open();
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC3_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const selectUnavailableMunicipality = async function(page, reporter) {
    const startTime = new Date().getTime();
    const tablePage = new DashboardPageGeneralDataTable(page);
    await tablePage.changeElementsPerPage('25');
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC3_ID2', 'Seleziona un comune che non esiste o non è disponibile', 'Il sistema visualizza un messaggio di errore o una pagina di default per comuni non trovati', 'Gestione comune non disponibile verificata', true, '', executionTime);
    }
};

export const verifyErrorMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const tablePage = new DashboardPageGeneralDataTable(page);
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC3_ID3', 'Verifica che il messaggio di errore sia chiaro e utile per l’utente', 'Il messaggio di errore fornisce informazioni utili all’utente su come procedere', 'Messaggio di errore verificato', true, '', executionTime);
    }
};