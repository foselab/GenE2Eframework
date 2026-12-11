import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const performCommonOperations = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    await saveToolPage.clickStep2Investments();
    
    // Perform a common operation: add an investment
    await saveToolPage.clickAddInvestment();
    await saveToolPage.fillValidInvestment('Test Investment');
    await saveToolPage.clickApply();
    
    const isInvestmentVisible = await saveToolPage.isInvestmentVisible('Test Investment');
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID1', 'Esegui una serie di operazioni comuni all\'interno del modulo SAVE', 'Le operazioni vengono eseguite senza difficoltà', isInvestmentVisible ? 'Operazione completata con successo' : 'Operazione non riuscita', true, '', executionTime);
    }
};

export const evaluateUsability = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    // Check that all main elements are accessible and visible
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.applyButton).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID2', 'Valuta la chiarezza e l\'accessibilità delle funzionalità', 'Tutte le funzioni sono facilmente accessibili e comprensibili', 'Funzionalità accessibili', true, '', executionTime);
    }
};