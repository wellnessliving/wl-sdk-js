/**
 * Soft-deletes the specified promotion if it has no associated sales.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Promotion_PromotionModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_promotion";

  /**
   * @typedef {{}} Wl_Promotion_PromotionModel_a_promotion_a_access_a_class
   * @property {string} k_class Key of the class.
   */

  /**
   * @typedef {{}} Wl_Promotion_PromotionModel_a_promotion_a_access_a_event
   * @property {string} k_class Key of the event.
   */

  /**
   * @typedef {{}} Wl_Promotion_PromotionModel_a_promotion_a_access_a_resource
   * @property {string} k_resource Key of the asset.
   */

  /**
   * @typedef {{}} Wl_Promotion_PromotionModel_a_promotion_a_access_a_service
   * @property {string} k_service Key of the appointment type.
   */

  /**
   * @typedef {{}} Wl_Promotion_PromotionModel_a_promotion_a_access
   * @property {Wl_Promotion_PromotionModel_a_promotion_a_access_a_class} a_class A list of available classes. For a package (`id_program` is {@link RsProgramSid}), the POST method saves only events that are not removed. A removed event is refused with the error `class-remove`, a class that is not an event with the error `class-event-wrong`, and a class that does not exist with the error `class-nx`. An edit replaces the whole list of the events of the package: an empty list removes all of them. An old package may still store a class that is not an event. Such a class is never sold with the package, and any edit of the package removes it.
   * @property {Wl_Promotion_PromotionModel_a_promotion_a_access_a_event} a_event A list of available events.
   * @property {Wl_Promotion_PromotionModel_a_promotion_a_access_a_resource} a_resource A list of available assets.
   * @property {Wl_Promotion_PromotionModel_a_promotion_a_access_a_service} a_service A list of available appointment types.
   * @property {number} id_class_access Class access flag, one of {@link AFlagSid} constants. {@link AFlagSid} if any class in the business can be visited with this Purchase Option, including classes created later. {@link AFlagSid} if only selected classes can be visited with this Purchase Option. Selected classes can be found in the list of available classes and events.
   * @property {boolean} is_class_all This will be `true` if any class in the business can be visited with this Purchase Option. Otherwise, this will be `false` if only selected classes can be visited with this Purchase Option. Selected classes can be found in the list of available classes and events. Equivalent to `id_class_access` being {@link AFlagSid}.
   * @property {boolean} is_event_all This will be `true` if any event in the business can be visited with this Purchase Option. Otherwise, this will be `false` if only selected events can be visited with this Purchase Option. Selected events can be found in the list of available classes and events.
   */

  /**
   * @typedef {{}} Wl_Promotion_PromotionModel_a_promotion_a_image
   * @property {number} i_height The height of the image.
   * @property {number} i_width The width of the image.
   * @property {string} url-thumbnail The link to the image.
   */

  /**
   * @typedef {{}} Wl_Promotion_PromotionModel_a_promotion_a_package_item
   * @property {string} f_discount The discount of the item within the package: an amount, or a percentage if `is_percent` is `true`.
   * @property {number} i_quantity The quantity of the item in the package.
   * @property {number} id_purchase_item The kind of the item, one of {@link RsPurchaseItemSid} constants: {@link RsPurchaseItemSid} for a Purchase Option, {@link RsPurchaseItemSid} for an event, {@link RsPurchaseItemSid} for a product.
   * @property {boolean} is_active `true` if the Purchase Option is active, `false` if it is deactivated. Present only for a Purchase Option (`id_purchase_item` is {@link RsPurchaseItemSid}).
   * @property {boolean} is_percent `true` if `f_discount` is a percentage, `false` if it is an amount.
   * @property {string} k_id The key of the item: of the Purchase Option, of the event or of the product option.
   * @property {string} m_price The price of one item within the package, after the discount of the package.
   * @property {string} text_title The title of the item. For a product, the title of the product followed by the title of its option in parentheses.
   */

  /**
   * @typedef {{}} Wl_Promotion_PromotionModel_a_promotion_a_visit_limit
   * @property {number} i_limit The number of visits that the client can use in the period. Minutes where `id_limit_unit` is a unit of time.
   * @property {number} i_period The length of the period: the number of `id_period` units.
   * @property {number} i_roll_over_cap The largest number of rolled-over visits that a client can hold at one time, in the unit of `i_limit`. `0` if there is no cap.
   * @property {number} i_roll_over_expire The number of `id_roll_over_expire` units after which the rolled-over visits that are not used are lost. `0` if they do not expire.
   * @property {number} id_limit_cycle Where a period of the restriction starts: at the start of the calendar cycle or of the payment cycle. One of {@link Wl_Promotion_Edit_Limit_Cycle_Sid} constants.
   * @property {number} id_limit_unit The unit that the restriction counts. One of {@link Wl_Promotion_Restriction_LimitUnitEnum} cases. For minutes and for hours `i_limit` and `i_roll_over_cap` are minutes, also where staff set the restriction in hours.
   * @property {number} id_period The unit of the period. One of {@link ADurationSid} constants.
   * @property {number} id_roll_over_expire The unit of `i_roll_over_expire`. One of {@link ADurationSid} constants. `0` if the rolled-over visits do not expire.
   * @property {boolean} is_roll_over_expire `true` if the rolled-over visits expire after `i_roll_over_expire` units, `false` otherwise.
   * @property {boolean} is_roll_over_hold `true` if clients can use the rolled-over visits during a hold, `false` otherwise.
   * @property {boolean} is_roll_over_renew `true` if the rolled-over visits are kept when the Purchase Option renews, `false` otherwise.
   * @property {boolean} is_rollup `true` if the visits that are not used in a period are rolled over, `false` otherwise.
   */

  /**
   * @typedef {{}} Wl_Promotion_PromotionModel_a_promotion
   * @property {Wl_Promotion_PromotionModel_a_promotion_a_access} a_access Information about services that can be attended with this pass or membership.
   * @property {string[]} a_franchise_region A list of franchise regions where a guest may redeem this Guest Pass, in addition to the location that sold it. Only meaningful when `is_regional_access` is `true` and `is_regional` is `true`.
   * @property {Wl_Promotion_PromotionModel_a_promotion_a_image} a_image Information about Purchase Option image. This will be an empty array if the Purchase Option doesn't have an image.
   * @property {string[]} a_location A list of locations where this promotion is available.
   * @property {string[]} a_login_type A list of login types linked with this promotion.
   * @property {string[]} a_member_group A list of login types linked with this promotion.
   * @property {Wl_Promotion_PromotionModel_a_promotion_a_package_item} a_package_item The items of the package: its Purchase Options, events and products. A deactivated Purchase Option is listed too, a removed one is not. An event is listed only when the events are turned on in the business. Present only for a user with access to the backend of the business and only for a package or a deal (`id_program` is {@link RsProgramSid} or {@link RsProgramSid}). Not saved by the POST method.
   * @property {string[]} a_tag List of selected tags.
   * @property {string[]} a_video_category The video categories that the Purchase Option gives access to. Present only for a user with access to the backend of the business and only for a video program (the category of `id_program` is {@link RsProgramCategorySid}). Not saved by the POST method.
   * @property {Wl_Promotion_PromotionModel_a_promotion_a_visit_limit} a_visit_limit The attendance restrictions of the Purchase Option, one item for each period. An empty array if the Purchase Option has no attendance restrictions. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {string} dl_expire The local expiration date. This is the last day when the Purchase Option is active.  This is used only when the 'Expires on a certain date' duration type is set.
   * @property {string} dl_terminate Date when promotion should be terminated. `null` if there is no terminate date.
   * @property {?string} dtl_publish The local date and time from which clients can buy the Purchase Option online. `null` if the Purchase Option is published at once. The value has no time zone: the store reads it in the time zone of the location of the sale (of the only location of the business when no location is selected), or of the business when there is no location. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {?string} dtl_unpublish The local date and time from which clients can no longer buy the Purchase Option online. `null` if the Purchase Option stays published until it is removed. The value has no time zone: the store reads it in the time zone of the location of the sale (of the only location of the business when no location is selected), or of the business when there is no location. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {string} f_revenue_single Approximate revenue per session value.
   * @property {number} i_duration The number of periods for the 'Period' duration type. For example, if the duration of the Purchase Option is 12 months, this field will be 12.
   * @property {number} i_limit The number of visits that the owner can use for the Purchase Option. This will be `0` if the Purchase Option allows for unlimited visits.
   * @property {number} i_payment_period The number of `id_duration` periods between payments for memberships.
   * @property {?number} i_quantity_limit The largest number of purchases of the Purchase Option that one client can make. `null` if the number of purchases is not limited. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {number} id_after_expire What happens with the Purchase Option when it expires. One of {@link Wl_Promotion_AfterExpireSid} constants. When it is converted to another Purchase Option, `k_promotion_convert` and `id_convert` tell how. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {number} id_cancel_policy Whether a client can use the remaining visits after the cancellation. One of {@link Wl_Promotion_CancelPolicySid} constants. `0` if the setting is not stored. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {?number} id_convert The type of the conversion to `k_promotion_convert` after expiration. One of {@link Wl_Promotion_Convert_PromotionConvertSid} constants. `null` if `id_after_expire` is not the conversion, if the conversion is not stored, or if its type is not stored. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {number} id_duration The type of period for the 'Period' duration type. For example, if the duration of the Purchase Option is 12 months, this field will display the ID of the month. For all possible options, see {@link ADurationSid}.
   * @property {number} id_duration_type The duration type. Possible duration types can be 'Without End', 'Expires on a certain date', 'Period'. For more information, see {@link RsDurationTypeSid}.
   * @property {number} id_hold The scheme of processing of on-hold periods of the purchases of this Purchase Option. One of {@link Wl_Promotion_Pay_PromotionPayHoldSid} constants for a membership, `0` for the other types that can be put on hold. Present only for a user with access to the backend of the business and only for a Purchase Option that can be put on hold; for a type other than a membership, only when its hold settings were saved.
   * @property {number} id_program The Purchase Option type. For more information, see {@link RsProgramSid}.
   * @property {?number} id_promotion_priority The priority of the Purchase Option. One of {@link Wl_Promotion_Priority_PromotionPrioritySid} constants. `null` if the priority of the Purchase Options is off in the business (`is_promotion_priority` is `false`) or no priority is stored for this Purchase Option. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {number} id_restriction Purchase restriction for this product, one of {@link Wl_Promotion_PurchaseRestrictionSid} constants.
   * @property {number} id_sale_where Where clients can buy the Purchase Option online. One of {@link Wl_Promotion_SaleWhereSid} constants. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {number} id_video_category_access Video category access flag, one of {@link AFlagSid} constants. {@link AFlagSid} if `a_video_category` holds every video category of the business: when staff choose all the categories, each category of the business is saved. {@link AFlagSid} if only the categories in `a_video_category` are available. Present only for a user with access to the backend of the business and only for a video program (the category of `id_program` is {@link RsProgramCategorySid}). Not saved by the POST method.
   * @property {boolean} is_active Whether this promotion is active.
   * @property {boolean} is_business_wide Whether this promotion is available for all locations of the business.
   * @property {boolean} is_component `true` if the Purchase Option can be bought only as a part of a package, `false` otherwise. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {boolean} is_contract `true` if a client must sign the contract of the Purchase Option, `false` otherwise. The text of the contract is not returned. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {boolean} is_hold `true` if new holds can be added to the purchases of this Purchase Option, `false` otherwise. Present only for a user with access to the backend of the business and only for a Purchase Option that can be put on hold: a membership, a pass, a limited pass or a duration pass.
   * @property {boolean} is_introductory If `true`, this promotion is for introductory clients. Otherwise, this will be `false`.
   * @property {boolean} is_online If `true`, this promotion is available for online purchase. Otherwise, this will be `false`.
   * @property {boolean} is_payroll Whether clients who purchase this item excluded from payroll calculations.
   * @property {boolean} is_promotion_priority `true` if the priority of the Purchase Options is on in the business, `false` otherwise.
   * @property {boolean} is_regional Whether a guest may redeem this Guest Pass at other locations within the regions listed in `a_franchise_region`, in addition to the location that sold it. `false` means the pass can only be redeemed at the location that sold it. Only meaningful when `is_regional_access` is `true`.
   * @property {boolean} is_regional_access Whether the regional access setting can be configured for this Guest Pass promotion and business at all. `false` if the business does not take part in a franchise region, in which case `is_regional` and `a_franchise_region` should be ignored.
   * @property {boolean} is_regional_access_readonly Whether the regional access setting is read-only for this business. `true` for a franchisee location, which can only view the regions selected by the franchisor.
   * @property {boolean} is_revenue_single If `true` need to add approximate revenue per session value.
   * @property {boolean} is_transfer_contract_sign `true` if a client who was transferred the Purchase Option must sign its contract, `false` otherwise. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {boolean} is_use Whether promotion can be used for booking. `null` if there is no termination.
   * @property {boolean} is_visit `true` if the Purchase Option gives access to gym visits, `false` otherwise. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {string} k_promotion The key of the promotion.
   * @property {?string} k_promotion_convert The key of the Purchase Option to which this Purchase Option is converted after expiration. `null` if `id_after_expire` is not the conversion or if the conversion is not stored. Present only for a user with access to the backend of the business. Not saved by the POST method.
   * @property {string} k_tag_primary Primary tag.
   * @property {string} m_price The price.
   * @property {string} text_description The description of the Purchase Option.
   * @property {string} text_title The title of the Purchase Option.
   * @property {string} url_buy The direct URL to the promotion purchase page.
   * @property {string} url_catalog The direct URL to the promotion details page in the online store.
   */

  /**
   * Promotion information.
   * When an existing promotion is edited (`k_promotion` is set), a key that is not sent keeps the stored value.
   * The keys that are present only for a user with access to the backend of the business are given to every such
   * user, also without the privilege to manage Purchase Options.
   *
   * @get result
   * @post post
   * @type {Wl_Promotion_PromotionModel_a_promotion[]}
   */
  this.a_promotion = undefined;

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
   * The key of the promotion.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_promotion = "";

  /**
   * @typedef {{}} Wl_Promotion_PromotionModel_o_guest_settings_A
   * @property {number} i_claim_day Count of days for accept guest invite.
   * @property {number} i_limit Times that member can invite the same guest.
   * @property {number} i_limit_duration The time during which a member can invite a guest `i_limit` times.
   * @property {number} id_limit_duration Type of the duration of `i_limit_duration`. One of {@link ADurationSid} constants.
   * @property {boolean} is_checkin Whether guests can only enter the gym when the inviting member is checked in.
   * @property {boolean} is_limit Whether there are limits for a guest promotion.
   */

  /**
   * Guest passes settings for promotion. This will be `null` if there are no guest pass settings for the promotion.
   *
   * @get result
   * @post post
   * @type {Wl_Promotion_PromotionModel_o_guest_settings_A|*[]|?*}
   */
  this.o_guest_settings = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Promotion_PromotionModel);

