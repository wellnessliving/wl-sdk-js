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
   * An empty string is an empty list: the post of a form of a page drops an empty array.
   *
   * @get result
   * @post post
   * @type {string[]|string|?*}
   */
  this.a_amount = undefined;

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
   * An empty string is an empty list: the post of a form of a page drops an empty array.
   *
   * @get result
   * @post post
   * @type {?Wl_Coupon_Editor_CouponEditorModel_a_component}
   */
  this.a_component = null;

  /**
   * @typedef {{}} Wl_Coupon_Editor_CouponEditorModel_a_component_list
   * @property {number} id_purchase_item The kind of the item. One of {@link RsPurchaseItemSid} constants: an event ({@link RsPurchaseItemSid}), a product ({@link RsPurchaseItemSid}) or a purchase option ({@link RsPurchaseItemSid}).
   * @property {boolean} is_active `true` if the item is active, `false` if it is an inactive item of the Gift Card.
   * @property {string} k_id The key of the item: the key of the event, of the option of the product, or of the purchase option.
   * @property {string} m_price The price of one item in the currency of the business, for example `25.00`.
   * @property {string} text_title The title of the item, plain text: an event has its dates in it.
   */

  /**
   * The items that may be included in a Gift Card of the type {@link Wl_Coupon_TypeSid}, to pick from: the events,
   * the products and the purchase options of the business that the old page offers, and the items of the Gift Card
   * among them. An empty list for the other types. Each item has the following structure:
   *
   * @get result
   * @type {Wl_Coupon_Editor_CouponEditorModel_a_component_list[]}
   */
  this.a_component_list = undefined;

  /**
   * Keys of the franchise regions where the Gift Card is sold.
   *
   *
   * Only a Gift Card of a franchise has regions: `null` in the result when the regions are not available for the
   * Gift Card. A franchisee may not change them: a list that differs from the saved one is refused then.
   *
   * `null` if it is not sent: the saved regions are kept.
   * An empty string is an empty list: the post of a form of a page drops an empty array.
   *
   * @get result
   * @post post
   * @type {string[]|string|?*}
   */
  this.a_franchise_region = undefined;

  /**
   * @typedef {{}} Wl_Coupon_Editor_CouponEditorModel_a_image
   * @property {number} i_index The index of the image in its ID for the image upload control, `<k_coupon>-<index>`. It is not the place of the image in the order.
   * @property {string} s_link The link of the image on the drive, for example `wl.coupon.image::123-0`.
   * @property {string} url_thumbnail The URL of the thumbnail of the image.
   */

  /**
   * The images of the Gift Card that a client chooses from, in their order. The first one is the default image.
   *
   * An empty list for a new Gift Card. A Gift Card whose images were never changed shows the old gallery of the business,
   * which all its Gift Cards shared.  Each image has the following structure:
   *
   * @get result
   * @type {Wl_Coupon_Editor_CouponEditorModel_a_image[]}
   */
  this.a_image = undefined;

  /**
   * The commands of the image upload controls of the images, applied after the Gift Card is saved.
   *
   * Keys are the indexes of the images (`i_index` of {@link Wl_Coupon_Editor_CouponEditorModel.a_image}, or a new index), values are the
   * commands of the image upload control (`delete`, `upload 0 0 200 122 0`). For a new Gift Card with
   * {@link Wl_Coupon_Editor_CouponEditorModel.k_coupon_source}, the image number `n` of the source has the index `n`. A key is smaller than the
   * last taken index plus seven, so the list is bounded. A
   * command is 56 characters at most: `copy`, `delete`, `save`, or `upload` with five whole numbers (the left, the
   * top, the width, the height and the turn of the crop). 
   * An empty command leaves the image as it is.
   *
   * `null` if it is not sent: the images stay as they are.
   *
   * @post post
   * @type {?string[]}
   */
  this.a_image_command = null;

  /**
   * The errors of the images that could not be written after the Gift Card was saved, plain text. The Gift Card is
   * saved anyway.  The page shows these errors. An empty list if every image is written.
   *
   * @post result
   * @type {string[]}
   */
  this.a_image_error = undefined;

  /**
   * The order of the images: the indexes of all the images that the Gift Card has after the commands of
   * {@link Wl_Coupon_Editor_CouponEditorModel.a_image_command}, the new ones too. The first one is the default image.
   *
   * `null` if it is not sent: the order is kept, and new images go to the end.
   * An empty string is an empty list: the post of a form of a page drops an empty array.
   *
   * @post post
   * @type {?number[]|string|?*}
   */
  this.a_image_order = null;

  /**
   * Keys of the login types that may buy the Gift Card. An empty list if any login type may buy it.
   *
   *
   * `null` if it is not sent: the saved list is kept.
   * An empty string is an empty list: the post of a form of a page drops an empty array.
   *
   * @get result
   * @post post
   * @type {string[]|string|?*}
   */
  this.a_login_type = undefined;

  /**
   * @typedef {{}} Wl_Coupon_Editor_CouponEditorModel_a_login_type_list
   * @property {number} id_client_type The kind of the clients of the type. One of {@link Wl_Login_Type_ClientTypeSid} constants.
   * @property {string} k_login_type Key of the type.
   * @property {string} text_title Title of the type, plain text.
   */

  /**
   * The client types that may be picked to buy the Gift Card: the active types of the business, the ones of the
   * clients, the members and the prospects together, in the order of their priority, from the highest. Each type has
   * the following structure:
   *
   * @get result
   * @type {Wl_Coupon_Editor_CouponEditorModel_a_login_type_list[]}
   */
  this.a_login_type_list = undefined;

  /**
   * Keys of the client groups that may buy the Gift Card. An empty list if any client may buy it.
   *
   *
   * `null` if it is not sent: the saved list is kept.
   * An empty string is an empty list: the post of a form of a page drops an empty array.
   *
   * @get result
   * @post post
   * @type {string[]|string|?*}
   */
  this.a_member_group = undefined;

  /**
   * @typedef {{}} Wl_Coupon_Editor_CouponEditorModel_a_member_group_list
   * @property {string} k_member_group Key of the group.
   * @property {string} text_title Title of the group, plain text.
   */

  /**
   * The client groups that may be picked to buy the Gift Card: the groups of the business. Each group has the
   * following structure:
   *
   * @get result
   * @type {Wl_Coupon_Editor_CouponEditorModel_a_member_group_list[]}
   */
  this.a_member_group_list = undefined;

  /**
   * @typedef {{}} Wl_Coupon_Editor_CouponEditorModel_a_region_list
   * @property {string} k_franchise_region Key of the region.
   * @property {string} text_title Title of the region, plain text.
   */

  /**
   * The franchise regions that the Gift Card may be sold in, to pick from, in the order of their titles; an empty
   * list when the regions are not available for the Gift Card ({@link Wl_Coupon_Editor_CouponEditorModel.has_region}). Each region
   * has the following structure:
   *
   * @get result
   * @type {Wl_Coupon_Editor_CouponEditorModel_a_region_list[]}
   */
  this.a_region_list = undefined;

  /**
   * Keys of the store categories where the Gift Card is shown.
   *
   *
   * A Gift Card of the type {@link Wl_Coupon_TypeSid} has no categories: `null` in the result for it, and refused when
   * sent for it.
   *
   * `null` if it is not sent: the saved list is kept.
   * An empty string is an empty list: the post of a form of a page drops an empty array.
   *
   * @get result
   * @post post
   * @type {string[]|string|?*}
   */
  this.a_shop_category = undefined;

  /**
   * @typedef {{}} Wl_Coupon_Editor_CouponEditorModel_a_shop_category_list
   * @property {string} k_shop_category Key of the category.
   * @property {string} text_title Title of the category, plain text.
   */

  /**
   * The store categories that the Gift Card may be shown in, to pick from, in the order of the store: the active
   * categories of the business. An empty list for a Gift Card of the type {@link Wl_Coupon_TypeSid}, which is not sold in
   * the store. Each category has the following structure:
   *
   * @get result
   * @type {Wl_Coupon_Editor_CouponEditorModel_a_shop_category_list[]}
   */
  this.a_shop_category_list = undefined;

  /**
   * @typedef {{}} Wl_Coupon_Editor_CouponEditorModel_a_tag
   * @property {boolean} is_primary `true` if this is the primary revenue category of the Gift Card. At most one of them is primary.
   * @property {string} k_tag Key of the revenue category.
   */

  /**
   * The revenue categories of the Gift Card. Each of them has the following structure: 
   *
   * `null` if it is not sent: the saved list is kept.
   * An empty string is an empty list: the post of a form of a page drops an empty array.
   *
   * @get result
   * @post post
   * @type {?Wl_Coupon_Editor_CouponEditorModel_a_tag}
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
   * `true` if the franchise regions are available for the Gift Card and the business: the business is in a
   * franchise, and the page shows the regional access.
   *
   * @get result
   * @type {boolean}
   */
  this.has_region = undefined;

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
   * `true` if the Gift Card was ever purchased: it cannot be removed, and the page hides its Delete. `false` for a
   * new Gift Card.
   *
   * @get result
   * @type {boolean}
   */
  this.is_purchased = undefined;

  /**
   * `true` if the business may not change the franchise regions of the Gift Card: a franchisee sees them only.
   *
   * @get result
   * @type {boolean}
   */
  this.is_region_readonly = true;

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
   * Key of the Gift Card that the new one is a copy of (Duplicate): the new Gift Card gets its images and their order.
   *  It is a Gift Card of the same business that is not removed. The other
   * settings are not copied from it: they come with the request.
   *
   * `null` if the Gift Card is not a copy, always for a saved Gift Card.
   *
   * @post post
   * @type {?string}
   */
  this.k_coupon_source = null;

  /**
   * The title of the Gift Card, at most 127 characters. It must not be empty.
   *
   * `null` if it is not sent: the saved title is kept.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  /**
   * The link of the Gift Card in the online store (the product details link). An empty string for a new Gift Card
   * and for a Gift Card of the type {@link Wl_Coupon_TypeSid}, which the page shows no link for.
   *
   * @get result
   * @type {string}
   */
  this.url_details = undefined;

  /**
   * The address of the old setup page of the Gift Card while the new one is switched off for the business: the new
   * page sends staff there. An empty string while the new page is on.
   *
   * @get result
   * @type {string}
   */
  this.url_legacy = undefined;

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
  return {"a_field":{"a_amount":{"get":{"result":true},"post":{"post":true}},"a_component":{"get":{"result":true},"post":{"post":true}},"a_component_list":{"get":{"result":true}},"a_franchise_region":{"get":{"result":true},"post":{"post":true}},"a_image":{"get":{"result":true}},"a_image_command":{"post":{"post":true}},"a_image_error":{"post":{"result":true}},"a_image_order":{"post":{"post":true}},"a_login_type":{"get":{"result":true},"post":{"post":true}},"a_login_type_list":{"get":{"result":true}},"a_member_group":{"get":{"result":true},"post":{"post":true}},"a_member_group_list":{"get":{"result":true}},"a_region_list":{"get":{"result":true}},"a_shop_category":{"get":{"result":true},"post":{"post":true}},"a_shop_category_list":{"get":{"result":true}},"a_tag":{"get":{"result":true},"post":{"post":true}},"dl_expire":{"get":{"result":true},"post":{"post":true}},"dl_start":{"get":{"result":true},"post":{"post":true}},"has_region":{"get":{"result":true}},"i_duration":{"get":{"result":true},"post":{"post":true}},"id_activation":{"get":{"result":true},"post":{"post":true}},"id_duration":{"get":{"result":true},"post":{"post":true}},"id_duration_type":{"get":{"result":true},"post":{"post":true}},"id_restriction":{"get":{"result":true},"post":{"post":true}},"id_type":{"get":{"get":true,"result":true},"post":{"get":true}},"is_active":{"get":{"result":true},"post":{"post":true}},"is_custom":{"get":{"result":true},"post":{"post":true}},"is_online_sell":{"get":{"result":true},"post":{"post":true}},"is_purchased":{"get":{"result":true}},"is_region_readonly":{"get":{"result":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"k_coupon":{"get":{"get":true},"post":{"get":true}},"k_coupon_save":{"post":{"result":true}},"k_coupon_source":{"post":{"post":true}},"text_title":{"get":{"result":true},"post":{"post":true}},"url_details":{"get":{"result":true}},"url_legacy":{"get":{"result":true}},"xml_advertisement":{"get":{"result":true},"post":{"post":true}},"xml_description":{"get":{"result":true},"post":{"post":true}}}};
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
