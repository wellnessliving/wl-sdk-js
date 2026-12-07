/**
 * A list of refund destinations.
 */
function RsPayRefundMethodSid()
{
  // Empty constructor.
}

/**
 * Money should be returned to user's account.
 *
 * @type {number}
 */
RsPayRefundMethodSid.ACCOUNT = 2;

/**
 * Money should be returned as cash.
 *
 * @type {number}
 */
RsPayRefundMethodSid.CASH = 3;

/**
 * Payment source should be used as refund destination.
 *
 * Only applicable to payment sources that are listed in {@link RsPayMethodSid.refund()}.
 *
 * @type {number}
 */
RsPayRefundMethodSid.SELF = 1;

/**
 * Same as {@link RsPayRefundMethodSid.SELF}, but for payment methods that does not support automatic refund.
 *
 * During transaction voiding money should be returned with the same payment method that has been used to pay for.
 *
 * Method {@link RsPayRefundMethodSid.SELF} is available only for automatic methods with api and real money
 * movement. For all other methods like cash, pin pads, checks, this method should be used.
 *
 * @type {number}
 */
RsPayRefundMethodSid.VOID = 4;
