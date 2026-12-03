# CLEAR INVEST | Easy challenge package

## Included
- `index.html`: public, responsive English-language demo for one fictional investor (Alex) and 12 months.
- `movimentos.csv`: line-level fictional source ledger with source IDs, date, type, quantity, price, currency, applied FX, fee and BRL impact.
- `conferencia_independente.xlsx`: independent monthly reconciliation workbook with formulas and documented conventions.
- `tests.js`: small automated checks for valid, missing and duplicate source rows, deposit classification and a no-movement arithmetic case.

## Accounting and FX conventions
Closing balance = opening balance + asset effect + FX effect + deposits - withdrawals - fees. Investment result after fees = asset effect + FX effect - fees. Deposits and withdrawals are month-end BRL cash flows and are not investment performance. The USD holding is valued in BRL; the USD figure displayed in the site is an equivalent, not a second portfolio. Asset effect is calculated first at opening FX; FX effect is then calculated on the repriced opening units.

## Source traceability
The site displays seven source references for each month (`ST-001-001` through `ST-012-007`). The CSV contains the corresponding source IDs and calculation inputs. The workbook independently reconciles the monthly opening balance, components and closing balance.

## Run and test
Open `index.html` in a modern browser. Run `node tests.js` for the standalone data-quality checks.

## Challenge scope and outstanding requirement
This package stays at Easy level: one investor and 12 months. It does not add a multi-investor dashboard, PDF generator, Q&A assistant or role permissions. The required usability test with three people outside the team is still outstanding and must be conducted with real participants; no result is claimed here.

All people, institution names, balances, movements, prices, exchange rates and dates are fictional.
