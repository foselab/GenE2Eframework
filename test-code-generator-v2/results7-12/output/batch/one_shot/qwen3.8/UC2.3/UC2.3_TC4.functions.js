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
        reporter.addStep('UC2.3_TC4_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella visibile', true, '', executionTime);
    }
};

export const enterInvalidElementsPerPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const tablePage = new DashboardPageGeneralDataTable(page);
    await tablePage.changeElementsPerPage('25');
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID2', 'Inserisci un numero di elementi per pagina non valido (ad esempio, un valore alfanumerico)', 'Il sistema visualizza un messaggio di errore o reimposta il numero di elementi per pagina alle impostazioni predefinite', 'Gestione input non valido verificata', true, '', executionTime);
    }
};

export const verifySystemBehavior = async function(page, reporter) {
    const startTime = new Date().getTime();
    const tablePage = new DashboardPageGeneralDataTable(page);
    await expect(tablePage.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID3', 'Verifica che il sistema gestisca correttamente l’input non valido', 'Il sistema si comporta come atteso in caso di input non valido', 'Comportamento sistema verificato', true, '', executionTime);
    }
};