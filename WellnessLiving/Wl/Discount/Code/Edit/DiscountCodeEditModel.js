/**
 * Gets information about discount.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Discount_Code_Edit_DiscountCodeEditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Discount_Code_Edit_DiscountCodeEditModel_a_component
   * @property {number} id_purchase_item Type ID of the purchase item. One of {@link RsPurchaseItemSid} constants.
   * @property {string} k_id Primary key of the component. <p>Special Notes:</p> <ul>   <li>Zero means that all elements of this type are available.</li>   <li>     For `id_purchase_item`={@link RsPurchaseItemSid} it's class key.
   * @property {string} text_title Title of the component.
   */

  /**
   * List of components that are affected by this discount code.
   * Each element is an array containing:
   *
   * @get result
   * @type {Wl_Discount_Code_Edit_DiscountCodeEditModel_a_component[]}
   */
  this.a_component = undefined;

  /**
   * List of client types.
   *
   * `null` on an edit keeps the stored client types when {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.is_login_type} is not sent
   * either, and clears them when it is sent. `null` on a create gives no client types.
   *
   * @get result
   * @post post
   * @type {?string[]}
   */
  this.a_login_type = null;

  /**
   * List of client groups.
   *
   * `null` on an edit keeps the stored client groups when {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.is_login_type} is not sent
   * either, and clears them when it is sent. `null` on a create gives no client groups.
   *
   * @get result
   * @post post
   * @type {?string[]}
   */
  this.a_member_group = null;

  /**
   * Expiration date. `null` if discount code is never expires.
   *
   * When the date is not sent on an edit, the stored date is kept if
   * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.id_duration_type} is not sent either, and the date is empty otherwise. A create
   * without the date gives an empty date.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.dl_end = null;

  /**
   * Activation date.
   *
   * `null` on an edit keeps the stored date. `null` on a create leaves the date empty, which is refused.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.dl_start = null;

  /**
   * The first date of the service that the code applies to. Empty if it is not set.
   *
   * It limits the code only while {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.is_take_place_limit} is `true`, and is required then.
   * The date stays stored when the limit is turned off. `null` on an edit keeps the stored date. `null` on a create
   * leaves the date empty.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.dl_take_place_from = null;

  /**
   * The last date of the service that the code applies to. Empty if it is not set.
   *
   * It limits the code only while {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.is_take_place_limit} is `true`, and is required then,
   * not before {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.dl_take_place_from}. The date stays stored when the limit is turned off.
   * `null` on an edit keeps the stored date. `null` on a create leaves the date empty.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.dl_take_place_to = null;

  /**
   * Value of the percentage or fixed discount.
   *
   * `null` on an edit keeps the stored value, and is refused when {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.is_percent} changes
   * the kind of the discount. `null` on a create is `0.00`, which is refused.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.f_value = null;

  /**
   * Count of payments that the discount applies to, for the choice "Discount a set number of payments".
   *
   * Set only together with {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.is_auto_renew} on and
   * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.is_first_payment} off, from
   * DiscountCodePaymentRule::COUNT_MIN to DiscountCodePaymentRule::COUNT_MAX; other values are
   * refused. `null` on an edit keeps the stored count when neither of the two flags is sent, and clears it
   * otherwise (the flags of any other choice come with no count). `null` on a create means that the code has none.
   *
   * @get result
   * @post post
   * @type {?number}
   */
  this.i_discount_payment = null;

  /**
   * Count of calendar periods from `id_duration` before expiration.
   *
   * Required when {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.id_duration_type} is {@link RsDurationTypeSid}: `null` with
   * that type is refused. `null` on an edit keeps the stored count when
   * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.id_duration_type} is not sent either, and is `0` otherwise. `null` on a create is
   * `0`.
   *
   * @get result
   * @post post
   * @see RsDurationTypeSid
   * @type {number}
   */
  this.i_duration = 0;

  /**
   * Maximum count of usage. Zero means unlimited usage.
   *
   * `null` on an edit keeps the stored count. `null` on a create is `0`.
   *
   * @get result
   * @post post
   * @type {?number}
   */
  this.i_limit = null;

  /**
   * Calendar periods for discount code duration from {@link ADurationSid}. Zero if discount code is never expires.
   *
   * Required when `id_duration_type` is the type of a duration of calendar periods: `null` with that type is
   * refused. `null` on an edit keeps the stored period when `id_duration_type` is not sent either, and is `0`
   * otherwise. `null` on a create is `0`.
   *
   * @get result
   * @post post
   * @see ADurationSid
   * @type {number}
   */
  this.id_duration = 0;

  /**
   * Type of the discount code duration from {@link RsDurationTypeSid}.
   *
   * `null` on an edit keeps the stored type, and with it the stored `dl_end`, `i_duration` and `id_duration` that
   * are not sent. `null` on a create is `0`.
   *
   * @get result
   * @post post
   * @see RsDurationTypeSid
   * @type {number}
   */
  this.id_duration_type = 0;

  /**
   * `true` means discount code is active.
   * `false` means discount code is inactive.
   *
   * `null` on an edit keeps the stored value. `null` on a create is `false`.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_active = null;

  /**
   * `true` means membership will auto-renew at discounted rate.
   * `false` means membership will auto-renew at full rate.
   *
   * `null` on an edit keeps the stored value. `null` on a create is `false`.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_auto_renew = null;

  /**
   * `true` means discount code can reduce price of the gift cards.
   * `false` means discount code cannot reduce price of the gift cards.
   *
   * If {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.is_purchase_all} is `true` this fields does not matter.
   *
   * `null` on an edit keeps the stored value. `null` on a create is `false`.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_coupon = null;

  /**
   * `true` means discount code can be applied to first membership payment only.
   * `false` means discount code can be applied to all membership payments.
   *
   * `null` on an edit keeps the stored value. `null` on a create is `false`.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_first_payment = null;

  /**
   * `true` means that only selected client types or groups can use this discount code.
   * `false` means that all client types and groups can use this discount code.
   *
   * `null` on an edit is `true` when {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.a_login_type} or
   * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.a_member_group} is not empty, each list being the stored one when it is not sent,
   * and `false` otherwise. `null` on a create is `false`.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_login_type = null;

  /**
   * `true` if clients can use this discount code in online store,
   * `false` if discount code can be used only in point of sale.
   *
   * `null` on an edit keeps the stored value. `null` on a create is `false`.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_online = null;

  /**
   * `true` means discount value is percent from the purchase amount.
   * `false` means discount value is fixed sum from the purchase amount.
   *
   * `null` on an edit keeps the stored kind. An edit that changes the kind without
   * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.f_value} is refused. `null` on a create is `false`.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_percent = null;

  /**
   * `true` means discount can be applied to all products and purchase options.
   * `false` means discount can be applied only to the selected product and purchase options.
   *
   * `null` on an edit keeps the stored value. `null` on a create is `false`.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_purchase_all = null;

  /**
   * `true` means the code applies only to a class, an event, an appointment or an asset booking whose date is from
   * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.dl_take_place_from} to {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.dl_take_place_to}.
   * `false` means the date of the service does not matter.
   *
   * `null` on an edit keeps the stored value. `null` on a create is `false`.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_take_place_limit = null;

  /**
   * Business key.
   *
   * @get get
   * @post get
   * @put get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the discount code. Empty, if this is creation of a new code.
   *
   * @get get
   * @post get,result
   * @put get,result
   * @type {string}
   */
  this.k_discount_code = "";

  /**
   * List of product and purchase options that are effected with this discount code.
   * Each element has the next format: `id_purchase_item`:`k_id`, where `id_purchase_item` -
   * one of {@link RsPurchaseItemSid}, `k_id` is key of certain purchase item.
   *
   *
   * `null` on an edit keeps the stored components. `null` on a create gives no components.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.s_component = null;

  /**
   * Discount code that can be used during purchase.
   * At most `CODE_LENGTH` characters.
   *
   * `null` on an edit keeps the stored code. `null` on a create leaves the code empty, which is refused.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_code = null;

  /**
   * Description of the discount code.
   * At most `DESCRIPTION_LENGTH` characters.
   *
   * `null` on an edit keeps the stored description. `null` on a create gives an empty description.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_description = null;

  /**
   * Name of the discount code.
   * At most `TITLE_LENGTH` characters.
   *
   * `null` on an edit keeps the stored name. `null` on a create leaves the name empty, which is refused.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Discount_Code_Edit_DiscountCodeEditModel);

/**
 * @inheritDoc
 */
