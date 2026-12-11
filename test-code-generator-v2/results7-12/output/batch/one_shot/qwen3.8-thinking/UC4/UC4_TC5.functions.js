import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { fillCredentials, clickLoginButton, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const login = async function (page, reporter) {
    const startTime = new Date().getTime();
    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccess(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID0', 'Accedi al sistema', 'Autenticazione completata', 'Login eseguito con successo', true, '', executionTime);
    }
};

export const enterBoundaryValues = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);
    await saveToolPage.open();
    await saveToolPage.clickStep2Investments();

    await saveToolPage.clickAddInvestment();
    await saveToolPage.fillValidInvestment('A');
    await saveToolPage.clickApply();
    await expect(saveToolPage.investmentNameInput).not.toBeVisible({ timeout: 10000 });

    await saveToolPage.clickAddInvestment();
    await saveToolPage.fillValidInvestment('A'.repeat(255));
    await saveToolPage.clickApply();
    await expect(saveToolPage.investmentNameInput).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID1', 'Inserisci valori al limite nei campi del modulo SAVE', 'Il sistema accetta e processa i valori senza errori', 'Valori min (1 char) e max (255 chars) accettati', true, '', executionTime);
    }
};

export const verifyBoundaryBehavior = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID2', 'Verifica il comportamento con valori estremi', 'Il sistema si comporta come atteso', 'Interfaccia stabile dopo inserimento valori boundary', true, '', executionTime);
    }
};