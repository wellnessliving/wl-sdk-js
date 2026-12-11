/**
 * Returns the settings of a Gift Card.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Coupon_Editor_CouponEditorModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_coupon";

  /**
   * The amounts that a client chooses from when buying the Gift Card, in the currency of the business, for example
   * `25.00`.
   *
   * Only a Gift Card of the type {@link Wl_Coupon_TypeSid} has amounts: `null` in the result for the other types, and
   * refused when sent for them.
   *
   * `null` if it is not sent: the saved amounts are kept.
   *
   * @get result
   * @post post
   * @type {?number[]}
   */
  this.a_amount = null;

  /**
   * @typedef {{}} Wl_Coupon_Editor_CouponEditorModel_a_component
   * @property {string} f_discount The discount for the item: an amount in the currency of the business, or percents when `is_percent` is `true`.
   * @property {number} i_quantity How many of the item the Gift Card includes.
   * @property {number} id_purchase_item The kind of the item. One of {@link RsPurchaseItemSid} constants: an event ({@link RsPurchaseItemSid}), a product ({@link RsPurchaseItemSid}) or a purchase option ({@link RsPurchaseItemSid}).
   * @property {boolean} is_percent `true` if `f_discount` is in percents, `false` if it is an amount.
   * @property {string} k_id The key of the item: the key of the event, of the option of the product, or of the purchase option.
   */

  /**
   * The items included in the Gift Card. Each item has the following structure: 
   *
   * Only a Gift Card of the type {@link Wl_Coupon_TypeSid} has items: `null` in the result for the other types, and
   * refused when sent for them.
   *
   * `null` if it is not sent: the saved items are kept.
   *
   * @get result
   * @post post
   * @type {?Wl_Coupon_Editor_CouponEditorModel_a_component[]}
   */
  this.a_component = null;

  /**
   * Keys of the franchise regions where the Gift Card is sold.
   *
   *
   * Only a Gift Card of a franchise has regions: `null` in the result when the regions are not available for the
   * Gift Card. A franchisee may not change them: a list that differs from the saved one is refused then.
   *
   * `null` if it is not sent: the saved regions are kept.
   *
   * @get result
   * @post post
   * @type {?string[]}
   */
  this.a_franchise_region = null;

  /**
   * Keys of the login types that may buy the Gift Card. An empty list if any login type may buy it.
   *
   *
   * `null` if it is not sent: the saved list is kept.
   *
   * @get result
   * @post post
   * @type {?string[]}
   */
  this.a_login_type = null;

  /**
   * Keys of the client groups that may buy the Gift Card. An empty list if any client may buy it.
   *
   *
   * `null` if it is not sent: the saved list is kept.
   *
   * @get result
   * @post post
   * @type {?string[]}
   */
  this.a_member_group = null;

  /**
   * Keys of the store categories where the Gift Card is shown.
   *
   *
   * A Gift Card of the type {@link Wl_Coupon_TypeSid} has no categories: `null` in the result for it, and refused when
   * sent for it.
   *
   * `null` if it is not sent: the saved list is kept.
   *
   * @get result
   * @post post
   * @type {?number[]}
   */
  this.a_shop_category = null;

  /**
   * @typedef {{}} Wl_Coupon_Editor_CouponEditorModel_a_tag
   * @property {boolean} is_primary `true` if this is the primary revenue category of the Gift Card. At most one of them is primary.
   * @property {string} k_tag Key of the revenue category.
   */

  /**
   * The revenue categories of the Gift Card. Each of them has the following structure: 
   *
   * `null` if it is not sent: the saved list is kept.
   *
   * @get result
   * @post post
   * @type {?Wl_Coupon_Editor_CouponEditorModel_a_tag[]}
   */
  this.a_tag = null;

  /**
   * The local date when the Gift Card expires, for example `2027-12-31`.
   *
   * Only a Gift Card that expires on a date ({@link Wl_Coupon_Edit_DurationTypeSid}) has it: `null` in the result for the
   * other ways to expire, and refused when sent for them.
   *
   * `null` if it is not sent: the saved date is kept.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.dl_expire = null;

  /**
   * The local date when the Gift Card starts, for example `2027-01-01`.
   *
   * Only a Gift Card that starts on a fixed date ({@link Wl_Coupon_Edit_ActivationSid}) has it: `null` in the result for the
   * other activations, and refused when sent for them. Such a Gift Card needs the date: when
   * {@link Wl_Coupon_Editor_CouponEditorModel.id_activation} or this date is sent, the Gift Card without the date is refused.
   *
   * `null` if it is not sent: the saved date is kept.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.dl_start = null;

  /**
   * The number of the periods of {@link Wl_Coupon_Editor_CouponEditorModel.id_duration} that the Gift Card lasts, when it expires
   * after a period ({@link Wl_Coupon_Edit_DurationTypeSid}). At most 10 years: 3650 days, 520 weeks or 120 months.
   *
   * `null` if it is not sent: the saved number is kept.
   *
   * @get result
   * @post post
   * @see Wl_Coupon_Edit_DurationTypeSid
   * @type {number}
   */
  this.i_duration = 0;

  /**
   * How the Gift Card starts: when it is sold ({@link Wl_Coupon_Edit_ActivationSid}) or on a fixed date
   * ({@link Wl_Coupon_Edit_ActivationSid}). Another activation that the Gift Card already has is kept, but cannot be chosen
   * here.
   *
   * `null` if it is not sent: the saved activation is kept.
   *
   * @get result
   * @post post
   * @see Wl_Coupon_Edit_ActivationSid
   * @type {number}
   */
  this.id_activation = 0;

  /**
   * The period of {@link Wl_Coupon_Editor_CouponEditorModel.i_duration}.
   *
   * `null` if it is not sent: the saved period is kept.
   *
   * @get result
   * @post post
   * @see ADurationSid
   * @type {number}
   */
  this.id_duration = 0;

  /**
   * How the Gift Card expires: never, on a date or after a period.
   *
   * `null` if it is not sent: the saved way is kept.
   *
   * @get result
   * @post post
   * @see Wl_Coupon_Edit_DurationTypeSid
   * @type {number}
   */
  this.id_duration_type = 0;

  /**
   * Who may buy the Gift Card.
   *
   * `null` if it is not sent: the saved restriction is kept.
   *
   * @get result
   * @post post
   * @see Wl_Shop_Product_PurchaseRestrictionSid
   * @type {?number}
   */
  this.id_restriction = null;

  /**
   * The type of the Gift Card.
   *
   * Required to create a Gift Card. For a saved Gift Card it may be omitted; a type that differs from the saved one
   * is refused. The result is always the type of the Gift Card.
   *
   * @get get,result
   * @post get
   * @see Wl_Coupon_TypeSid
   * @type {?number}
   */
  this.id_type = null;

  /**
   * `true` if the Gift Card is active and may be sold, `false` if it may not be sold.
   *
   * `null` if it is not sent: the saved value is kept.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_active = null;

  /**
   * `true` if a client may enter an amount of their own when buying the Gift Card, `false` if the client chooses
   * one of {@link Wl_Coupon_Editor_CouponEditorModel.a_amount}.
   *
   * Only a Gift Card of the type {@link Wl_Coupon_TypeSid} has it: `null` in the result for the other types, and
   * refused when sent for them.
   *
   * `null` if it is not sent: the saved value is kept.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_custom = null;

  /**
   * `true` if clients may buy the Gift Card online, `false` if only the staff may sell it.
   *
   * `null` if it is not sent: the saved value is kept.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_online_sell = null;

  /**
   * Key of the business of the Gift Card.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the Gift Card to show or to change. 
   *
   * `null` for a new Gift Card.
   *
   * @get get
   * @post get
   * @type {?string}
   */
  this.k_coupon = null;

  /**
   * Key of the saved Gift Card: of the new one, or the same as {@link Wl_Coupon_Editor_CouponEditorModel.k_coupon}.
   *
   * @post result
   * @type {string}
   */
  this.k_coupon_save = undefined;

  /**
   * The title of the Gift Card, at most 1024 characters. It must not be empty.
   *
   * `null` if it is not sent: the saved title is kept.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  /**
   * The advertisement of the Gift Card in HTML, at most 2048 characters.
   *
   * It is saved and returned as it is sent, without cleaning: a client cleans it before it shows it.
   *
   *
   * `null` if it is not sent: the saved advertisement is kept.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.xml_advertisement = null;

  /**
   * The description of the Gift Card in HTML, at most 65535 bytes.
   *
   * It is saved and returned as it is sent, without cleaning: a client cleans it before it shows it.
   *
   *
   * `null` if it is not sent: the saved description is kept.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.xml_description = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Coupon_Editor_CouponEditorModel);

/**
 * @inheritDoc
 */
