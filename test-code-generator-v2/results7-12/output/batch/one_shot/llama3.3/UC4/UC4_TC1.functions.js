import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openSaveModule = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginWithValidCredentials(page, null);
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID1', 'Accedi alla sezione relativa al modulo SAVE', 'La sezione del modulo SAVE viene visualizzata', 'Sezione del modulo SAVE visualizzata', true, '', executionTime);
    }
};

export const verifySaveModuleInterface = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.applyButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.backButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID2', 'Verifica la presenza di tutti gli elementi dell’interfaccia', 'Tutti gli elementi sono presenti e visibili', 'Tutti gli elementi dell’interfaccia sono visibili', true, '', executionTime);
    }
};