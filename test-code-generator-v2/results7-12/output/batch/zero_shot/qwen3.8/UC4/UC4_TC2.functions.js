import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const attemptUnauthorizedAccess = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di accedere alla sezione del modulo SAVE senza i permessi necessari', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.gotoPage();

  if (reporter) {
    reporter.addStep('Il sistema blocca l’accesso', true);
  }

  await expect(saveToolPage.step2Tab).not.toBeVisible({ timeout: 10000 });
};

export const verifyAuthorizationError = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica il messaggio di errore visualizzato', true);
  }

  const errorMessage = page.getByText(/autorizzazione|permesso|accesso negato/i).first();
  await expect(errorMessage).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Viene mostrato un messaggio che indica la mancanza di autorizzazione', true);
  }
};