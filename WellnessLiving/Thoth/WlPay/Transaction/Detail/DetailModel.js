/**
 * Returns the details of a payment transaction.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Thoth_WlPay_Transaction_Detail_DetailModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_pay_transaction";

  /**
   * @typedef {{}} Thoth_WlPay_Transaction_Detail_DetailModel_a_dispute
   * @property {?string} dtu_due Date and time in UTC by which the evidence must be submitted. `null` if the dispute has no deadline.
   * @property {boolean} is_inquiry `true` if the dispute is an inquiry, which moves no money, `false` if it is a chargeback.
   * @property {string} m_amount The disputed amount.
   * @property {string} m_fee The fee of the dispute.
   * @property {string} text_dispute Identifier of the dispute at `stripe.com`. Example: `du_1MtJUT2eZvKYlo2CNaw2HvEv`.
   * @property {string} text_reason Reason of the dispute as `stripe.com` gives it. Example: `fraudulent`.
   * @property {string} text_status Status of the dispute as `stripe.com` gives it. Example: `needs_response`.
   * @property {string} text_submission Who submits the evidence, as `stripe.com` gives it. Example: `smart_disputes`. Empty if `stripe.com` has not reported it.
   */

  /**
   * The disputes of the transaction at `stripe.com` (chargebacks and inquiries), the oldest first. Empty if the
   * transaction has no dispute, or its payment processor is not `stripe.com`.
   *
   * Each element has the following structure:
   *
   * @get result
   * @type {Thoth_WlPay_Transaction_Detail_DetailModel_a_dispute[]}
   */
  this.a_dispute = undefined;

  /**
   * @typedef {{}} Thoth_WlPay_Transaction_Detail_DetailModel_a_linked
   * @property {string} dtl_date Date and time of the transaction in the time zone of the business.
   * @property {string} dtu_date Date and time of the transaction in UTC.
   * @property {number} id_pay_transaction_status Status of the transaction. One of {@link RsPayTransactionStatusSid} constants.
   * @property {string} k_pay_transaction Key of the transaction.
   * @property {string} m_amount Amount of the transaction.
   * @property {string} m_amount_refunded The refunded amount. `0.00` if nothing was refunded.
   * @property {?string} m_amount_rest The amount that remains after the refunds. `null` if the transaction is refunded in full or voided, and the remaining amount is not known.
   * @property {string} text_card The partial number of the card, as it is shown to the staff. Empty if the transaction has no card.
   * @property {string} text_pay_method Name of the payment method: the custom name of the business, or the title of the method.
   * @property {string} text_status Title of the status of the transaction.
   */

  /**
   * The other transactions of the same purchase, the oldest first. Empty if the transaction has no purchase, or
   * the purchase has no other transaction.
   *
   * Each element has the following structure:
   *
   * @get result
   * @type {Thoth_WlPay_Transaction_Detail_DetailModel_a_linked[]}
   */
  this.a_linked = undefined;

  /**
   * @typedef {{}} Thoth_WlPay_Transaction_Detail_DetailModel_a_process
   * @property {string} dtl_process Date and time of the event in the time zone of the business.
   * @property {string} dtu_process Date and time of the event in UTC.
   * @property {number} id_pay_exception The error of the event. One of {@link Thoth_WlPay_PayExceptionSid} constants. `null` if the event succeeded.
   * @property {?number} id_pay_refund_method How the money was refunded. One of {@link RsPayRefundMethodSid} constants. `null` if the event is not a refund.
   * @property {number} id_pay_transaction_process Type of the event. One of {@link RsPayTransactionProcessSid} constants.
   * @property {string} k_pay_transaction_process Key of the event.
   * @property {string} m_amount Amount of the event.
   * @property {?string} text_pay_exception The text of the error: the text the payment processor gave, or the general text of the error. `null` if the event succeeded.
   * @property {string} text_process Title of the type of the event.
   * @property {?string} text_refund_method Title of the way the money was refunded. `null` if the event is not a refund.
   * @property {?string} uid_actor Key of the user who made the event. `null` if it is not known.
   */

  /**
   * The events of the transaction (the payment, the refunds, the voids), the oldest first.
   *
   * Each element has the following structure:
   *
   * @get result
   * @type {Thoth_WlPay_Transaction_Detail_DetailModel_a_process[]}
   */
  this.a_process = undefined;

  /**
   * @typedef {{}} Thoth_WlPay_Transaction_Detail_DetailModel_a_reference
   * @property {string} s_payment_intent Identifier of the payment intent at `stripe.com`. Not set if the processor is not `stripe.com`, or the payment was made through a Checkout Session.
   * @property {string} s_transaction Identifier of the transaction at the processor (Direct Connect or Cyber Source). Not set for other processors.
   * @property {string} s_transaction_id Identifier of the transaction at Nuvei. Not set for other processors.
   */

  /**
   * The references of the transaction at the payment processor, to look it up in the dashboard of the processor.
   * Empty if the processor gives no reference that can be looked up, or the reference cannot be read.
   *
   * The structure:
   *
   * @get result
   * @type {Thoth_WlPay_Transaction_Detail_DetailModel_a_reference}
   */
  this.a_reference = undefined;

  /**
   * Date and time of the transaction in the time zone of the business.
   *
   * @get result
   * @type {string}
   */
  this.dtl_date = undefined;

  /**
   * Date and time of the transaction in UTC.
   *
   * @get result
   * @type {string}
   */
  this.dtu_date = undefined;

  /**
   * Payment method of the transaction. One of {@link RsPayMethodSid} constants.
   *
   * @get result
   * @see RsPayMethodSid
   * @type {number}
   */
  this.id_pay_method = undefined;

  /**
   * Payment processor of the transaction. One of {@link Thoth_PayProcessor_PayProcessorSid} constants.
   *
   * `null` if the transaction was not made through a payment processor.
   *
   * @get result
   * @see Thoth_PayProcessor_PayProcessorSid
   * @type {number}
   */
  this.id_pay_processor = undefined;

  /**
   * Status of the transaction. One of {@link RsPayTransactionStatusSid} constants.
   *
   * @get result
   * @see RsPayTransactionStatusSid
   * @type {number}
   */
  this.id_pay_transaction_status = undefined;

  /**
   * Key of the business of the transaction.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the currency of the transaction.
   *
   * @get result
   * @type {string}
   */
  this.k_currency = undefined;

  /**
   * Key of the transaction.
   *
   * @get get,result
   * @type {string}
   */
  this.k_pay_transaction = "";

  /**
   * Key of the purchase of the transaction. `null` if the transaction belongs to no purchase.
   *
   * @get result
   * @type {?string}
   */
  this.k_purchase = null;

  /**
   * Amount of the transaction, the surcharge included.
   *
   * @get result
   * @type {string}
   */
  this.m_amount = "0.00";

  /**
   * The surcharge included in {@link Thoth_WlPay_Transaction_Detail_DetailModel.m_amount}. `0.00` if the transaction has no surcharge.
   *
   * @get result
   * @type {string}
   */
  this.m_surcharge = "0.00";

  /**
   * The partial number of the card, as it is shown to the staff. Empty if the transaction has no card.
   *
   * @get result
   * @type {string}
   */
  this.text_card = undefined;

  /**
   * Why the transaction was declined, or another hint about its status. Empty if there is nothing to explain.
   *
   * @get result
   * @type {string}
   */
  this.text_decline_reason = undefined;

  /**
   * The note of the transaction. Empty if the transaction has no note.
   *
   * @get result
   * @type {string}
   */
  this.text_info = undefined;

  /**
   * Name of the owner of the money: the title of the business, or the full name of the client.
   *
   * @get result
   * @type {string}
   */
  this.text_owner_name = undefined;

  /**
   * Title of the payment method of the transaction.
   *
   * @get result
   * @type {string}
   */
  this.text_pay_method = undefined;

  /**
   * The name of the payment method that the business gave it. Empty if the method has no such name.
   *
   * @get result
   * @type {string}
   */
  this.text_pay_method_custom = undefined;

  /**
   * Title of the payment processor of the transaction. `null` if the transaction was not made through a payment
   * processor.
   *
   * @get result
   * @type {?string}
   */
  this.text_pay_processor = null;

  /**
   * Title of the status of the transaction.
   *
   * @get result
   * @type {string}
   */
  this.text_status = undefined;

  /**
   * Why a surcharge was not applied to the transaction. Empty if a surcharge was applied, or the transaction is
   * not subject to the rule.
   *
   * @get result
   * @type {string}
   */
  this.text_surcharge_suppress_reason = undefined;

  /**
   * Key of the user who owns the money of the transaction. `null` if the money is not of a user.
   *
   * @get result
   * @type {?string}
   */
  this.uid_money = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Thoth_WlPay_Transaction_Detail_DetailModel);

