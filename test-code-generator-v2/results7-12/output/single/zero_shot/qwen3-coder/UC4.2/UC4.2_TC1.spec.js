import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { 
  navigateToInvestmentsSection,
  clickAddInvestmentButton,
  fillInvestmentForm,
  confirmAddInvestment
} from './UC4.2_TC1.functions.js';

test.describe('UC4.2_TC1 - Aggiunta nuovo investimento con dati validi', () => {
  test('should add a new investment with valid data and display confirmation message', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC1", "Aggiunta nuovo investimento con dati validi");
    
    // Precondition: Login with valid credentials
    await performLogin({ page, reporter });
    
    // Step 1: Naviga nella sezione dedicata agli investimenti
    await navigateToInvestmentsSection({ page, reporter });
    
    // Step 2: Clicca sul tasto per aggiungere un nuovo investimento
    await clickAddInvestmentButton({ page, reporter });
    
    // Step 3: Compila il form con tutti i parametri richiesti in modo corretto
    await fillInvestmentForm({ page, reporter });
    
    // Step 4: Conferma l'aggiunta del nuovo investimento
    await confirmAddInvestment({ page, reporter });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});