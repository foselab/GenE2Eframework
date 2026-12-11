import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, openDetailHierarchy, navigateToInvalidNode, verifyNoDataForInvalidNode } from './UC3.4.5_TC5.functions.js';

test("UC3.4.5_TC5 - Boundary test: selezione di un nodo gerarchico non esistente", async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC3.4.5_TC5", "Boundary test: selezione di un nodo gerarchico non esistente");
  await precondition(page, reporter);
  await openDetailHierarchy(page, reporter);
  await navigateToInvalidNode(page, reporter);
  await verifyNoDataForInvalidNode(page, reporter);
  reporter.onTestEnd(test, { status: "passed" });
});