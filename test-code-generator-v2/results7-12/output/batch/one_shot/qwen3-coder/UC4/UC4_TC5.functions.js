import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const enterBoundaryValues = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    await saveToolPage.clickStep2Investments();
    await saveToolPage.clickAddInvestment();
    
    // Enter boundary values (min and max)
    // Using a very long string to test maximum length
    const maxLengthString = 'a'.repeat(255); // Assuming 255 is the max length
    await saveToolPage.fillInvestmentName(maxLengthString);
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID1', 'Inserisci valori al limite (minimo e massimo) nei campi del modulo SAVE', 'Il sistema accetta e processa questi valori senza errori', 'Valori limite inseriti correttamente', true, '', executionTime);
    }
};

export const verifyBoundaryBehavior = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickApply();
    
    // Check that the system handled the boundary value correctly
    // We expect the investment to be saved successfully
    await expect(saveToolPage.page.getByText('a'.repeat(255))).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID2', 'Verifica il comportamento del sistema con questi valori estremi', 'Il sistema si comporta come atteso anche con i valori di boundary', 'Comportamento limite verificato correttamente', true, '', executionTime);
    }
};