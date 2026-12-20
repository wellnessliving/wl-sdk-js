/**
 * Retrieves the information about a sold gift card of the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Login_Coupon_CouponInfoModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Login_Coupon_CouponInfoModel_a_item
   * @property {number} i_count How many of the item the gift card holds.
   * @property {number} id_purchase_item The type of the item. One of the {@link RsPurchaseItemSid} constants.
   * @property {string} k_id The key of the item in the table of its type.
   * @property {string} text_title The title of the item.
   */

  /**
   * The items that the gift card holds, for a Product Gift Card or a Quick Gift Card. Empty for a Dollar Gift Card,
   * and the items that do not exist any more are not listed.
   *
   * Every element has the following structure:
   *
   * @get result
   * @type {Wl_Login_Coupon_CouponInfoModel_a_item[]}
   */
  this.a_item = undefined;

  /**
   * @typedef {{}} Wl_Login_Coupon_CouponInfoModel_a_payment
   * @property {string} dtl_date The date and time of the payment in the time zone of the business, in the MySQL format.
   * @property {number} id_pay_transaction_status The status of the payment. One of the {@link Thoth_WlPay_Transaction_Status_PayTransactionStatusSid} constants.
   * @property {string} k_pay_transaction The key of the payment.
   * @property {?string} k_purchase The key of the purchase that is paid.  `null` if the payment pays no purchase.
   * @property {string} m_amount The amount of the payment.
   */

  /**
   * The payments of the business made with the gift card, from the oldest to the newest.
   *
   * Every element has the following structure:
   *
   * @get result
   * @type {Wl_Login_Coupon_CouponInfoModel_a_payment[]}
   */
  this.a_payment = undefined;

  /**
   * @typedef {{}} Wl_Login_Coupon_CouponInfoModel_a_redeem
   * @property {string} dtl_redeem The date and time of the use in the time zone of the business, in the MySQL format.
   * @property {?number} id_point Where the gift card was used. One of the {@link Wl_Login_Coupon_PointOfRedemptionSid} constants. `null` if it is not known.
   * @property {string} k_business The business where the gift card was used.
   * @property {string} m_amount The amount used.
   * @property {?string} uid The user who used the gift card.  `null` if it is not known.
   */

  /**
   * The uses of the gift card, from the first to the last. For a franchisee, the uses at every location of the
   * franchise; otherwise, the uses at the business.
   *
   * Every element has the following structure:
   *
   * @get result
   * @type {Wl_Login_Coupon_CouponInfoModel_a_redeem[]}
   */
  this.a_redeem = undefined;

  /**
   * The last day when the gift card can be used, a local date in the MySQL format. `null` if the gift card does
   * not expire.
   *
   * @get result
   * @type {?string}
   */
  this.dl_end = null;

  /**
   * The first day when the gift card can be used, a local date in the MySQL format. `null` if the gift card can be
   * used from the day it is sold.
   *
   * @get result
   * @type {?string}
   */
  this.dl_start = null;

  /**
   * The date and time when the gift card was deactivated, in the time zone of the business, in the MySQL format.
   * `null` if the gift card was not deactivated.
   *
   * @get result
   * @type {?string}
   */
  this.dtl_deactivate = null;

  /**
   * The date and time when the gift card was sold, in the time zone of the business, in the MySQL format.
   *
   * @get result
   * @type {string}
   */
  this.dtl_purchase = undefined;

  /**
   * The date and time when the gift card was redeemed completely, by the use that brought its balance to zero, in
   * the time zone of the business, in the MySQL format. `null` if the gift card is not redeemed completely, or if
   * this date is not recorded on the gift card. Every use of the gift card is in {@link Wl_Login_Coupon_CouponInfoModel.a_redeem}.
   *
   * @get result
   * @type {?string}
   */
  this.dtl_redeem = null;

  /**
   * Where the gift card was redeemed completely, by the use that brought its balance to zero. One of the
   * {@link Wl_Login_Coupon_PointOfRedemptionSid} constants. `null` if the gift card is not redeemed completely, or if this is not
   * recorded on the gift card.
   *
   * @get result
   * @see Wl_Login_Coupon_PointOfRedemptionSid
   * @type {?number}
   */
  this.id_point_of_redemption = null;

  /**
   * The status of the gift card. One of the {@link Wl_Report_Filter_GiftCard_Redemption_CouponStatusSid} constants.
   *
   * @get result
   * @see Wl_Report_Filter_GiftCard_Redemption_CouponStatusSid
   * @type {number}
   */
  this.id_status = undefined;

  /**
   * The type of the gift card. One of the {@link Wl_Coupon_TypeSid} constants.
   *
   * @get result
   * @see Wl_Coupon_TypeSid
   * @type {number}
   */
  this.id_type = undefined;

  /**
   * `true` if the gift card is active; `false` if it is deactivated.
   *
   * @get result
   * @type {boolean}
   */
  this.is_active = undefined;

  /**
   * `true` if the sale of the gift card is voided; `false` otherwise, also when the gift card was not sold in a
   * purchase.
   *
   * @get result
   * @type {boolean}
   */
  this.is_void = undefined;

  /**
   * The key of the business.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the gift card in the setup of the business.
   *
   * @get result
   * @type {string}
   */
  this.k_coupon = undefined;

  /**
   * The key of the currency of the gift card.
   *
   * @get result
   * @type {string}
   */
  this.k_currency = undefined;

  /**
   * The key of the sold gift card.
   *
   *
   *
   * In the request, send either this key or {@link Wl_Login_Coupon_CouponInfoModel.s_code}, not both; `null` to find the gift card
   * by its number. The result always holds the key of the found gift card.
   *
   * @get get,result
   * @type {?string}
   */
  this.k_login_coupon = null;

  /**
   * The key of the purchase in which the gift card was sold. `null` if the gift card was not sold in a purchase.
   *
   * @get result
   * @type {?string}
   */
  this.k_purchase = null;

  /**
   * The balance of the gift card. `null` if the gift card holds no money.
   *
   * @get result
   * @type {?string}
   */
  this.m_amount = null;

  /**
   * The amount of the gift card when it was sold.
   *
   * @get result
   * @type {string}
   */
  this.m_amount_initial = undefined;

  /**
   * The number of the gift card. At most 20 bytes.
   *
   * Send either this number or {@link Wl_Login_Coupon_CouponInfoModel.k_login_coupon}, not both.
   *
   * @get get
   * @type {?string}
   */
  this.s_code = null;

  /**
   * The name of the recipient of the gift card. An empty string if it is not set.
   *
   * @get result
   * @type {string}
   */
  this.text_recipient = undefined;

  /**
   * The title of the gift card.
   *
   * @get result
   * @type {string}
   */
  this.text_title = undefined;

  /**
   * The user who bought the gift card. `null` if it is not known, for example for a walk-in.
   *
   * @get result
   * @type {?string}
   */
  this.uid = null;

  /**
   * The user who deactivated the gift card. `null` if the gift card is not deactivated or this is not known.
   *
   * @get result
   * @type {?string}
   */
  this.uid_deactivate = null;

  /**
   * The client of the business who received the gift card, found by the email of the recipient. `null` if the
   * recipient has no email or is not a client of the business.
   *
   * @get result
   * @type {?string}
   */
  this.uid_recipient = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Login_Coupon_CouponInfoModel);

