import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const navigateToInvestments = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID1', 'Naviga nella sezione dedicata agli investimenti', 'La sezione viene visualizzata correttamente', 'Tab Step 2 - Investimenti visibile', true, '', executionTime);
    }
};

export const openInvestmentForm = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);
    await saveToolPage.clickAddInvestment();
    await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Campo nome investimento visibile', true, '', executionTime);
    }
};

export const fillBoundaryData = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);
    const boundaryValue = 'A'.repeat(255);
    await saveToolPage.fillInvestmentName(boundaryValue);
    await expect(saveToolPage.investmentNameInput).toHaveValue(boundaryValue, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID3', 'Inserisci dati esattamente al limite dei campi', 'Il sistema accetta o rifiuta i dati con un messaggio appropriato', `Valore al limite inserito: ${boundaryValue.length} caratteri`, true, '', executionTime);
    }
};

export const confirmBoundaryInvestment = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);
    await saveToolPage.clickApply();
    const boundaryValue = 'A'.repeat(255);
    const visible = await saveToolPage.isInvestmentVisible(boundaryValue);
    if (visible) {
        const executionTime = (new Date().getTime() - startTime) / 1000;
        if (reporter) {
            reporter.addStep('UC4.2_TC5_ID4', 'Conferma l\'aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di conferma o di errore', 'Investimento al limite accettato e visibile', true, '', executionTime);
        }
    } else {
        await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
        const executionTime = (new Date().getTime() - startTime) / 1000;
        if (reporter) {
            reporter.addStep('UC4.2_TC5_ID4', 'Conferma l\'aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di conferma o di errore', 'Investimento al limite rifiutato, form ancora visibile', true, '', executionTime);
        }
    }
};