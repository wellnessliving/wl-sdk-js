/**
 * Types of accounting.
 */
function Wl_Report_Filter_Purchase_AccrualCashSid()
{
  // Empty constructor.
}

/**
 * Purchases that are made with account balance or gift cards.
 *
 * @type {number}
 */
Wl_Report_Filter_Purchase_AccrualCashSid.ACCRUAL = 1;

/**
 * Purchases that are made with account balance, gift cards, cash and other real money payment methods.
 *
 * @type {number}
 */
Wl_Report_Filter_Purchase_AccrualCashSid.ACCRUAL_AND_CASH = 3;

/**
 * Purchase that are made with cash and other real money payment methods.
 *
 * @type {number}
 */
Wl_Report_Filter_Purchase_AccrualCashSid.CASH = 2;
