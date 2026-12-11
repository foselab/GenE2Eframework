import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const clickAddInvestment = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);

    await savePage.clickAddInvestment();
    await savePage.waitForInvestmentForm();
    await expect(savePage.investmentNameInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Form di investimento aperto', true, '', executionTime);
    }
};

export const fillInvestmentForm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    const investmentName = 'Investimento Test';

    await savePage.fillValidInvestment(investmentName);
    await expect(savePage.investmentNameInput).toHaveValue(investmentName, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID3', 'Compila il form con tutti i parametri richiesti in modo corretto', 'Il form viene compilato senza errori', 'Form compilato correttamente', true, '', executionTime);
    }
};

export const confirmInvestment = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    const investmentName = 'Investimento Test';

    await savePage.clickApply();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(savePage.addInvestmentButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID4', 'Conferma l\'aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di conferma', 'Investimento confermato', true, '', executionTime);
    }
};