# Initial MVP brief

Source: the VINCO project brief `projects/01-obsluga-zwrotow.md` supplied for this repository.

M-RETURNCASE is planned as a standalone app for one demo store. It starts with
existing paid orders and uses FastAPI, PostgreSQL, and a React/Vite frontend.

## Customer and staff workflows

- Customers select orders, items, and quantities. An optional assistant can
  suggest matching items from a description and ask follow-up questions. The
  form works with the assistant disabled.
- Both paths produce the same editable draft. It can contain multiple items,
  orders, and case types. Customers review quantities, refund amounts after
  discounts, and the applicable policy clause before confirming a draft version.
- Customers can resume drafts and view submitted cases, return numbers,
  shipping instructions, package documents, and refund status.
- Staff scan returned packages to open cases, review order and case history,
  and confirm matching items. Defects and discrepancies go to a numbered queue
  for manual handling.

## Refund rules and payment flow

- The backend checks delivery dates, product category, available quantities,
  discounts, shipping, and the amount paid under the policy version at purchase.
  PLN amounts are stored in grosz.
- Reservations lock the order line and enforce a shared order-level limit
  that accounts for open refund instructions and completed refunds.
- Warehouse confirmation and the refund instruction are saved together.
  A separate payment worker submits the refund to Stripe in test mode.
  A verified webhook records the refund ID and updates the case status.
- Demo data includes customer and staff accounts, similar product variants,
  and paid orders. The refund scenario links one order to a successful
  Stripe test payment.

## After the MVP

In-app complaint decisions, payment reconciliation, refund monitoring,
exchanges with a price difference, photo-based item matching, and WooCommerce
integration are candidates for later work.
