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
   * one that a business may accept: {@link ACardSystemSid}, {@link ACardSystemSid},
   * {@link ACardSystemSid} or {@link ACardSystemSid}. `null` if it is not sent: the
   * list is kept.
   *
   * In the result: the saved list.
   *
   * @get result
   * @post post,result
   * @type {?number[]}
   */
  this.a_card_system = null;

  /**
   * @typedef {{}} Wl_Business_Config_Edit_StoreSetting_StoreSettingModel_a_card_system_available
   * @property {?number} id_card_system The card type. One of {@link ACardSystemSid} constants.
   * @property {string} text_title The name of the card type, in the language of the user.
   */

  /**
   * The card types that a business may accept, in the order of the Store Settings page, whether they are accepted or
   * not. The accepted card types are {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_card_system}.
   *
   * Each element:
   *
   * @get result
   * @post result
   * @type {Wl_Business_Config_Edit_StoreSetting_StoreSettingModel_a_card_system_available[]}
   */
  this.a_card_system_available = undefined;

  /**
   * @typedef {{}} Wl_Business_Config_Edit_StoreSetting_StoreSettingModel_a_location
   * @property {string} k_location The key of the location.
   * @property {string} text_title The name of the location.
   */

  /**
   * The active locations of the business itself, in the order of the business. The locations of its franchisees are
   * not in this list: a business may apply a tax only to its own locations, and the page offers these.
   *
   * Read only.
   *
   * Each element:
   *
   * @get result
   * @post result
   * @type {Wl_Business_Config_Edit_StoreSetting_StoreSettingModel_a_location[]}
   */
  this.a_location = undefined;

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
   * @typedef {{}} Wl_Business_Config_Edit_StoreSetting_StoreSettingModel_a_pay_method_standard
   * @property {number} id_pay_method The payment method. One of {@link RsPayMethodSid} constants.
   * @property {boolean} is_editable `true` if the payment method has settings of its own, such as the payment from the account balance; `false` otherwise.
   * @property {string} text_title The name of the payment method, in the language of the user.
   */

  /**
   * The standard payment methods that the business may accept, in the order of the Store Settings page, whether they
   * are accepted or not. The custom payment methods of the business are not in this list; the accepted methods are
   * {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_pay_method}.
   *
   * Each element:
   *
   * @get result
   * @post result
   * @type {Wl_Business_Config_Edit_StoreSetting_StoreSettingModel_a_pay_method_standard[]}
   */
  this.a_pay_method_standard = undefined;

  /**
   * @typedef {{}} Wl_Business_Config_Edit_StoreSetting_StoreSettingModel_a_tax
   * @property {string[]} a_location The keys of the locations where the tax applies. Empty, or not sent, when the tax applies to all the locations. In a POST request a location must be an active location of the business, or one that the tax already has.
   * @property {number} f_value The value of the tax. Its meaning depends on `id_tax`: a percent of the price for a percent tax. In a POST request a value sent as a string is 20 characters at most.
   * @property {?number} id_tax The type of the tax. One of {@link RsTaxSid} constants.
   * @property {boolean} is_location_all `true` if the tax applies to all the locations of the business, the locations added later included; then `a_location` is empty. `false`, or not sent, if the tax applies to the locations of `a_location`.
   * @property {string} k_tax The key of the tax. Not sent, or empty, in a POST request for a new tax.
   * @property {string} text_title The name of the tax.
   */

  /**
   * The sales taxes of the business, each with the locations where it applies.
   *
   * In a POST request: the new list, which replaces the saved one. A tax with a key is changed, a tax without a key
   * is created, and a saved tax that is not in the list is removed. The name of a tax is required and unique in the
   * list; a new or a changed name is 50 characters at most, while a saved longer name is accepted unchanged. The
   * value is from `0.001` to `1000`. The tax applies either to all the locations of the business or to a list of
   * its active locations. `null` if it is not sent: the taxes are kept. An empty list can not be sent by a form, so
   * all the taxes are removed by {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tax_clear}.
   *
   * Together with {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tax_change} the list holds only the taxes to create or to change, and
   * the saved taxes that are not in it are kept; the taxes to remove are in {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_tax_remove}. A
   * saved tax of such a list may be sent as its key and the fields that have changed: the fields that are not sent keep
   * their saved values, with the groups `f_value` with `id_tax` and `a_location` with `is_location_all` taken as one
   * field (a group of which one field is sent has the other as sent, empty if not). The names of the taxes of the list
   * are compared with the names of the saved taxes that stay, and those taxes are not validated otherwise.
   *
   * In the result: the saved taxes.
   *
   * Each element:
   *
   * @get result
   * @post post,result
   * @type {?Wl_Business_Config_Edit_StoreSetting_StoreSettingModel_a_tax[]}
   */
  this.a_tax = null;

  /**
   * The keys of the sales taxes to remove, when the taxes are sent as changes.
   *
   * In a POST request: the saved taxes to remove, the other saved taxes are kept. It is sent only together with
   * {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tax_change}. A tax of this list must be a saved tax of the business, and may not be
   * in {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_tax} too. An empty list can not be sent by a form, and `null` removes nothing.
   *
   * Not in the result: the saved taxes are in {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_tax}.
   *
   * @post post
   * @type {?string[]}
   */
  this.a_tax_remove = null;

  /**
   * @typedef {{}} Wl_Business_Config_Edit_StoreSetting_StoreSettingModel_a_timezone
   * @property {string} k_timezone Key of the time zone, the value of {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.k_timezone_batch_report}.
   * @property {string} text_title The name of the time zone, for example `(GMT-05:00) Eastern Time - Toronto`.
   */

  /**
   * The time zones that the batch report may be set to: the zones of the locale of the business, with the saved zone
   * of the batch report, as the Store Settings page lists them (). All the zones where the locale
   * has none. Empty while the batch report is not available ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_batch_available}).
   *
   * Each element: 
   *
   * Read only.
   *
   * @get result
   * @post result
   * @type {Wl_Business_Config_Edit_StoreSetting_StoreSettingModel_a_timezone[]}
   */
  this.a_timezone = undefined;

  /**
   * The preset tip percentages that are offered at checkout, for example `15.00`.
   *
   * In a POST request: the new list, which replaces the saved one while preset tips are on
   * ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tip_predefine}). Each percentage is a number from `0.01` to `100.00`, with at most
   * 2 decimal places; a percentage repeated in the list is saved once. While preset tips are off, the sent list is
   * ignored. `null` if it is not sent: the list is kept. An empty list can not be sent by a form, so the list is
   * cleared by {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tip_clear}, or by turning the preset percentages off
   * ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tip_predefine} `false`).
   *
   * In the result: the saved list.
   *
   * @get result
   * @post post,result
   * @type {?string[]}
   */
  this.a_tip_percent = null;

  /**
   * The cut-off time of the batch report: the time of the day, in seconds from midnight, after which the sales go into
   * the report of the next day. It is counted in the timezone {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.k_timezone_batch_report}.
   *
   * In a POST request: the new value, sent together with {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.k_timezone_batch_report}, never
   * alone. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved time; while the business has saved no time and no timezone, the one that the payment
   * processor of the business gives. `0` if there is none.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_time_batch_report = null;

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
   * The location that is selected by default for a staff member at checkout. One of {@link Wl_Business_Config_LocationDefaultSid}
   * constants.
   *
   * In a POST request: the new location. It is saved only while staff members must select a location at checkout
   * ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_location_select}), and is ignored otherwise. `null` if it is not sent: the saved
   * location is kept, and no location is selected by default when staff members start to select one.
   *
   * In the result: the saved location. `null` while staff members do not select a location at checkout.
   *
   * @get result
   * @post post,result
   * @see Wl_Business_Config_LocationDefaultSid
   * @type {?number}
   */
  this.id_location_default = null;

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
   * Whether the commissions of the staff members chosen in the settings of a product or a purchase option apply
   * automatically when that item is sold.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_auto_product_commission = null;

  /**
   * Whether the batch report can be set for the business: `false` if the payment processor of any merchant of the
   * business does not batch its transactions. The settings of the batch report are shown only while it is `true`.
   *
   * @get result
   * @post result
   * @type {boolean}
   */
  this.is_batch_available = undefined;

  /**
   * Whether clients must add a credit card to their profile to book services online.
   *
   * In a POST request: the new value. It is saved as `true` while clients must add a credit card to register
   * ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_register_require_card}), whatever is sent. `null` if it is not sent: the value is
   * kept, and it is turned on when the rule of the registration is turned on.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_booking_require_card = null;

  /**
   * Whether clients may remove their saved payment methods from their profile.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_client_remove_method = null;

  /**
   * Whether staff members may apply commissions manually at checkout.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_commission = null;

  /**
   * Whether staff members may add a custom note to the receipt of a client at checkout.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_custom_receipt_note = null;

  /**
   * Whether staff members choose a discount code from a list of the discount codes of the business at checkout,
   * instead of typing it.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_discount_code_mode_select = null;

  /**
   * Whether clients may buy in the online store as a guest, without signing in or creating an account.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_guest_purchase = null;

  /**
   * Whether clients must select a location at checkout in the online store.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_location_client_select = null;

  /**
   * Whether the online store shows the purchase options of all the locations, not only of the location that the
   * client chose.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_location_regardless = null;

  /**
   * Whether staff members must select a location at checkout.
   *
   * In a POST request: the new value. While it is off, the location selected by default
   * ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.id_location_default}) is not kept. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_location_select = null;

  /**
   * `true` to save the empty list of the standard payment methods, which returns the business to the default payment
   * methods.
   *
   * The same as an empty list of {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_pay_method}, which a form can not send. Must not be sent
   * together with a list of the payment methods that is not empty. `false` or `null` if it is not sent: the list is
   * saved by {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_pay_method}.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_pay_method_clear = null;

  /**
   * Whether the products of the business can be set to track their usage: the products that clients buy are kept in
   * their profiles and counted down at every use, such as prepaid add-ons of a service.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_product_track = null;

  /**
   * Whether clients must add a credit card to their profile to register.
   *
   * In a POST request: the new value. While it is on, clients must add a credit card to book services too
   * ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_booking_require_card}). `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_register_require_card = null;

  /**
   * Whether a new credit card or bank account of a client is saved to the profile of the client by default: the
   * initial state of the choice to save it in the payment form.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_save = null;

  /**
   * Whether clients choose whether their credit card or bank account is saved when they pay online. While it is off,
   * the payment method is always saved.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_save_optional = null;

  /**
   * Whether the batch numbers of the payment processor are used in the All Sales Report and the Batch Reconciliation
   * Report instead of the batch numbers of WellnessLiving.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_sync_batch_number = null;

  /**
   * `true` if the sales taxes are sent as changes and not as the whole list.
   *
   * In a POST request: {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_tax} holds only the taxes to create or to change, and
   * {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_tax_remove} the taxes to remove; every other saved tax is kept, so a tax that another
   * user has added since the page was loaded is not removed. It can not be sent together with
   * {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tax_clear}. `false` or `null` if it is not sent: {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_tax} is the
   * whole list.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_tax_change = null;

  /**
   * `true` to remove all the sales taxes of the business.
   *
   * The same as an empty list of {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_tax}, which a form can not send. Must not be sent
   * together with a list of the taxes that is not empty. `false` or `null` if it is not sent: the taxes are saved by
   * {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_tax}.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_tax_clear = null;

  /**
   * Whether the prices of the business include tax, the setting "Tax on prices" (WL-91296).
   *
   * In a POST request: the card the staff member picked, `true` for "Tax is included in prices", `false` for "Tax is added at
   * checkout". It is saved only where it differs from the mode of the business and the setting is available
   * ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tax_include_available}), so a save that leaves the card as shown keeps the business
   * on the locale of its country. `null` if it is not sent: the value is kept.
   *
   * In the result: whether the prices of the business include tax now: its saved value, or the mode of the locale of its
   * country where it has never saved one or the setting is not available.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_tax_include = null;

  /**
   * Whether the setting "Tax on prices" is available to the business, so the page shows it.
   *
   * @get result
   * @post result
   * @type {boolean}
   */
  this.is_tax_include_available = undefined;

  /**
   * Whether the sales taxes apply to products by default.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `true` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_tax_product = null;

  /**
   * Whether the sales taxes apply to purchase options by default.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_tax_promotion = null;

  /**
   * Whether the sales taxes apply to services by default.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value, `false` if the business has never saved it.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_tax_visit = null;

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
   * `true` to remove all the preset tip percentages of the business, while the preset percentages stay on.
   *
   * The same as an empty list of {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_tip_percent}, which a form can not send. Must not be sent
   * together with a list of the percentages that is not empty. `false` or `null` if it is not sent: the list is saved
   * by {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_tip_percent}.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_tip_clear = null;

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
   * In a POST request: the new value. When `false` is sent, the list of the preset tip percentages is cleared. It is
   * saved as `false` while tips are off ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tip}), and the list is then kept. `null` if it
   * is not sent: the value is kept.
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
   * The key of the timezone in which the cut-off time of the batch report is counted.
   *
   * In a POST request: the new value, sent together with {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.i_time_batch_report}, never alone.
   * `null` if it is not sent: the value is kept.
   *
   * In the result: the saved timezone; while the business has saved no time and no timezone, the one that the payment
   * processor of the business or the timezone of the business gives. Empty if there is none.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.k_timezone_batch_report = null;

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

  /**
   * The text that is shown at the bottom of every receipt of a client, in the current language.
   *
   * In a POST request: the new text, at most 2000 characters. `null` if it is not sent: the text is kept. An empty
   * text is saved as it is.
   *
   * In the result: the saved text; the default one ("Thanks for visiting" and the title of the business) while the
   * saved text is empty.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.s_receipt = null;

  /**
   * The name of the currency of the business, for example `Canadian dollars`.
   *
   * Read only: the currency follows the country of the business, set in its general information.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.text_currency = undefined;

  /**
   * The sign of the currency of the business, for example `$`: the sign of a fixed surcharge.
   *
   * Read only, as {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.text_currency}.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.text_currency_sign = undefined;

  /**
   * The current date and time in the timezone of the batch report, with the abbreviation of the timezone, for example
   * `Dec 10, 2026, 1:30 PM EST`: the date is in the format of the locale of the business, the time in the format of
   * this page (the capital AM or PM after a space, not the `1:30pm` of the locale). Empty if the business has no such
   * timezone.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.text_date_current = undefined;

  /**
   * The URL of the page of the discount codes of the business, where the codes listed at staff checkout are managed.
   *
   * Empty if the current user may not manage the discount codes.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.url_discount_code = undefined;

  /**
   * The URL of the page of the fields of the client profile, where the fields that a guest fills in are set.
   *
   * Empty if the current user may not edit the fields of the client profile.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.url_field = undefined;

  /**
   * The URL of the list of the products of the business, where the tracking of the usage of a product is set.
   *
   * Empty if the current user may not open the list of the products, or the business is in the bank mode.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.url_product = undefined;

  /**
   * The URL of the list of the staff members of the business, where the commission rates of a staff member are set.
   *
   * Empty if the current user may not open the list of the staff members.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.url_staff = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Business_Config_Edit_StoreSetting_StoreSettingModel);

/**
 * @inheritDoc
 */
Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.prototype.config=function()
{
  return {"a_field":{"a_card_system":{"get":{"result":true},"post":{"post":true,"result":true}},"a_card_system_available":{"get":{"result":true},"post":{"result":true}},"a_location":{"get":{"result":true},"post":{"result":true}},"a_pay_method":{"get":{"result":true},"post":{"post":true,"result":true}},"a_pay_method_standard":{"get":{"result":true},"post":{"result":true}},"a_tax":{"get":{"result":true},"post":{"post":true,"result":true}},"a_tax_remove":{"post":{"post":true}},"a_timezone":{"get":{"result":true},"post":{"result":true}},"a_tip_percent":{"get":{"result":true},"post":{"post":true,"result":true}},"i_time_batch_report":{"get":{"result":true},"post":{"post":true,"result":true}},"id_commission_type":{"get":{"result":true},"post":{"post":true,"result":true}},"id_commission_type_ach":{"get":{"result":true},"post":{"post":true,"result":true}},"id_location_default":{"get":{"result":true},"post":{"post":true,"result":true}},"is_apply_surcharge":{"get":{"result":true},"post":{"post":true,"result":true}},"is_apply_surcharge_ach":{"get":{"result":true},"post":{"post":true,"result":true}},"is_auto_product_commission":{"get":{"result":true},"post":{"post":true,"result":true}},"is_batch_available":{"get":{"result":true},"post":{"result":true}},"is_booking_require_card":{"get":{"result":true},"post":{"post":true,"result":true}},"is_client_remove_method":{"get":{"result":true},"post":{"post":true,"result":true}},"is_commission":{"get":{"result":true},"post":{"post":true,"result":true}},"is_custom_receipt_note":{"get":{"result":true},"post":{"post":true,"result":true}},"is_discount_code_mode_select":{"get":{"result":true},"post":{"post":true,"result":true}},"is_guest_purchase":{"get":{"result":true},"post":{"post":true,"result":true}},"is_location_client_select":{"get":{"result":true},"post":{"post":true,"result":true}},"is_location_regardless":{"get":{"result":true},"post":{"post":true,"result":true}},"is_location_select":{"get":{"result":true},"post":{"post":true,"result":true}},"is_pay_method_clear":{"post":{"post":true}},"is_product_track":{"get":{"result":true},"post":{"post":true,"result":true}},"is_register_require_card":{"get":{"result":true},"post":{"post":true,"result":true}},"is_save":{"get":{"result":true},"post":{"post":true,"result":true}},"is_save_optional":{"get":{"result":true},"post":{"post":true,"result":true}},"is_sync_batch_number":{"get":{"result":true},"post":{"post":true,"result":true}},"is_tax_change":{"post":{"post":true}},"is_tax_clear":{"post":{"post":true}},"is_tax_include":{"get":{"result":true},"post":{"post":true,"result":true}},"is_tax_include_available":{"get":{"result":true},"post":{"result":true}},"is_tax_product":{"get":{"result":true},"post":{"post":true,"result":true}},"is_tax_promotion":{"get":{"result":true},"post":{"post":true,"result":true}},"is_tax_visit":{"get":{"result":true},"post":{"post":true,"result":true}},"is_tip":{"get":{"result":true},"post":{"post":true,"result":true}},"is_tip_clear":{"post":{"post":true}},"is_tip_no":{"get":{"result":true},"post":{"post":true,"result":true}},"is_tip_predefine":{"get":{"result":true},"post":{"post":true,"result":true}},"is_tip_sign":{"get":{"result":true},"post":{"post":true,"result":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"k_timezone_batch_report":{"get":{"result":true},"post":{"post":true,"result":true}},"m_surcharge":{"get":{"result":true},"post":{"post":true,"result":true}},"m_surcharge_ach":{"get":{"result":true},"post":{"post":true,"result":true}},"s_receipt":{"get":{"result":true},"post":{"post":true,"result":true}},"text_currency":{"get":{"result":true},"post":{"result":true}},"text_currency_sign":{"get":{"result":true},"post":{"result":true}},"text_date_current":{"get":{"result":true},"post":{"result":true}},"url_discount_code":{"get":{"result":true},"post":{"result":true}},"url_field":{"get":{"result":true},"post":{"result":true}},"url_product":{"get":{"result":true},"post":{"result":true}},"url_staff":{"get":{"result":true},"post":{"result":true}}}};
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
 * Returns the list of the standard payment methods with the accepted ones, the accepted card types, the settings of
 * the tips with the preset tip percentages, the commissions of the staff members, the surcharges of credit card and
 * ACH payments, the sales taxes with their locations, the active locations of the business itself, the kinds of
 * items the taxes apply to, the selection of a
 * location at checkout with the location selected by default, the list of the discount codes at staff checkout, the
 * purchases as a guest, the saving of the payment methods of the clients, the credit card that clients must add to
 * register or to book, the name of the currency, and the links of the pages of the discount codes, of the fields of
 * the client profile and of the staff members. A business that has not chosen its payment methods gets the default
 * ones.
 *
 * @function
 * @name Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves the payment settings of the store of a business.
 *
 * Saves only the fields that are sent: a field that is not sent keeps the value of the row that is locked for the
 * saving. Nothing is saved if any of the sent fields is invalid. A sent list replaces the saved one, except the list
 * of the taxes that is sent as changes ({@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.is_tax_change}): it holds only the taxes to create
 * or to change, the keys of the taxes to remove are in {@link Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.a_tax_remove}, and every other saved
 * tax is kept. The change is written to the log of the store settings. Returns the saved settings, as the GET request
 * does.
 *
 * @function
 * @name Wl_Business_Config_Edit_StoreSetting_StoreSettingModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
