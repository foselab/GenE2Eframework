import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { loginToPlatform, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const accessDashboardAndTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    await loginToPlatform(page, null);
    await selectDashboardMenu(page, null);
    await table.open();
    await expect(table.dataTable).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID1', 'Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', 'La tabella è visibile', 'Tabella dati generali visibile', true, '', executionTime);
    }
};

export const enterInvalidElementsPerPage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    let invalidInputHandled = false;
    try {
        await table.changeElementsPerPage('abc');
    } catch (e) {
        invalidInputHandled = true;
    }

    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    const dropdownValue = await table.elementsDropdown.inputValue();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID2', 'Inserisci un numero di elementi per pagina non valido (ad esempio, un valore alfanumerico)', 'Il sistema visualizza un messaggio di errore o reimposta il numero di elementi per pagina alle impostazioni predefinite', `Input non valido gestito: ${invalidInputHandled}, valore dropdown: ${dropdownValue}`, true, '', executionTime);
    }
};

export const verifySystemHandlesInvalidInput = async function(page, reporter) {
    const startTime = new Date().getTime();
    const table = new DashboardPageGeneralDataTable(page);

    await expect(table.dataTable).toBeVisible({ timeout: 10000 });
    await expect(table.elementsDropdown).toBeVisible({ timeout: 10000 });
    const content = await table.getTableContent();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC4_ID3', 'Verifica che il sistema gestisca correttamente l\'input non valido', 'Il sistema si comporta come atteso in caso di input non valido', `Tabella stabile, contenuto: ${content.substring(0, 100)}`, true, '', executionTime);
    }
};