Wl_Discount_Code_Edit_DiscountCodeEditModel.prototype.config=function()
{
  return {"a_field":{"a_component":{"get":{"result":true}},"a_login_type":{"get":{"result":true},"post":{"post":true}},"a_member_group":{"get":{"result":true},"post":{"post":true}},"dl_end":{"get":{"result":true},"post":{"post":true}},"dl_start":{"get":{"result":true},"post":{"post":true}},"dl_take_place_from":{"get":{"result":true},"post":{"post":true}},"dl_take_place_to":{"get":{"result":true},"post":{"post":true}},"f_value":{"get":{"result":true},"post":{"post":true}},"i_discount_payment":{"get":{"result":true},"post":{"post":true}},"i_duration":{"get":{"result":true},"post":{"post":true}},"i_limit":{"get":{"result":true},"post":{"post":true}},"id_duration":{"get":{"result":true},"post":{"post":true}},"id_duration_type":{"get":{"result":true},"post":{"post":true}},"is_active":{"get":{"result":true},"post":{"post":true}},"is_auto_renew":{"get":{"result":true},"post":{"post":true}},"is_coupon":{"get":{"result":true},"post":{"post":true}},"is_first_payment":{"get":{"result":true},"post":{"post":true}},"is_login_type":{"get":{"result":true},"post":{"post":true}},"is_online":{"get":{"result":true},"post":{"post":true}},"is_percent":{"get":{"result":true},"post":{"post":true}},"is_purchase_all":{"get":{"result":true},"post":{"post":true}},"is_take_place_limit":{"get":{"result":true},"post":{"post":true}},"k_business":{"get":{"get":true},"post":{"get":true},"put":{"get":true}},"k_discount_code":{"get":{"get":true},"post":{"get":true,"result":true},"put":{"get":true,"result":true}},"s_component":{"get":{"result":true},"post":{"post":true}},"text_code":{"get":{"result":true},"post":{"post":true}},"text_description":{"get":{"result":true},"post":{"post":true}},"text_title":{"get":{"result":true},"post":{"post":true}}}};
};

