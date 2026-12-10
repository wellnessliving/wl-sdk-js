/**
 * Gets list of coupons.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Coupon_CouponList_ListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,is_franchise,is_frontend,is_inactive_include";

  /**
   * @typedef {{}} Wl_Coupon_CouponList_ListModel_a_coupon_a_amount
   * @property {string} k_coupon_amount The key of the amount.
   * @property {string} m_amount The amount.
   */

  /**
   * @typedef {{}} Wl_Coupon_CouponList_ListModel_a_coupon_a_component
   * @property {string} f_discount The discount on the item: a percent when `is_percent` is `true`, an amount of money otherwise.
   * @property {number} i_quantity The quantity of the item in the gift card.
   * @property {number} id_purchase_item The type of the item. One of {@link RsPurchaseItemSid} constants.
   * @property {boolean} is_percent `true` if `f_discount` is a percent, `false` if it is an amount of money.
   * @property {string} k_id The key of the item: of the class or the event, of the product option, or of the purchase option, depending on `id_purchase_item`.
   * @property {string} text_title The title of the item, as the store shows it.
   */

  /**
   * @typedef {{}} Wl_Coupon_CouponList_ListModel_a_coupon
   * @property {Wl_Coupon_CouponList_ListModel_a_coupon_a_amount} a_amount The amounts that a client chooses from when buying a gift card of the type {@link Wl_Coupon_TypeSid}, sorted by the amount, the smallest first. An empty list when the gift card has no amounts. Every element has the following keys:
   * @property {Wl_Coupon_CouponList_ListModel_a_coupon_a_component} a_component The items included in a gift card of the type {@link Wl_Coupon_TypeSid}: the classes and events first, then the products, then the purchase options. An empty list for a gift card of another type. Every element has the following keys:
   * @property {string[]} a_login_type The keys of the client types that may buy the gift card when `id_restriction` is {@link Wl_Coupon_PurchaseRestrictionSid}.
   * @property {string[]} a_member_group The keys of the client groups that may buy the gift card when `id_restriction` is {@link Wl_Coupon_PurchaseRestrictionSid}.
   * @property {string[]} a_shop_category The keys of the store categories of the gift card.
   * @property {?string} dl_expire The local date when the gift card expires. `null` if the date is not set.
   * @property {?string} dl_start The local date when the gift card starts. `null` if the date is not set.
   * @property {number} i_duration The number of the periods of `id_duration` during which the gift card is active.
   * @property {number} id_activation How the start date of the gift card is set. One of {@link Wl_Coupon_Edit_ActivationSid} constants.
   * @property {number} id_duration The period of `i_duration`. One of {@link ADurationSid} constants.
   * @property {number} id_duration_type How the duration of the gift card is set. One of {@link Wl_Coupon_Edit_DurationTypeSid} constants.
   * @property {number} id_restriction Who may buy the gift card. One of {@link Wl_Coupon_PurchaseRestrictionSid} constants.
   * @property {number} id_type The type of coupon. One of {@link Wl_Coupon_TypeSid} constants.
   * @property {boolean} is_active `true` if the gift card is active, `false` if it is disabled.
   * @property {boolean} is_custom `true` if a client may enter a custom amount for the gift card, `false` if the amount is chosen from `a_amount`.
   * @property {boolean} is_online_sell `true` if clients may buy the gift card online, `false` if only staff members sell it.
   * @property {string} k_business The key of the business of the gift card.
   * @property {string} k_coupon The gift card key.
   * @property {string} m_price The price of the gift card.
   * @property {string} text_advertisement The message to the recipient of the gift card. An empty string if it is not set.
   * @property {string} text_description The description of the gift card. An empty string if it is not set.
   * @property {string} text_title The title of the gift card.
   */

  /**
   * A list of gift cards. The keys in brackets are returned only when {@link Wl_Coupon_CouponList_ListModel.is_setup} is `true`: they
   * are the setup of the gift card. Every element has the following keys:
   *
   * @get result
   * @type {Wl_Coupon_CouponList_ListModel_a_coupon[]}
   */
  this.a_coupon = undefined;

  /**
   * @typedef {{}} Wl_Coupon_CouponList_ListModel_a_image
   * @property {number} i_height The height of the original image, in pixels.
   * @property {number} i_width The width of the original image, in pixels.
   * @property {string} url_view The URL of the original image.
   */

  /**
   * The gift card images of the business. They belong to the business, not to one gift card: they are the
   * original images, in the order in which the Gift Cards page of the business shows them. An empty list when
   * {@link Wl_Coupon_CouponList_ListModel.is_setup} is `false`. Every element has the following keys:
   *
   * @get result
   * @type {Wl_Coupon_CouponList_ListModel_a_image[]}
   */
  this.a_image = undefined;

  /**
   * Whether to return franchisee-created coupons (if business is franchisor).
   * `true` to include franchisee-created coupons.
   *
   * @get get
   * @type {boolean}
   */
  this.is_franchise = false;

  /**
   * `true` to get only gift cards available for current user; `false` to get all gift cards.
   *
   * @get get
   * @type {boolean}
   */
  this.is_frontend = false;

  /**
   * A flag to include disabled items in the query result
   *
   * @get get
   * @type {boolean}
   */
  this.is_inactive_include = false;

  /**
   * `true` to add the setup of each gift card to {@link Wl_Coupon_CouponList_ListModel.a_coupon} and to return the gift card images of
   * the business in {@link Wl_Coupon_CouponList_ListModel.a_image}. `false` to return the list without them.
   *
   * For staff members only: `true` is refused together with {@link Wl_Coupon_CouponList_ListModel.is_frontend} and with
   * {@link Wl_Coupon_CouponList_ListModel.is_franchise}, and needs the privilege to manage the gift cards of the business and an account
   * of the business that includes gift cards.
   *
   * @get get
   * @type {boolean}
   */
  this.is_setup = false;

  /**
   * The business key to retrieve a list of all the gift cards in a business.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Coupon_CouponList_ListModel);

/**
 * @inheritDoc
 */
Wl_Coupon_CouponList_ListModel.prototype.config=function()
{
  return {"a_field":{"a_coupon":{"get":{"result":true}},"a_image":{"get":{"result":true}},"is_franchise":{"get":{"get":true}},"is_frontend":{"get":{"get":true}},"is_inactive_include":{"get":{"get":true}},"is_setup":{"get":{"get":true}},"k_business":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Coupon_CouponList_ListModel.instanceGet
 * @param {string} k_business The business key to retrieve a list of all the gift cards in a business.
 * @param {boolean} is_franchise Whether to return franchisee-created coupons (if business is franchisor). `true` to include franchisee-created coupons.
 * @param {boolean} is_frontend `true` to get only gift cards available for current user; `false` to get all gift cards.
 * @param {boolean} is_inactive_include A flag to include disabled items in the query result
 * @returns {Wl_Coupon_CouponList_ListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Gets list of coupons.
 *
 * Used to populate the gift card picker in the store and booking flows. Returns all gift card types
 * offered by the business. In franchise mode, gift cards from all franchise locations are included.
 * With `is_setup`, also returns the setup of each gift card and the gift card images of the business, as the
 * Gift Cards page of the backend shows them.
 *
 * @function
 * @name Wl_Coupon_CouponList_ListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