Wl_Coupon_Editor_CouponEditorModel.prototype.config=function()
{
  return {"a_field":{"a_amount":{"get":{"result":true},"post":{"post":true}},"a_component":{"get":{"result":true},"post":{"post":true}},"a_franchise_region":{"get":{"result":true},"post":{"post":true}},"a_login_type":{"get":{"result":true},"post":{"post":true}},"a_member_group":{"get":{"result":true},"post":{"post":true}},"a_shop_category":{"get":{"result":true},"post":{"post":true}},"a_tag":{"get":{"result":true},"post":{"post":true}},"dl_expire":{"get":{"result":true},"post":{"post":true}},"dl_start":{"get":{"result":true},"post":{"post":true}},"i_duration":{"get":{"result":true},"post":{"post":true}},"id_activation":{"get":{"result":true},"post":{"post":true}},"id_duration":{"get":{"result":true},"post":{"post":true}},"id_duration_type":{"get":{"result":true},"post":{"post":true}},"id_restriction":{"get":{"result":true},"post":{"post":true}},"id_type":{"get":{"get":true,"result":true},"post":{"get":true}},"is_active":{"get":{"result":true},"post":{"post":true}},"is_custom":{"get":{"result":true},"post":{"post":true}},"is_online_sell":{"get":{"result":true},"post":{"post":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"k_coupon":{"get":{"get":true},"post":{"get":true}},"k_coupon_save":{"post":{"result":true}},"text_title":{"get":{"result":true},"post":{"post":true}},"xml_advertisement":{"get":{"result":true},"post":{"post":true}},"xml_description":{"get":{"result":true},"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Coupon_Editor_CouponEditorModel.instanceGet
 * @param {string} k_business Key of the business of the Gift Card.
 * @param {?string} k_coupon Key of the Gift Card to show or to change. `null` for a new Gift Card.
 * @returns {Wl_Coupon_Editor_CouponEditorModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the settings of a Gift Card.
 *
 * For a saved Gift Card returns its settings, for a new Gift Card of the given type the settings that it starts
 * with: it is sold from the moment of the sale and never expires, it is active and sold online, it has no texts,
 * no amounts and no items, and a Gift Card of the type {@link Wl_Coupon_TypeSid} lets the client enter an amount.
 * A setting that the Gift Card does not have is `null`.
 *
 * @function
 * @name Wl_Coupon_Editor_CouponEditorModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Creates or changes a Gift Card.
 *
 * Creates a Gift Card of the given type when no Gift Card is given, changes the given Gift Card otherwise, and
 * returns the key of the saved Gift Card. A setting that is not sent keeps its saved value (for a new Gift Card,
 * the value that GET returns for it), and a list that is sent replaces the saved list. A setting that the Gift
 * Card does not have by its type, its activation or its way to expire is refused when it is sent.
 *
 * @function
 * @name Wl_Coupon_Editor_CouponEditorModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
