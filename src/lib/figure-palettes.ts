// Only the reviewed artwork gets the Journal palette. Unlisted images, including
// AI in Syllabi and outside sources, retain their original colors.
// Each sRGB matrix maps a source palette to paper, ink and accents. The last
// row preserves alpha. Use the same transform for the note and its zoom view.
export const figurePalettes = [
  {
    name: 'multicolor',
    matrix: `0.8022357 0.1200750 -0.0085852 0 0.0666667
             0.0994309 0.5973776 0.0953484 0 0.1803922
             0.0978423 -0.0355988 0.7063840 0 0.1764706
             0 0 0 1 0`,
    files: [
      '/images/ai-industry/gpu-layout-en.png',
      '/images/ai-industry/gpu-layout-zh.png',
      '/images/fine-tuning/fine-tuning-overview-process.png',
      '/images/fine-tuning/lora-rank-matrix-example.png',
      '/images/fine-tuning/lora-training-loop.png',
      '/images/money-and-banking/bk-liquidity-deposit-outflow.png',
      '/images/money-and-banking/fc-stages-of-a-financial-crisis-emerging-markets.png',
      '/images/money-and-banking/fc-stages-of-a-financial-crisis.png',
      '/images/money-and-banking/fed-structure.png',
      '/images/money-and-banking/flows-of-funds.png',
    ],
  },
  {
    name: 'training',
    matrix: `0.7851686 0.0920745 0.0364824 0 0.0666667
             0.0135608 0.7676431 0.0109529 0 0.1803922
             0.0074431 0.0151725 0.7460118 0 0.1764706
             0 0 0 1 0`,
    files: [
      '/images/fine-tuning/tinyllama-training-results.png',
    ],
  },
  {
    name: 'algebra',
    matrix: `1.0053537 -0.0349215 0.0527321 0 -0.0130282
             -0.2675115 0.7008265 0.4680405 0 0.1225361
             -0.3687138 0.4916755 0.7588126 0 0.1230710
             0 0 0 1 0`,
    files: [
      '/images/linear-algebra/la-angle-and-inner-product.png',
      '/images/linear-algebra/la-change-of-basis.png',
      '/images/linear-algebra/la-complex-eigenvalue-spiral.png',
      '/images/linear-algebra/la-complex-plane.png',
      '/images/linear-algebra/la-coordinates-two-bases.png',
      '/images/linear-algebra/la-determinant-scaling.png',
      '/images/linear-algebra/la-determinant-shear.png',
      '/images/linear-algebra/la-determinant-squash.png',
      '/images/linear-algebra/la-determinant-swap.png',
      '/images/linear-algebra/la-diagonalizable-flowchart.png',
      '/images/linear-algebra/la-dimension-of-c.png',
      '/images/linear-algebra/la-gram-schmidt-in-r2.png',
      '/images/linear-algebra/la-gram-schmidt-third-vector.png',
      '/images/linear-algebra/la-orthogonal-vectors.png',
      '/images/linear-algebra/la-projection-onto-a-line.png',
      '/images/linear-algebra/la-projection-onto-a-subspace.png',
    ],
  },
  {
    name: 'aggregate',
    matrix: `0.2486919 1.3748933 -0.6117231 0 -0.0115072
             -0.6925462 1.3459591 0.2449001 0 0.1243343
             -0.9520175 1.5007242 0.3261063 0 0.1247436
             0 0 0 1 0`,
    files: [
      '/images/money-and-banking/ad-as-2007-2009-crisis-en.png',
      '/images/money-and-banking/ad-as-cost-push-inflation-en.png',
      '/images/money-and-banking/ad-as-demand-pull-inflation-en.png',
      '/images/money-and-banking/ad-as-demand-shock-policy-stabilizes-en.png',
      '/images/money-and-banking/ad-as-long-run-equilibrium-en.png',
      '/images/money-and-banking/ad-as-negative-demand-shock-en.png',
      '/images/money-and-banking/ad-as-permanent-negative-supply-shock-en.png',
      '/images/money-and-banking/ad-as-permanent-positive-supply-shock-en.png',
      '/images/money-and-banking/ad-as-permanent-supply-shock-policy-stabilizes-inflation-en.png',
      '/images/money-and-banking/ad-as-positive-demand-shock-en.png',
      '/images/money-and-banking/ad-as-short-run-equilibrium-en.png',
      '/images/money-and-banking/ad-as-temporary-negative-supply-shock-en.png',
      '/images/money-and-banking/ad-as-temporary-positive-supply-shock-en.png',
      '/images/money-and-banking/ad-as-temporary-supply-shock-no-policy-en.png',
      '/images/money-and-banking/ad-as-temporary-supply-shock-policy-stabilizes-inflation-en.png',
      '/images/money-and-banking/ad-as-temporary-supply-shock-policy-stabilizes-output-en.png',
      '/images/money-and-banking/ad-the-ad-curve-en.png',
      '/images/money-and-banking/as-shift-in-the-lras-curve-en.png',
      '/images/money-and-banking/as-shift-in-the-sras-curve-en.png',
      '/images/money-and-banking/as-the-lras-curve-en.png',
      '/images/money-and-banking/as-the-sras-curve-en.png',
    ],
  },
  {
    name: 'three-curves',
    matrix: `0.7296032 0.2248049 -0.0406827 0 0.0666667
             -0.0112563 0.8814388 -0.0780257 0 0.1803922
             -0.0480205 0.4061267 0.4105212 0 0.1764706
             0 0 0 1 0`,
    files: [
      '/images/money-and-banking/ad-deriving-the-ad-curve.png',
      '/images/money-and-banking/fx-fixed-exchange-rate.png',
    ],
  },
  {
    name: 'banking',
    matrix: `0.8562816 0.2087431 -0.1512992 0 0.0666667
             0.3713529 0.0582033 0.3626007 0 0.1803922
             0.3841061 -0.1963747 0.5808960 0 0.1764706
             0 0 0 1 0`,
    files: [
      '/images/money-and-banking/bk-bank-balance-sheet.png',
      '/images/money-and-banking/bk-bank-regulators.png',
      '/images/money-and-banking/bk-liquidity-1-borrow-from-banks.png',
      '/images/money-and-banking/bk-liquidity-2-sell-securities.png',
      '/images/money-and-banking/bk-liquidity-3-borrow-from-the-fed.png',
      '/images/money-and-banking/bk-liquidity-4-reduce-loans.png',
      '/images/money-and-banking/bk-t-account-cash-deposit.png',
      '/images/money-and-banking/bk-t-account-check-deposit.png',
      '/images/money-and-banking/bk-t-account-liability-management.png',
      '/images/money-and-banking/bk-t-account-reserves-to-loans.png',
      '/images/money-and-banking/fed-directors.png',
      '/images/money-and-banking/fed-fomc.png',
    ],
  },
  {
    name: 'markets',
    matrix: `0.6059254 0.5202371 -0.2124371 0 0.0666667
             -0.0664943 1.1347260 -0.2760748 0 0.1803922
             -0.1714717 1.2763150 -0.3362159 0 0.1764706
             0 0 0 1 0`,
    files: [
      '/images/money-and-banking/bond-demand-shift.png',
      '/images/money-and-banking/bond-market-equilibrium.png',
      '/images/money-and-banking/bond-prices-vs-yields-market.png',
      '/images/money-and-banking/bond-supply-shift.png',
      '/images/money-and-banking/business-cycle-expansion.png',
      '/images/money-and-banking/default-risk-and-risk-premium.png',
      '/images/money-and-banking/fed-discount-lending-graph.png',
      '/images/money-and-banking/fed-interest-on-reserves-graph.png',
      '/images/money-and-banking/fed-market-for-reserves-today.png',
      '/images/money-and-banking/fed-market-for-reserves.png',
      '/images/money-and-banking/fed-open-market-operations-graph.png',
      '/images/money-and-banking/fed-reserve-requirements-graph.png',
      '/images/money-and-banking/fed-taylor-rule-vs-federal-funds-rate.png',
      '/images/money-and-banking/fisher-effect.png',
      '/images/money-and-banking/fx-equilibrium-in-the-foreign-exchange-market.png',
      '/images/money-and-banking/is-the-is-curve.png',
      '/images/money-and-banking/m1-and-m2-growth.png',
      '/images/money-and-banking/maturity-and-interest-rate-risk.png',
      '/images/money-and-banking/money-demand-shift.png',
      '/images/money-and-banking/money-market-equilibrium.png',
      '/images/money-and-banking/money-supply-shift.png',
      '/images/money-and-banking/mp-the-mp-curve.png',
      '/images/money-and-banking/price-vs-yield.png',
    ],
  },
  {
    name: 'payments',
    matrix: `0.2612093 1.0221033 -0.3695871 0 0.0666667
             0.7324543 -0.0284492 0.0881518 0 0.1803922
             0.8275010 -0.1780717 0.1191981 0 0.1764706
             0 0 0 1 0`,
    files: [
      '/images/money-and-banking/bop-us-balance-of-payments-2025.png',
    ],
  },
  {
    name: 'treasuries',
    matrix: `0.6059254 0.9679379 -0.6601379 0 0.0666667
             -0.0664943 1.7817340 -0.9230828 0 0.1803922
             -0.1714717 2.0057570 -1.0656579 0 0.1764706
             0 0 0 1 0`,
    files: [
      '/images/money-and-banking/yield-curve.png',
    ],
  },
];
