/**
 * Returns the payment settings of the store of a business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Business_Config_Edit_StoreSetting_StoreSettingModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * The card types that the business accepts. Each is one of {@link ACardSystemSid} constants.
   *
   * In a POST request: the new list, which replaces the saved one. It may not be empty, and each card type must be
   * one that a business may accept. `null` if it is not sent: the list is kept.
   *
   * In the result: the saved list.
   *
   * @get result
   * @post post,result
   * @type {?number[]}
   */
  this.a_card_system = null;

  /**
   * The standard payment methods that the business accepts. Each is one of {@link RsPayMethodSid} constants. The
   * custom payment methods of the business are not in this list.
   *
   * In a POST request: the new list, which replaces the saved one. A list with the payment from the account balance
   * ({@link RsPayMethodSid}) alone is refused. An empty list returns the business to the default payment
   * methods. `null` if it is not sent: the list is kept.
   *
   * In the result: the saved list, or the default payment methods if the business has not chosen any.
   *
   * @get result
   * @post post,result
   * @type {?number[]}
   */
  this.a_pay_method = null;

  /**
   * The preset tip percentages that are offered at checkout, for example `15.00`.
   *
   * In a POST request: the new list, which replaces the saved one while preset tips are on
   * ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tip_predefine}). Each percentage is a number above `0` and at most `1000000.00`,
   * with at most 2 decimal places; a percentage repeated in the list is saved once. While preset tips are off, the
   * list is cleared and the sent one is ignored. `null` if it is not sent: the list is kept.
   *
   * In the result: the saved list.
   *
   * @get result
   * @post post,result
   * @type {?string[]}
   */
  this.a_tip_percent = null;

  /**
   * The type of the surcharge of credit card payments: a fixed amount or a percent of the payment. One of
   * {@link RsCommissionTypeSid} constants.
   *
   * In a POST request: the new type. It must be sent together with {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.m_surcharge}. `null` if
   * it is not sent: the type is kept.
   *
   * In the result: the saved type.
   *
   * @get result
   * @post post,result
   * @see RsCommissionTypeSid
   * @type {number}
   */
  this.id_commission_type = 0;

  /**
   * The type of the surcharge of ACH payments: a fixed amount or a percent of the payment. One of
   * {@link RsCommissionTypeSid} constants.
   *
   * In a POST request: the new type. It must be sent together with {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.m_surcharge_ach}. `null`
   * if it is not sent: the type is kept.
   *
   * In the result: the saved type.
   *
   * @get result
   * @post post,result
   * @see RsCommissionTypeSid
   * @type {number}
   */
  this.id_commission_type_ach = 0;

  /**
   * Whether a surcharge is added to credit card payments.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_apply_surcharge = null;

  /**
   * Whether a surcharge is added to ACH payments.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_apply_surcharge_ach = null;

  /**
   * Whether the business accepts tips at checkout.
   *
   * In a POST request: the new value. While tips are off, {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tip_no},
   * {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tip_predefine} and {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tip_sign} are saved as `false`.
   * `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_tip = null;

  /**
   * Whether the "No tip" option is offered at checkout.
   *
   * In a POST request: the new value. It is saved as `false` while tips are off ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tip}).
   * `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_tip_no = null;

  /**
   * Whether the preset tip percentages ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_tip_percent}) are offered at checkout.
   *
   * In a POST request: the new value. When it is `false`, the list of the preset tip percentages is cleared. It is
   * saved as `false` while tips are off ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tip}). `null` if it is not sent: the value is
   * kept.
   *
   * In the result: the saved value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_tip_predefine = null;

  /**
   * Whether the client must sign after selecting a tip.
   *
   * In a POST request: the new value. It is saved as `false` while tips are off ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tip}).
   * `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_tip_sign = null;

  /**
   * Key of the business.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The surcharge of credit card payments: the amount for the type {@link RsCommissionTypeSid}, or the
   * percent for the type {@link RsCommissionTypeSid}, for example `2.50`.
   *
   * In a POST request: the new amount or percent, a number of `0` or more with at most 2 decimal places; a percent
   * may not be over `100.00`. Sent without {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.id_commission_type}, it is taken by the saved
   * type. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.m_surcharge = null;

  /**
   * The surcharge of ACH payments: the amount for the type {@link RsCommissionTypeSid}, or the percent for
   * the type {@link RsCommissionTypeSid}, for example `2.50`.
   *
   * In a POST request: the new amount or percent, a number of `0` or more with at most 2 decimal places; a percent
   * may not be over `100.00`. Sent without {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.id_commission_type_ach}, it is taken by the
   * saved type. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.m_surcharge_ach = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Business_Config_Edit_StoreSetting_StoreSettingModel);

/**
 * @inheritDoc
 */
Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.prototype.config=function()
{
  return {"a_field":{"a_card_system":{"get":{"result":true},"post":{"post":true,"result":true}},"a_pay_method":{"get":{"result":true},"post":{"post":true,"result":true}},"a_tip_percent":{"get":{"result":true},"post":{"post":true,"result":true}},"id_commission_type":{"get":{"result":true},"post":{"post":true,"result":true}},"id_commission_type_ach":{"get":{"result":true},"post":{"post":true,"result":true}},"is_apply_surcharge":{"get":{"result":true},"post":{"post":true,"result":true}},"is_apply_surcharge_ach":{"get":{"result":true},"post":{"post":true,"result":true}},"is_tip":{"get":{"result":true},"post":{"post":true,"result":true}},"is_tip_no":{"get":{"result":true},"post":{"post":true,"result":true}},"is_tip_predefine":{"get":{"result":true},"post":{"post":true,"result":true}},"is_tip_sign":{"get":{"result":true},"post":{"post":true,"result":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"m_surcharge":{"get":{"result":true},"post":{"post":true,"result":true}},"m_surcharge_ach":{"get":{"result":true},"post":{"post":true,"result":true}}}};
};

/**
 * @function
 * @name Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.instanceGet
 * @param {string} k_business Key of the business.
 * @returns {Wl_Business_Config_Edit_StoreSetting_StoreSettingModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the payment settings of the store of a business.
 *
 * Returns the accepted standard payment methods, the accepted card types, the settings of the tips with the preset
 * tip percentages, and the surcharges of credit card and ACH payments. A business that has not chosen its payment
 * methods gets the default ones.
 *
 * @function
 * @name Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves the payment settings of the store of a business.
 *
 * Saves only the fields that are sent: a field that is not sent keeps its value. Nothing is saved if any of the
 * sent fields is invalid. A sent list replaces the saved one. The change is written to the log of the store
 * settings. Returns the saved settings, as the GET request does.
 *
 * @function
 * @name Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
