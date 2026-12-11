import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const navigateToInvestments = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID1', 'Naviga nella sezione dedicata agli investimenti', 'La sezione viene visualizzata correttamente', 'Sezione investimenti visibile con pulsante Aggiungi Investimento', true, '', executionTime);
    }
};

export const openInvestmentForm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickAddInvestment();
    await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Campo nome investimento visibile', true, '', executionTime);
    }
};

export const enterBoundaryData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    const boundaryName = 'A'.repeat(255);
    await saveToolPage.fillInvestmentName(boundaryName);
    await expect(saveToolPage.investmentNameInput).toHaveValue(boundaryName, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID3', 'Inserisci dati esattamente al limite dei campi', 'Il sistema accetta o rifiuta i dati con un messaggio appropriato', `Nome al limite inserito: ${boundaryName.length} caratteri`, true, '', executionTime);
    }
};

export const confirmBoundaryInvestment = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickApply();
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    const formStillOpen = await saveToolPage.investmentNameInput.isVisible();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID4', 'Conferma l\'aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di conferma o di errore a seconda della validità dei dati', `Form ancora aperto: ${formStillOpen}`, true, '', executionTime);
    }
};