/**
 * @inheritDoc
 */
Wl_Login_Coupon_CouponInfoModel.prototype.config=function()
{
  return {"a_field":{"a_item":{"get":{"result":true}},"a_payment":{"get":{"result":true}},"a_redeem":{"get":{"result":true}},"dl_end":{"get":{"result":true}},"dl_start":{"get":{"result":true}},"dtl_deactivate":{"get":{"result":true}},"dtl_purchase":{"get":{"result":true}},"dtl_redeem":{"get":{"result":true}},"id_point_of_redemption":{"get":{"result":true}},"id_status":{"get":{"result":true}},"id_type":{"get":{"result":true}},"is_active":{"get":{"result":true}},"is_void":{"get":{"result":true}},"k_business":{"get":{"get":true}},"k_coupon":{"get":{"result":true}},"k_currency":{"get":{"result":true}},"k_login_coupon":{"get":{"get":true,"result":true}},"k_purchase":{"get":{"result":true}},"m_amount":{"get":{"result":true}},"m_amount_initial":{"get":{"result":true}},"s_code":{"get":{"get":true}},"text_recipient":{"get":{"result":true}},"text_title":{"get":{"result":true}},"uid":{"get":{"result":true}},"uid_deactivate":{"get":{"result":true}},"uid_recipient":{"get":{"result":true}}}};
};

/**
 * @function
 * @name Wl_Login_Coupon_CouponInfoModel.instanceGet
 * @param {string} k_business The key of the business.
 * @returns {Wl_Login_Coupon_CouponInfoModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Retrieves the information about a sold gift card of the business.
 *
 * Send either the number of the gift card or its key. The staff member needs the privilege to see the sales
 * report.
 *
 * The status is "Redeemed" when the gift card was used at least once, otherwise "Deactivated" when the gift card
 * is deactivated, otherwise "Expired" when the last day of the gift card is in the past, otherwise "Not
 * redeemed".
 *
 * @function
 * @name Wl_Login_Coupon_CouponInfoModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
