/**
 * Retrieves an information about current sale item.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Catalog_CatalogList_ElementModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "id_sale,k_id,k_shop_product_option,k_location,dl_client_prorate,k_business,is_backend,uid_customer";

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_age_restriction
   * @property {number} i_age_from Minimum age for service (years part).
   * @property {number} i_age_from_month Minimum age for service (months part).
   * @property {number} i_age_from_year Minimum age for service (years part).
   * @property {number} i_age_to Maximum age for service (years part).
   * @property {number} i_age_to_month Maximum age for service (months part).
   * @property {number} i_age_to_year Maximum age for service (years part).
   * @property {boolean} is_age_public Is service public even if user does not meet age requirements or not?
   * @property {boolean} is_month_enabled Whether months are enabled for age restrictions.
   */

  /**
   * The age restriction configuration.
   *
   * Age restrictions for an item apply when they're configured for a specific item and the API is requested from the backend
   * or when age restriction are public. `null` if age restrictions are not set for the item.
   *
   * @get result
   * @post result
   * @type {?Wl_Catalog_CatalogList_ElementModel_a_age_restriction}
   */
  this.a_age_restriction = null;

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_data_a_component
   * @property {number} id_program Program ID. One of {@link RsProgramSid} ID's. Only applies to promotions.
   * @property {number} id_purchase_item Purchase item ID. One of {@link RsPurchaseItemSid} ID's.
   * @property {?number} id_sale Sale ID. One of {@link RsSaleSid} ID's.
   * @property {string} k_id The identifier of the item.
   * @property {string} text_title The title of the item.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_data_a_staff
   * @property {string} k_staff **DEPRECATED** Legacy staff key. Use `uid_staff` instead.
   * @property {string} text_family Staff last name.
   * @property {string} text_staff Staff display name.
   * @property {string} uid_staff Staff user key.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_data_a_visit_limit
   * @property {string} dt_from The local date from which the restriction is counted, in MySQL format. Empty if it is not set.
   * @property {number} i_limit The number of visits every `i_period`. Minutes where `id_limit_unit` counts time.
   * @property {number} i_period The number of periods of `id_period` in one period of the restriction.
   * @property {number} i_roll_over_cap The limit of the rolled-over visits. Minutes where `id_limit_unit` counts time.
   * @property {number} i_roll_over_expire The number of periods of `id_roll_over_expire` after which the rolled-over visits expire.
   * @property {number} id_limit_cycle The type of the cycle of the restriction. One of {@link Wl_Promotion_Edit_Limit_Cycle_Sid} constants.
   * @property {number} id_limit_unit The unit of the restriction (WL-97026), one of {@link Wl_Promotion_Restriction_LimitUnitEnum} constants: {@link Wl_Promotion_Restriction_LimitUnitEnum} where it counts visits, {@link Wl_Promotion_Restriction_LimitUnitEnum} or {@link Wl_Promotion_Restriction_LimitUnitEnum} where it counts time (the unit in which its limit is set; `i_limit` and `i_roll_over_cap` are minutes in both).
   * @property {number} id_period The period of the restriction. One of {@link ADurationSid} constants.
   * @property {number} id_roll_over_expire The period of `i_roll_over_expire`. One of {@link ADurationSid} constants, `0` if it is not set.
   * @property {boolean} is_reconcile_visit `true` if the unpaid visits are paid off when the restriction resets, `false` otherwise.
   * @property {boolean} is_roll_over_expire `true` if the rolled-over visits expire, `false` otherwise.
   * @property {boolean} is_roll_over_renew `true` if the visits are rolled over upon auto-renew, `false` otherwise.
   * @property {boolean} is_rollup `true` if the visits left are rolled over to the next period, `false` otherwise.
   * @property {boolean} is_visit_conversion `true` if the visits left can be used after the purchase option expires, `false` otherwise.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_data_a_tickets
   * @property {string} k_ticket_option Globally unique identifier of the ticket option.
   * @property {string} m_price One ticket price.
   * @property {string} text_title Ticket option name.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_data
   * @property {Wl_Catalog_CatalogList_ElementModel_a_data_a_component} a_component This applies only for coupons. Coupon components information. Each element will contain the following keys:
   * @property {number[]} a_service_access Access to services for a purchase option. Keys are one of the {@link Wl_Service_ServiceSid} constants, values are one of the {@link AFlagSid} constants. Set only for relevant purchase option service category. {@link AFlagSid} access to some services. {@link AFlagSid} no access to services. It can be set only for classes and events. {@link AFlagSid} access to all services. It can be set only for classes and events. For purchase options with appointments and assets service category status is always {@link AFlagSid}.
   * @property {Wl_Catalog_CatalogList_ElementModel_a_data_a_staff} a_staff This applies to enrollment/event items. Staff list for class periods. Each element contains:
   * @property {Wl_Catalog_CatalogList_ElementModel_a_data_a_tickets} a_tickets List of ticket options available for booking the event. Empty if the item is not a ticketed event.  Each element contains the following keys:
   * @property {Wl_Catalog_CatalogList_ElementModel_a_data_a_visit_limit} a_visit_limit This applies to purchase options. The attendance restrictions of the purchase option, an empty array if it has none. Each element contains the following keys:
   * @property {?string} dl_expire Expiration date, local date in MySQL format. Example: `2027-02-01`. For a coupon: the expiration date of the coupon, `null` if the coupon has no expiration date. For a purchase option: the fixed expiration date. Set only when the duration type is a fixed date (`sid_duration_type` is `date`, see {@link RsDurationTypeSid}), `null` otherwise.
   * @property {string} dl_now Current date, local date in MySQL format.
   * @property {string} dl_start Date to activate the coupon on, local date in MySQL format.   When `id_activation`=FIXED, this field contains a custom date to activate the coupon on, local date in MySQL format.
   * @property {number} i_duration Number of periods the coupon is active. Type of a period is specified by `id_duration`.
   * @property {number} id_activation Type of a coupon activation date specification. One of {@link Wl_Coupon_Edit_ActivationSid} constants.
   * @property {number} id_duration Duration of a period. A constant from {@link ADurationSid}.
   * @property {number} id_duration_type A way to specify a duration. One of {@link Wl_Coupon_Edit_DurationTypeSid} constants.
   * @property {boolean} is_price_breakdown Whether to display individual prices for each item in the package.
   * @property {boolean} is_renew_public This applies only for promotions. `true` - clients can set promotion auto-renew. `false` - clients can't set promotion auto-renew.
   * @property {boolean} is_ticket This applies to enrollment/event items. `true` if the item is a ticketed event, `false` otherwise.
   */

  /**
   * Additional information specific for the item.
   *
   * The structure may be different depending on the item category.
   *
   *
   * Consider the following examples:
   * * For a product, this contains inventory information.
   * * For a gift card, this contains possible amounts.
   * * For a session pass/membership/package, this contains information about start and stop dates.
   *
   * @get result
   * @post result
   * @type {Wl_Catalog_CatalogList_ElementModel_a_data}
   */
  this.a_data = undefined;

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_discount_code
   * @property {string} f_amount The fixed amount of the discount.
   * @property {string} f_percent The percentage amount of the discount.
   * @property {number} i_limit Limitation.
   * @property {string} k_discount_code The discount code key.
   * @property {string} s_discount_code The discount code value.
   */

  /**
   * Information about the discount code:
   *
   * @get get
   * @post get
   * @type {Wl_Catalog_CatalogList_ElementModel_a_discount_code}
   */
  this.a_discount_code = undefined;

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_guest_pass
   * @property {?number} i_limit Number of times guest pass can be used per period. `null` for unlimited guest pass.
   * @property {?number} i_limit_daily Number of times guest pass can be used per day. `null` for limited guest pass.
   * @property {?number} i_period Number of periods after which guest pass limits are reset. `null` for unlimited guest pass.
   * @property {number} id_period Period type by which guest pass limits are reset. One of the {@link ADurationSid} constants. `null` for unlimited guest pass.
   * @property {?number} id_reset_type Type by which guest pass limits are reset. One of {@link Wl_Promotion_Guest_Pass_GuestPassResetTypeSid} constants.     `null` for unlimited guest pass.
   * @property {string} k_promotion_guest Guest pass promotion key.
   * @property {string} text_limit Formatted guest pass limits.
   * @property {string} text_title Guest pass promotion title.
   */

  /**
   * Information about promotion guest pass. Empty array if promotion does not have guest pass or
   * guest pass is not enabled.
   *
   * @get result
   * @post result
   * @type {Wl_Catalog_CatalogList_ElementModel_a_guest_pass}
   */
  this.a_guest_pass = undefined;

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_image
   * @property {number} i_height The height in pixels.
   * @property {number} i_width The width in pixels.
   * @property {boolean} is_empty `true` - the item has no image (in this case, ignore the other keys of this array). `false` - the item has an image.
   * @property {string} s_url The image URL.
   */

  /**
   * Image information:
   *
   * @deprecated This property is deprecated as it does not support multiple images.
 Use {@link Wl_Catalog_CatalogList_ElementModel.a_image_list} instead.
   * @get result
   * @post result
   * @type {Wl_Catalog_CatalogList_ElementModel_a_image}
   */
  this.a_image = undefined;

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_image_list
   * @property {number} i_height The height in pixels.
   * @property {number} i_width The width in pixels.
   * @property {boolean} is_empty `true` - the item has no image (in this case, ignore the other keys of this array). `false` - the item has an image.
   * @property {string} s_url The image URL.
   */

  /**
   * List of images.
   *
   * Keys are index and each element has the same structure as {@link Wl_Catalog_CatalogList_ElementModel.a_image} field.
   *
   * @get result
   * @post result
   * @type {Wl_Catalog_CatalogList_ElementModel_a_image_list[]}
   */
  this.a_image_list = undefined;

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_installment_template
   * @property {number} i_count The number of payments.
   * @property {number} i_period The number of periods specified by `id_period` between individual payments.
   * @property {number} id_duration The duration of a single period. One of the {@link ADurationSid} constants.
   * @property {string} k_currency The payment currency Key.
   * @property {string} k_pay_installment_template The key of the installment plan template.
   * @property {string} m_amount The amount of the installment plan.
   * @property {string} s_duration The title of the installment plan.
   */

  /**
   * A list of installment plans. Each element has the following next keys:
   *
   * @get result
   * @post result
   * @type {Wl_Catalog_CatalogList_ElementModel_a_installment_template[]}
   */
  this.a_installment_template = undefined;

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_item_a_data_a_component
   * @property {number} id_program Program ID. One of {@link RsProgramSid} ID's. Only applies to promotions.
   * @property {number} id_purchase_item Purchase item ID. One of {@link RsPurchaseItemSid} ID's.
   * @property {?number} id_sale Sale ID. One of {@link RsSaleSid} ID's.
   * @property {string} k_id The identifier of the item.
   * @property {string} text_title The title of the item.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_item_a_data_a_staff
   * @property {string} k_staff **DEPRECATED** Legacy staff key. Use `uid_staff` instead.
   * @property {string} text_family Staff last name.
   * @property {string} text_staff Staff display name.
   * @property {string} uid_staff Staff user key.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_item_a_data_a_visit_limit
   * @property {string} dt_from The local date from which the restriction is counted, in MySQL format. Empty if it is not set.
   * @property {number} i_limit The number of visits every `i_period`. Minutes where `id_limit_unit` counts time.
   * @property {number} i_period The number of periods of `id_period` in one period of the restriction.
   * @property {number} i_roll_over_cap The limit of the rolled-over visits. Minutes where `id_limit_unit` counts time.
   * @property {number} i_roll_over_expire The number of periods of `id_roll_over_expire` after which the rolled-over visits expire.
   * @property {number} id_limit_cycle The type of the cycle of the restriction. One of {@link Wl_Promotion_Edit_Limit_Cycle_Sid} constants.
   * @property {number} id_limit_unit The unit of the restriction (WL-97026), one of {@link Wl_Promotion_Restriction_LimitUnitEnum} constants: {@link Wl_Promotion_Restriction_LimitUnitEnum} where it counts visits, {@link Wl_Promotion_Restriction_LimitUnitEnum} or {@link Wl_Promotion_Restriction_LimitUnitEnum} where it counts time (the unit in which its limit is set; `i_limit` and `i_roll_over_cap` are minutes in both).
   * @property {number} id_period The period of the restriction. One of {@link ADurationSid} constants.
   * @property {number} id_roll_over_expire The period of `i_roll_over_expire`. One of {@link ADurationSid} constants, `0` if it is not set.
   * @property {boolean} is_reconcile_visit `true` if the unpaid visits are paid off when the restriction resets, `false` otherwise.
   * @property {boolean} is_roll_over_expire `true` if the rolled-over visits expire, `false` otherwise.
   * @property {boolean} is_roll_over_renew `true` if the visits are rolled over upon auto-renew, `false` otherwise.
   * @property {boolean} is_rollup `true` if the visits left are rolled over to the next period, `false` otherwise.
   * @property {boolean} is_visit_conversion `true` if the visits left can be used after the purchase option expires, `false` otherwise.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_item_a_data_a_tickets
   * @property {string} k_ticket_option Globally unique identifier of the ticket option.
   * @property {string} m_price One ticket price.
   * @property {string} text_title Ticket option name.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_item_a_data
   * @property {Wl_Catalog_CatalogList_ElementModel_a_item_a_data_a_component} a_component This applies only for coupons. Coupon components information. Each element will contain the following keys:
   * @property {number[]} a_service_access Access to services for a purchase option. Keys are one of the {@link Wl_Service_ServiceSid} constants, values are one of the {@link AFlagSid} constants. Set only for relevant purchase option service category. {@link AFlagSid} access to some services. {@link AFlagSid} no access to services. It can be set only for classes and events. {@link AFlagSid} access to all services. It can be set only for classes and events. For purchase options with appointments and assets service category status is always {@link AFlagSid}.
   * @property {Wl_Catalog_CatalogList_ElementModel_a_item_a_data_a_staff} a_staff This applies to enrollment/event items. Staff list for class periods. Each element contains:
   * @property {Wl_Catalog_CatalogList_ElementModel_a_item_a_data_a_tickets} a_tickets List of ticket options available for booking the event. Empty if the item is not a ticketed event.  Each element contains the following keys:
   * @property {Wl_Catalog_CatalogList_ElementModel_a_item_a_data_a_visit_limit} a_visit_limit This applies to purchase options. The attendance restrictions of the purchase option, an empty array if it has none. Each element contains the following keys:
   * @property {?string} dl_expire Expiration date, local date in MySQL format. Example: `2027-02-01`. For a coupon: the expiration date of the coupon, `null` if the coupon has no expiration date. For a purchase option: the fixed expiration date. Set only when the duration type is a fixed date (`sid_duration_type` is `date`, see {@link RsDurationTypeSid}), `null` otherwise.
   * @property {string} dl_now Current date, local date in MySQL format.
   * @property {string} dl_start Date to activate the coupon on, local date in MySQL format.   When `id_activation`=FIXED, this field contains a custom date to activate the coupon on, local date in MySQL format.
   * @property {number} i_duration Number of periods the coupon is active. Type of a period is specified by `id_duration`.
   * @property {number} id_activation Type of a coupon activation date specification. One of {@link Wl_Coupon_Edit_ActivationSid} constants.
   * @property {number} id_duration Duration of a period. A constant from {@link ADurationSid}.
   * @property {number} id_duration_type A way to specify a duration. One of {@link Wl_Coupon_Edit_DurationTypeSid} constants.
   * @property {boolean} is_price_breakdown Whether to display individual prices for each item in the package.
   * @property {boolean} is_renew_public This applies only for promotions. `true` - clients can set promotion auto-renew. `false` - clients can't set promotion auto-renew.
   * @property {boolean} is_ticket This applies to enrollment/event items. `true` if the item is a ticketed event, `false` otherwise.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_item_a_guest_pass
   * @property {?number} i_limit Number of times guest pass can be used per period. `null` for unlimited guest pass.
   * @property {?number} i_limit_daily Number of times guest pass can be used per day. `null` for limited guest pass.
   * @property {?number} i_period Number of periods after which guest pass limits are reset. `null` for unlimited guest pass.
   * @property {number} id_period Period type by which guest pass limits are reset. One of the {@link ADurationSid} constants. `null` for unlimited guest pass.
   * @property {?number} id_reset_type Type by which guest pass limits are reset. One of {@link Wl_Promotion_Guest_Pass_GuestPassResetTypeSid} constants.     `null` for unlimited guest pass.
   * @property {string} k_promotion_guest Guest pass promotion key.
   * @property {string} text_limit Formatted guest pass limits.
   * @property {string} text_title Guest pass promotion title.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_item_a_image_a_image
   * @property {number} i_height Height of the variant image.
   * @property {number} i_height_src Height of the original image.
   * @property {number} i_rotate Rotate.
   * @property {number} i_width Width of the variant image.
   * @property {number} i_width_src Width of the original image.
   * @property {number} id_type_src Type ID of the image. Constant from {@link Core_Drive_DriveTypeSid}.
   * @property {boolean} is-resize `true` if the variant differs from the original, `false` - otherwise.
   * @property {string} url-thumbnail URL to download variant (thumbnail) file.
   * @property {string} url-view URL to download original file.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_item_a_image
   * @property {Wl_Catalog_CatalogList_ElementModel_a_item_a_image_a_image} a_image Information about the image.
   * @property {number} i_height Height of the variant image.
   * @property {number} i_width Width of the variant image.
   * @property {boolean} is_empty `true` if the image file does not exist, `false` - otherwise.
   * @property {string} s_url Link to the variant file.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_item_a_purchase_error
   * @property {string} text_code A machine-readable error code identifying the restriction type.
   * @property {string} text_field The field associated with the error. Empty string if not applicable.
   * @property {string} text_message A human-readable error message describing the restriction.
   */

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_item
   * @property {Wl_Catalog_CatalogList_ElementModel_a_item_a_data} a_data Contains additional data for the sale item. The same structure as {@link Wl_Catalog_CatalogList_ElementModel.a_data} has.
   * @property {Wl_Catalog_CatalogList_ElementModel_a_item_a_guest_pass} a_guest_pass Information about promotion guest pass. The same structure as {@link Wl_Catalog_CatalogList_ElementModel.a_guest_pass} has.
   * @property {Wl_Catalog_CatalogList_ElementModel_a_item_a_image} a_image Contains information about one image connected to a sale item.
   * @property {Wl_Catalog_CatalogList_ElementModel_a_item_a_purchase_error} a_purchase_error Purchase errors for this item. The same structure as {@link Wl_Catalog_CatalogList_ElementModel.a_purchase_error} has.
   * @property {string[]} a_tax Tax amounts keyed by tax key. The same structure as {@link Wl_Catalog_CatalogList_ElementModel.a_tax} has.
   * @property {number} id_purchase_option_view The Purchase Option view type. One of the {@link Wl_Catalog_PurchaseOptionViewSid} constants.
   * @property {string} m_discount_code The discount code amount.
   * @property {string} m_discount_login The discount amount for the client type.
   * @property {string} s_comment Additional information about the sale item. For example, information about 'introductory offer'.
   * @property {string} s_price The price of the sale item in a human-readable format.
   * @property {string} s_sale The category title of the sale item.
   * @property {string} s_title The title of the sale item.
   */

  /**
   * The list of information pertaining to the specified item.
   *
   * @get result
   * @post result
   * @type {Wl_Catalog_CatalogList_ElementModel_a_item[]}
   */
  this.a_item = undefined;

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_purchase_error
   * @property {string} text_code A machine-readable error code identifying the restriction type.
   * @property {string} text_field The field associated with the error. Empty string if not applicable.
   * @property {string} text_message A human-readable error message describing the restriction.
   */

  /**
   * A list of purchase errors that would prevent this item from being purchased by the current user.
   *
   * Each element represents a server-side validation error. Empty if there are no purchase restrictions
   * or if the request is unauthenticated. Each element has the following structure:
   *
   * @get result
   * @post result
   * @type {Wl_Catalog_CatalogList_ElementModel_a_purchase_error[]}
   */
  this.a_purchase_error = undefined;

  /**
   * @typedef {{}} Wl_Catalog_CatalogList_ElementModel_a_sale_id_group
   * @property {?number} id_sale The item category ID. One of the {@link RsSaleSid} constants.
   * @property {string} k_id The primary key of item.
   * @property {string} k_shop_product_option The product option key or `0` for any other cases.
   */

  /**
   * The list of items grouped by sale categories on the store page.
   * Keys refer to sale IDs from {@link RsSaleSid}, and values refer to data to identify an item:
   *
   * @get get
   * @post get
   * @type {Wl_Catalog_CatalogList_ElementModel_a_sale_id_group[]}
   */
  this.a_sale_id_group = undefined;

  /**
   * A list of the item's taxes.
   * Keys are tax keys, and values are tax amounts.
   *
   * @get result
   * @post result
   * @type {string[]}
   */
  this.a_tax = undefined;

  /**
   * The client prorate date.
   *
   * This will be `null` in cases where the client prorate date hasn't passed.
   *
   * @get get
   * @post get
   * @type {?string}
   */
  this.dl_client_prorate = null;

  /**
   * The price of the sale item.
   *
   * @get result
   * @post result
   * @type {?string}
   */
  this.f_price = null;

  /**
   * The price of the sale item, including tax.
   *
   * @get result
   * @post result
   * @type {?string}
   */
  this.f_price_include = null;

  /**
   * The retail price of the product. This will be empty if this isn't a product.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.f_price_retail_product = undefined;

  /**
   * Full price of event. This will be empty if this isn't an event.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.f_price_total_enrollment = undefined;

  /**
   * The tax amount.
   *
   * @get result
   * @post result
   * @type {?string}
   */
  this.f_tax = null;

  /**
   * The sale item description.
   *
   * @get result
   * @post result
   * @type {?string}
   */
  this.html_description = null;

  /**
   * Special instructions for the sale item.
   *
   * @get result
   * @post result
   * @type {?string}
   */
  this.html_special = null;

  /**
   * The image height in pixels. Specify this value if you need the image to be returned in a specific size.
   * The returned image will have default thumbnail size if this value isn't specified.
   *
   * @get get
   * @post get
   * @type {number}
   */
  this.i_image_height = 0;

  /**
   * The image width in pixels. Specify this value if you need the image to be returned in a specific size.
   * The returned image will have default thumbnail size if this value isn't specified.
   *
   * @get get
   * @post get
   * @type {number}
   */
  this.i_image_width = 0;

  /**
   * The promotion image height in pixels. Specify this value if you need the image to be returned in a specific size.
   * The returned image will have default thumbnail size if this value isn't specified.
   *
   * @get get
   * @post get
   * @type {number}
   */
  this.i_promotion_image_height = 0;

  /**
   * The promotion image width in pixels. Specify this value if you need the image to be returned in a specific size.
   * The returned image will have default thumbnail size if this value isn't specified.
   *
   * @get get
   * @post get
   * @type {number}
   */
  this.i_promotion_image_width = 0;

  /**
   * The purchase item category ID.
   * One of the {@link RsPurchaseItemSid} constants.
   *
   * @get result
   * @post result
   * @see RsPurchaseItemSid
   * @type {number}
   */
  this.id_purchase_item = undefined;

  /**
   * The ID of the item view category. One of the {@link Wl_Catalog_PurchaseOptionViewSid} constants.
   *
   * @get result
   * @post result
   * @see Wl_Catalog_PurchaseOptionViewSid
   * @type {number}
   */
  this.id_purchase_option_view = undefined;

  /**
   * The ID of item category.
   * One of the {@link RsSaleSid} constants.
   *
   * @get get,result
   * @post get,result
   * @see RsSaleSid
   * @type {?number}
   */
  this.id_sale = null;

  /**
   * Determines whether the API is called in the backend mode.
   *
   * @get get
   * @post get
   * @type {boolean}
   */
  this.is_backend = false;

  /**
   * If `true`, the item requires a contract. Otherwise, this will be `false`.
   *
   * @get result
   * @post result
   * @type {boolean}
   */
  this.is_contract = undefined;

  /**
   * The business key.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The item key.
   *
   * @get get,result
   * @post get,result
   * @type {string}
   */
  this.k_id = "";

  /**
   * The location key.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_location = "";

  /**
   * The product option key.
   *
   * This will be `null` if not set yet.
   *
   * @get get,result
   * @post get,result
   * @type {?string}
   */
  this.k_shop_product_option = null;

  /**
   * The discount amount for a discount code.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.m_discount_code = undefined;

  /**
   * The discount amount for a user's type.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.m_discount_login = undefined;

  /**
   * The price on the price tag.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.m_price = undefined;

  /**
   * The price, including taxes.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.m_price_include = undefined;

  /**
   * The tax amount.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.m_tax = undefined;

  /**
   * Additional comment(s).
   * For example, information about 'introductory offer'.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.s_comment = undefined;

  /**
   * The price of the sale item in a human-readable format.
   *
   * @get result
   * @post result
   * @type {?string}
   */
  this.s_price = null;

  /**
   * The category title of the sale item.
   *
   * @get result
   * @post result
   * @type {?string}
   */
  this.s_sale = null;

  /**
   * The sale item title.
   *
   * @get result
   * @post result
   * @type {?string}
   */
  this.s_title = null;

  /**
   * A list of goods to get information for. Every element must contain the next keys:
   *
   * Note that this must be serialized via JSON.
   *
   * If this field is specified, don't specify any of the following fields:
   * * {@link Wl_Catalog_CatalogList_ElementModel.id_sale}
   * * {@link Wl_Catalog_CatalogList_ElementModel.k_id}
   * * {@link Wl_Catalog_CatalogList_ElementModel.k_shop_product_option}
   *
   * This will be `null` to get information for only one item.
   *
   * @get get
   * @type {?string}
   */
  this.text_item = null;

  /**
   * A list of goods to get information for.
   * Same as {@link Wl_Catalog_CatalogList_ElementModel.text_item}, but for POST requests. Note that this must be serialized via JSON.
   *
   * This will be `null` to get information for only one item.
   *
   * @post post
   * @type {?string}
   */
  this.text_item_post = null;

  /**
   * The price on the price tag, with the currency sign.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.text_price = undefined;

  /**
   * The title of the item category.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.text_sale = undefined;

  /**
   * The item title.
   *
   * @get result
   * @post result
   * @type {string}
   */
  this.text_title = undefined;

  /**
   * The UID of a customer (user) for whom the purchase is made. This is used in the backend to calculate discounts.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.uid_customer = "";

  /**
   * A detailed description.
   *
   * @deprecated Use `html_description`.
   * @get result
   * @post result
   * @type {?string}
   */
  this.xml_description = null;

  /**
   * Special instructions.
   *
   * @deprecated Use `html_special`.
   * @get result
   * @post result
   * @type {?string}
   */
  this.xml_special = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Catalog_CatalogList_ElementModel);

