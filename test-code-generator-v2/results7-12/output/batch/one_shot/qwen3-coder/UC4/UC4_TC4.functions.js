import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const performCommonOperations = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    await saveToolPage.clickStep2Investments();
    
    // Perform a series of common operations
    await saveToolPage.clickAddInvestment();
    await saveToolPage.fillValidInvestment('Test Investment');
    await saveToolPage.clickApply();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID1', 'Esegui una serie di operazioni comuni all’interno del modulo SAVE', 'Le operazioni vengono eseguite senza difficoltà', 'Operazioni comuni completate correttamente', true, '', executionTime);
    }
};

export const evaluateUsability = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    // Check that the investment was added and is visible
    await expect(saveToolPage.page.getByText('Test Investment')).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID2', 'Valuta la chiarezza e l’accessibilità delle funzionalità', 'Tutte le funzioni sono facilmente accessibili e comprensibili', 'Usabilità valutata correttamente', true, '', executionTime);
    }
};