/**
 * Gets information about discount.
 *
 * Used to load the discount code editor form. Returns the full configuration of an existing discount
 * code so the staff member can review or modify it: value, date range, usage limit, which items it
 * applies to, client type restrictions, and whether it is currently active.
 *
 * @function
 * @name Wl_Discount_Code_Edit_DiscountCodeEditModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves information about discount code or create new.
 *
 * Used to create a new discount code or update an existing one from the backend editor. Pass no
 * discount code key to create; pass an existing key to update. Returns the key of the saved code.
 *
 * An update keeps the stored value of each field that is not sent, and a create gives such a field the default of
 * a new discount code. Two groups of fields go together on an update. When
 * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.id_duration_type} is not sent, the stored type is kept together with the stored
 * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.dl_end}, {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.i_duration} and
 * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.id_duration} that are not sent; when it is sent, the duration and the period that
 * are not sent are `0` and the end date that is not sent is empty. When {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.is_login_type}
 * is not sent, the stored {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.a_login_type} and
 * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.a_member_group} that are not sent are kept, and the limit by the client types and
 * groups is on when either list is not empty; when it is sent, a list that is not sent is empty. When
 * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.s_component} is not sent, the stored {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.a_service_bundle}
 * is kept if it is not sent; when it is sent, the bundles that are not sent are empty.
 *
 * Refused: {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.id_duration_type} {@link RsDurationTypeSid} without
 * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.i_duration} or {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.id_duration}; an update that changes
 * {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.is_percent} without {@link Wl_Discount_Code_Edit_DiscountCodeEditModel.f_value}.
 *
 * @function
 * @name Wl_Discount_Code_Edit_DiscountCodeEditModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */

/**
 * Duplicates an existing discount code.
 *
 * Used in the backend when a staff member wants to create a similar discount code without re-entering
 * all settings manually. Creates an exact copy with a new unique code string.
 *
 * @function
 * @name Wl_Discount_Code_Edit_DiscountCodeEditModel.put
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.put()
 */