/**
 * @inheritDoc
 */
Wl_Catalog_CatalogList_ElementModel.prototype.config=function()
{
  return {"a_field":{"a_age_restriction":{"get":{"result":true},"post":{"result":true}},"a_data":{"get":{"result":true},"post":{"result":true}},"a_discount_code":{"get":{"get":true},"post":{"get":true}},"a_guest_pass":{"get":{"result":true},"post":{"result":true}},"a_image":{"get":{"result":true},"post":{"result":true}},"a_image_list":{"get":{"result":true},"post":{"result":true}},"a_installment_template":{"get":{"result":true},"post":{"result":true}},"a_item":{"get":{"result":true},"post":{"result":true}},"a_purchase_error":{"get":{"result":true},"post":{"result":true}},"a_sale_id_group":{"get":{"get":true},"post":{"get":true}},"a_tax":{"get":{"result":true},"post":{"result":true}},"dl_client_prorate":{"get":{"get":true},"post":{"get":true}},"f_price":{"get":{"result":true},"post":{"result":true}},"f_price_include":{"get":{"result":true},"post":{"result":true}},"f_price_retail_product":{"get":{"result":true},"post":{"result":true}},"f_price_total_enrollment":{"get":{"result":true},"post":{"result":true}},"f_tax":{"get":{"result":true},"post":{"result":true}},"html_description":{"get":{"result":true},"post":{"result":true}},"html_special":{"get":{"result":true},"post":{"result":true}},"i_image_height":{"get":{"get":true},"post":{"get":true}},"i_image_width":{"get":{"get":true},"post":{"get":true}},"i_promotion_image_height":{"get":{"get":true},"post":{"get":true}},"i_promotion_image_width":{"get":{"get":true},"post":{"get":true}},"id_purchase_item":{"get":{"result":true},"post":{"result":true}},"id_purchase_option_view":{"get":{"result":true},"post":{"result":true}},"id_sale":{"get":{"get":true,"result":true},"post":{"get":true,"result":true}},"is_backend":{"get":{"get":true},"post":{"get":true}},"is_contract":{"get":{"result":true},"post":{"result":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"k_id":{"get":{"get":true,"result":true},"post":{"get":true,"result":true}},"k_location":{"get":{"get":true},"post":{"get":true}},"k_shop_product_option":{"get":{"get":true,"result":true},"post":{"get":true,"result":true}},"m_discount_code":{"get":{"result":true},"post":{"result":true}},"m_discount_login":{"get":{"result":true},"post":{"result":true}},"m_price":{"get":{"result":true},"post":{"result":true}},"m_price_include":{"get":{"result":true},"post":{"result":true}},"m_tax":{"get":{"result":true},"post":{"result":true}},"s_comment":{"get":{"result":true},"post":{"result":true}},"s_price":{"get":{"result":true},"post":{"result":true}},"s_sale":{"get":{"result":true},"post":{"result":true}},"s_title":{"get":{"result":true},"post":{"result":true}},"text_item":{"get":{"get":true}},"text_item_post":{"post":{"post":true}},"text_price":{"get":{"result":true},"post":{"result":true}},"text_sale":{"get":{"result":true},"post":{"result":true}},"text_title":{"get":{"result":true},"post":{"result":true}},"uid_customer":{"get":{"get":true},"post":{"get":true}},"xml_description":{"get":{"result":true},"post":{"result":true}},"xml_special":{"get":{"result":true},"post":{"result":true}}}};
};

/**
 * @function
 * @name Wl_Catalog_CatalogList_ElementModel.instanceGet
 * @param {?number} id_sale The ID of item category. One of the {@link RsSaleSid} constants.
 * @param {string} k_id The item key.
 * @param {?string} k_shop_product_option The product option key. This will be `null` if not set yet.
 * @param {string} k_location The location key.
 * @param {?string} dl_client_prorate The client prorate date. This will be `null` in cases where the client prorate date hasn't passed.
 * @param {string} k_business The business key.
 * @param {boolean} is_backend Determines whether the API is called in the backend mode.
 * @param {string} uid_customer The UID of a customer (user) for whom the purchase is made. This is used in the backend to calculate discounts.
 * @returns {Wl_Catalog_CatalogList_ElementModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Retrieves an information about current sale item.
 *
 * Used to render the detail view of a single store item (promotion, product, event, or coupon) in the
 * client-facing catalog. Returns everything needed to display the item: price, taxes, images,
 * description, booking restrictions, and available purchase options.
 *
 * @function
 * @name Wl_Catalog_CatalogList_ElementModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Displays information about a certain item in the store.
 *
 * Works exactly as `get()` method.
 * This method is added so that batched item identifiers can be sent in the request body
 * rather than as URL query parameters, avoiding URL length limits.
 *
 * @function
 * @name Wl_Catalog_CatalogList_ElementModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
