# Expected failures

## UC2.1_TC1 — Download PDF con successo

- **Portal behaviour:** the dashboard exposes the `Download PDF` button, but a manual click produces no `download` event within 15 seconds and the URL stays on `/pell-ip/dashboard`. The test therefore times out on `page.waitForEvent('download')`.
- **Evidence:** live probe run on 2026-12-09 against the current portal: button visible; click executed; no download event; no confirmation modal or success message appeared.
- **Expected baseline result:** this test fails. Do not skip it and do not weaken the download assertion to make the suite green.
- **Step coverage:** the baseline verifies step 1 (download started) and step 2 (file downloaded, no failure). Step 3 (completion message) has no element in the page object models and the prompt forbids asserting success toasts, so the baseline does not claim it.

## Transient portal errors

`UC3.4.2_TC1` (delete with confirmation) can fail with the portal dialog `Errore nella rimozione dei dati`; an immediate rerun deletes the same record successfully. The test and the page object model are correct, the backend refuses the first attempt. Do not weaken the confirmation assertion.

## Baseline run

2026-12-10, chromium, `--workers=1`, 22 tests: **21 passed, 1 failed (`UC2.1_TC1`)** in 5m16s. Evidence: `testing-enviroment/e2e-runs/baseline-perfect-final.json`.