/**
 * @inheritDoc
 */
Wl_Promotion_PromotionModel.prototype.config=function()
{
  return {"a_field":{"a_promotion":{"get":{"result":true},"post":{"post":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_promotion":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"o_guest_settings":{"get":{"result":true},"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Promotion_PromotionModel.instanceGet
 * @param {string} k_business The key of the business.
 * @param {string} k_promotion The key of the promotion.
 * @returns {Wl_Promotion_PromotionModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Soft-deletes the specified promotion if it has no associated sales.
 *
 * Validates staff privileges, refuses staff when the business prevents staff from removing Purchase Options, and
 * checks that the promotion has not been sold before marking it as removed. Writes an entry to the Purchase Option
 * edit log.
 *
 * @function
 * @name Wl_Promotion_PromotionModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Returns promotion by the specified business and promotion keys.
 *
 * Returns full promotion details including access restrictions, image, pricing, duration, tags,
 * locations, and guest pass settings if applicable.
 *
 * @function
 * @name Wl_Promotion_PromotionModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves promotion data.
 *
 * Accepts the full promotion configuration including title, description, access rules, duration, tags, and guest
 * pass settings, then validates and persists the changes. When an existing promotion is edited (`k_promotion` is
 * set), a key of `a_promotion` that is not sent keeps the stored value, and the type of the promotion is the stored
 * one.
 *
 * @function
 * @name Wl_Promotion_PromotionModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
