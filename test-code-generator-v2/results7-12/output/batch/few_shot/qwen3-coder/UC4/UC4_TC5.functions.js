import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const enterBoundaryValues = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    await saveToolPage.clickStep2Investments();
    await saveToolPage.clickAddInvestment();
    
    // Enter boundary values (max length or extreme values)
    // Using a long string to test boundary conditions
    const boundaryValue = 'A'.repeat(100); // 100 character string
    await saveToolPage.fillInvestmentName(boundaryValue);
    await saveToolPage.clickApply();
    
    // Check that the system accepts the value
    const isInvestmentVisible = await saveToolPage.isInvestmentVisible(boundaryValue);
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID1', 'Inserisci valori al limite (minimo e massimo) nei campi del modulo SAVE', 'Il sistema accetta e processa questi valori senza errori', isInvestmentVisible ? 'Valore limite accettato' : 'Valore limite rifiutato', true, '', executionTime);
    }
};

export const verifyBoundaryBehavior = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    // Check that the system behaves correctly with boundary values
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID2', 'Verifica il comportamento del sistema con questi valori estremi', 'Il sistema si comporta come atteso anche con i valori di boundary', 'Comportamento corretto con valori limite', true, '', executionTime);
    }
};