import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openSaveToolSection, verifySaveToolInterfaceElements } from './UC4_TC1.functions.js';

test.describe('UC4_TC1 - Apertura modulo SAVE con successo', () => {
  test('should open SAVE tool section and verify all interface elements are present and visible', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC1", "Apertura modulo SAVE con successo");
    
    // Precondition: Login with valid credentials
    await performLogin({ page, reporter });
    
    // Step 1: Accedi alla sezione relativa al modulo SAVE tramite il menù laterale di sinistra
    await openSaveToolSection({ page, reporter });
    
    // Step 2: Verifica la presenza di tutti gli elementi dell’interfaccia
    await verifySaveToolInterfaceElements({ page, reporter });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});