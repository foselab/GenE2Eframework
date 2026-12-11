import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { fillCredentials, clickLoginButton, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifyAuthenticationSuccess(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID0', 'Precondition: Login', 'Utente autenticato con successo', 'Autenticazione completata', true, '', executionTime);
    }
};

export const performCommonOperations = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    await saveToolPage.clickAddInvestment();
    await saveToolPage.fillValidInvestment('Investimento Test Usability');
    await saveToolPage.clickApply();
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    await saveToolPage.clickBack();
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID1', 'Esegui operazioni comuni nel modulo SAVE', 'Le operazioni vengono eseguite senza difficoltà', 'Aggiunta, applicazione e ritorno completati', true, '', executionTime);
    }
};

export const evaluateUsability = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.applyButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.backButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID2', 'Valuta la chiarezza e accessibilità delle funzionalità', 'Tutte le funzioni sono facilmente accessibili e comprensibili', 'Tutti i controlli accessibili e visibili', true, '', executionTime);
    }
};