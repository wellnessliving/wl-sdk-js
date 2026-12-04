/**
 * Deletes a custom payment method of the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Thoth_WlPay_Method_Edit_MethodEditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Thoth_WlPay_Method_Edit_MethodEditModel_a_account
   * @property {boolean} is_account_negative Whether clients may go into a negative account balance when they pay online. Always `false` while `is_client` is `false`.
   * @property {boolean} is_client Whether clients may pay from their account balance in the online store.
   */

  /**
   * The options of the payment from the account balance.
   *
   * The structure:
   *
   * @get result
   * @type {Thoth_WlPay_Method_Edit_MethodEditModel_a_account}
   */
  this.a_account = undefined;

  /**
   * @typedef {{}} Thoth_WlPay_Method_Edit_MethodEditModel_a_method
   * @property {boolean} can_remove Whether the method may be deleted: `false` if any payment was ever recorded with it.
   * @property {?number} id_pay_method The standard payment method that this one works like. One of {@link RsPayMethodSid} constants.
   * @property {boolean} is_account_negative Whether clients may go into a negative account balance with this method. Always `false` while `is_client` is `false`.
   * @property {boolean} is_active Whether the method is turned on.
   * @property {boolean} is_client Whether clients may pay with this method in the online store.
   * @property {string} k_pay_method The key of the method.
   * @property {string} text_title The name of the method.
   */

  /**
   * The custom payment methods of the business, in the order of their creation.
   *
   * Each element:
   *
   * @get result
   * @type {Thoth_WlPay_Method_Edit_MethodEditModel_a_method[]}
   */
  this.a_method = undefined;

  /**
   * The keys of the custom payment methods of the business to turn on.
   *
   * Sent together with {@link Thoth_WlPay_Method_Edit_MethodEditModel.a_pay_method_inactive} by the button Save changes of the page: the
   * methods of both lists get the state of their list, the other methods are not changed. Then no other field of the
   * request may be sent. `null` or an empty list if no method is turned on.
   *
   * @post post
   * @type {?string[]}
   */
  this.a_pay_method_active = null;

  /**
   * The keys of the custom payment methods of the business to turn off.
   *
   * Sent together with {@link Thoth_WlPay_Method_Edit_MethodEditModel.a_pay_method_active}: see there. `null` or an empty list if no method is
   * turned off.
   *
   * @post post
   * @type {?string[]}
   */
  this.a_pay_method_inactive = null;

  /**
   * The standard payment method that a new custom method works like. One of {@link RsPayMethodSid} constants.
   *
   * Required for a new method. Must not be sent for an existing method or for the account balance: it can not be
   * changed.
   *
   * @post post
   * @see RsPayMethodSid
   * @type {?number}
   */
  this.id_pay_method = null;

  /**
   * `true` to change the options of the payment from the account balance instead of a custom payment method.
   *
   * Then {@link Thoth_WlPay_Method_Edit_MethodEditModel.id_pay_method}, {@link Thoth_WlPay_Method_Edit_MethodEditModel.k_pay_method} and
   * {@link Thoth_WlPay_Method_Edit_MethodEditModel.text_title} must not be sent.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_account_balance = null;

  /**
   * Whether clients may go into a negative account balance with the method.
   *
   * Saved as `false` while clients may not pay with the method in the online store. `null` if it is not sent: the
   * saved value is kept, `false` for a new method.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_account_negative = null;

  /**
   * Whether clients may pay with the method in the online store.
   *
   * Always saved as `false` for a method that works like a card reader or a coupon. `null` if it is not sent: the
   * saved value is kept, `false` for a new method.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_client = null;

  /**
   * The key of the business.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the custom payment method to change or to delete.
   *
   * `''` in a POST request to add a new method.
   *
   * @delete get
   * @post get
   * @type {string}
   */
  this.k_pay_method = "";

  /**
   * The key of the saved custom payment method: the key of the new method when a method is added.
   *
   * @post result
   * @type {string}
   */
  this.k_pay_method_save = undefined;

  /**
   * The name of the custom payment method.
   *
   * Required for a new method. Unique among the custom methods of the business, the letter case ignored. A new or a
   * changed name is 50 characters at most; a saved longer name is accepted unchanged. `null` if it is not sent: the
   * saved name is kept.
   *
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Thoth_WlPay_Method_Edit_MethodEditModel);

/**
 * @inheritDoc
 */
Thoth_WlPay_Method_Edit_MethodEditModel.prototype.config=function()
{
  return {"a_field":{"a_account":{"get":{"result":true}},"a_method":{"get":{"result":true}},"a_pay_method_active":{"post":{"post":true}},"a_pay_method_inactive":{"post":{"post":true}},"id_pay_method":{"post":{"post":true}},"is_account_balance":{"post":{"post":true}},"is_account_negative":{"post":{"post":true}},"is_client":{"post":{"post":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_pay_method":{"delete":{"get":true},"post":{"get":true}},"k_pay_method_save":{"post":{"result":true}},"text_title":{"post":{"post":true}}}};
};

/**
 * @function
 * @name Thoth_WlPay_Method_Edit_MethodEditModel.instanceGet
 * @param {string} k_business The key of the business.
 * @returns {Thoth_WlPay_Method_Edit_MethodEditModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Deletes a custom payment method of the business.
 *
 * The method is deleted at once, and the deletion is written to the log of the store settings. A method that any
 * payment was ever recorded with can not be deleted: it can be turned off instead.
 *
 * @function
 * @name Thoth_WlPay_Method_Edit_MethodEditModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Returns the custom payment methods of the business and the options of the payment from the account balance.
 *
 * Returns each custom method with its name, the standard method that it works like, whether it is turned on,
 * whether clients may pay with it online and go into a negative balance with it, and whether it may be deleted.
 *
 * @function
 * @name Thoth_WlPay_Method_Edit_MethodEditModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Adds a custom payment method, or changes one, or changes the options of the payment from the account balance.
 *
 * A new method is added when {@link Thoth_WlPay_Method_Edit_MethodEditModel.k_pay_method} is `''`: then its name and the standard method
 * that it works like are required, and it is turned on. For an existing method every field that is not sent keeps
 * its saved value; the standard method that it works like can not be changed. With
 * {@link Thoth_WlPay_Method_Edit_MethodEditModel.is_account_balance} the options of the account balance are changed. With
 * {@link Thoth_WlPay_Method_Edit_MethodEditModel.a_pay_method_active} and {@link Thoth_WlPay_Method_Edit_MethodEditModel.a_pay_method_inactive} the methods of the
 * lists are turned on and off, which the button Save changes of the page does. The change applies at once and is
 * written to the log of the store settings. The key of the saved method is returned in
 * {@link Thoth_WlPay_Method_Edit_MethodEditModel.k_pay_method_save}; it is `''` when the lists are saved.
 *
 * @function
 * @name Thoth_WlPay_Method_Edit_MethodEditModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
