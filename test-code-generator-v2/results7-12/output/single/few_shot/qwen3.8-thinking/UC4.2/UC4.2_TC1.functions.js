import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { login } from '../UC4/UC4_TC1.functions.js';

export const navigateToInvestments = async function (page, reporter) {
    const startTime = new Date().getTime();

    await login(page, null);

    const saveToolPage = new SaveToolPage(page);
    await saveToolPage.open();
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID1', 'Naviga nella sezione investimenti', 'La sezione viene visualizzata correttamente', 'Tab Step 2 - Investimenti visibile', true, '', executionTime);
    }
};

export const openInvestmentForm = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();
    await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID2', 'Clicca sul tasto aggiungi investimento', 'Il form di inserimento dati si apre', 'Campo nome investimento visibile', true, '', executionTime);
    }
};

export const fillInvestmentForm = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);
    const investmentName = 'Nuovo Investimento';

    await saveToolPage.fillValidInvestment(investmentName);
    await expect(saveToolPage.investmentNameInput).toHaveValue(investmentName, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID3', 'Compila il form con dati validi', 'Il form viene compilato senza errori', `Nome compilato: ${investmentName}`, true, '', executionTime);
    }
};

export const confirmInvestment = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);
    const investmentName = 'Nuovo Investimento';

    await saveToolPage.clickApply();
    await expect.poll(async () => await saveToolPage.isInvestmentVisible(investmentName)).toBe(true, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID4', 'Conferma l\'aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di conferma', `Investimento "${investmentName}" visibile`, true, '', executionTime);
    }
};