/**
 * @inheritDoc
 */
Thoth_WlPay_Transaction_Detail_DetailModel.prototype.config=function()
{
  return {"a_field":{"a_dispute":{"get":{"result":true}},"a_linked":{"get":{"result":true}},"a_process":{"get":{"result":true}},"a_reference":{"get":{"result":true}},"dtl_date":{"get":{"result":true}},"dtu_date":{"get":{"result":true}},"id_pay_method":{"get":{"result":true}},"id_pay_processor":{"get":{"result":true}},"id_pay_transaction_status":{"get":{"result":true}},"k_business":{"get":{"get":true}},"k_currency":{"get":{"result":true}},"k_pay_transaction":{"get":{"get":true,"result":true}},"k_purchase":{"get":{"result":true}},"m_amount":{"get":{"result":true}},"m_surcharge":{"get":{"result":true}},"text_card":{"get":{"result":true}},"text_decline_reason":{"get":{"result":true}},"text_info":{"get":{"result":true}},"text_owner_name":{"get":{"result":true}},"text_pay_method":{"get":{"result":true}},"text_pay_method_custom":{"get":{"result":true}},"text_pay_processor":{"get":{"result":true}},"text_status":{"get":{"result":true}},"text_surcharge_suppress_reason":{"get":{"result":true}},"uid_money":{"get":{"result":true}}}};
};

/**
 * @function
 * @name Thoth_WlPay_Transaction_Detail_DetailModel.instanceGet
 * @param {string} k_business Key of the business of the transaction.
 * @param {string} k_pay_transaction Key of the transaction.
 * @returns {Thoth_WlPay_Transaction_Detail_DetailModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the details of a payment transaction.
 *
 * The current user must be a staff member of the business of the transaction with the privilege to view the
 * details of transactions. Gives the transaction, its references at the payment processor, its events, the other
 * transactions of the same purchase, and the disputes at `stripe.com`.
 *
 * @function
 * @name Thoth_WlPay_Transaction_Detail_DetailModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
