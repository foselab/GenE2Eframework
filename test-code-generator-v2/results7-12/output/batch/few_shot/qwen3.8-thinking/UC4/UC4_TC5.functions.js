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
        reporter.addStep('UC4_TC5_ID0', 'Precondition: Login', 'Utente autenticato con successo', 'Autenticazione completata', true, '', executionTime);
    }
};

export const insertBoundaryValues = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    await saveToolPage.clickAddInvestment();
    await saveToolPage.fillValidInvestment('A');
    await saveToolPage.clickApply();
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

    await saveToolPage.clickAddInvestment();
    await saveToolPage.fillValidInvestment('Investimento con nome molto lungo per testare il limite massimo di caratteri nel campo nome investimento del modulo SAVE');
    await saveToolPage.clickApply();
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID1', 'Inserisci valori al limite nei campi del modulo SAVE', 'Il sistema accetta e processa i valori senza errori', 'Valori minimo e massimo processati', true, '', executionTime);
    }
};

export const verifyBoundaryBehavior = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.applyButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.backButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID2', 'Verifica il comportamento con valori estremi', 'Il sistema si comporta come atteso con i valori di boundary', 'Interfaccia stabile dopo input boundary', true, '', executionTime);
    }
};