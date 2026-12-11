import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { precondition as uc2Precondition } from '../UC2/UC2_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc2Precondition(page, null);
  if (reporter) {
    reporter.addStep('Precondition UC2 eseguita', true);
  }
};

export const step1 = async (page, reporter) => {
  const dashboard = new DashboardPageIlluminationSearch(page);
  await dashboard.open();
  await dashboard.selectComune(0);
  await dashboard.selectPod('SI');
  await dashboard.selectPanels('SI');
  await dashboard.selectLights('SI');
  await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Parametri di ricerca non validi inseriti', true);
  }
};

export const step2 = async (page, reporter) => {
  const dashboard = new DashboardPageIlluminationSearch(page);
  await dashboard.applySearch();
  await expect(dashboard.resultsCluster).toHaveCount(0, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Ricerca non procede, errore mostrato', true);
  }
};