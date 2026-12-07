/**
 * Transactions types that payment gateways can perform.
 *
 * Last used ID: 13
 */
function RsPayTransactionProcessSid()
{
  // Empty constructor.
}

/**
 * Money authorization.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.AUTHORIZE = 6;

/**
 * Payer authentication - checking of authentication enrollment.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.AUTH_ENROLLMENT = 11;

/**
 * Payer authentication - setup of authentication process.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.AUTH_SETUP = 10;

/**
 * Payer authentication - validate of authentication results.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.AUTH_VALIDATE = 12;

/**
 * This transaction process is used whenever we need add any transaction information, but this should not affect transaction state/status.
 *  For example for Nuvei Card Swiper: payment is done successfully, but we receive Nuvei transaction id later via webhook. We should attach
 *  this information to transaction, but its status should not change.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.INFO = 13;

/**
 * Purchase using full Credit Card data.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.PURCHASE = 2;

/**
 * Purchase using magnet stripe data.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.PURCHASE_POS = 5;

/**
 * Purchase repeating using reference to previous transaction or card.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.PURCHASE_REPEAT = 4;

/**
 * Money refund.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.REFUND = 3;

/**
 * Transaction became settled.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.SETTLE = 7;

/**
 * Credit card or bank account data is stored to merchant vault.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.STORE = 8;

/**
 * Card data (including address) verification.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.VERIFY = 1;

/**
 * VOID operation was applied.
 *
 * @type {number}
 */
RsPayTransactionProcessSid.VOID = 9;
