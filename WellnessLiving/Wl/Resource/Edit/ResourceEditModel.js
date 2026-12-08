/**
 * Removes the asset.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Resource_Edit_ResourceEditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_resource";

  /**
   * @typedef {{}} Wl_Resource_Edit_ResourceEditModel_a_delete
   * @property {number} i_bundle Records of the asset in the bundles of services.
   * @property {number} i_busy Records of the use of the asset by bookings.
   * @property {number} i_class_tab Records of the asset in the Book Now tabs.
   * @property {number} i_discount_code Records of the asset in the discount codes.
   * @property {number} i_drop_in Records of the asset in the drop-in purchases.
   * @property {number} i_makeup_policy Records of the asset in the make-up policy of the business.
   * @property {number} i_promotion Records of the asset in the purchase options.
   * @property {number} i_session_pass Session passes of the asset.
   * @property {number} i_shop_product Records of the QUICK buy products of the asset.
   * @property {number} i_work_period Records of the working hours of the asset.
   */

  /**
   * Count of the records of the removed asset that were removed with it.
   *
   * Each count is the count of the records that existed right before the removal:
   *
   * @delete result
   * @type {Wl_Resource_Edit_ResourceEditModel_a_delete}
   */
  this.a_delete = undefined;

  /**
   * @typedef {{}} Wl_Resource_Edit_ResourceEditModel_a_resource_a_member_group_book_window
   * @property {number} i_book_future Clients of the group may book at most this time before the start of a session.
   * @property {number} id_book_future Unit of `i_book_future`. One of {@link ADurationSid} constants.
   */

  /**
   * @typedef {{}} Wl_Resource_Edit_ResourceEditModel_a_resource_a_period
   * @property {number} id_price Kind of the price. One of {@link RsServicePriceSid} constants.
   * @property {string} m_price Price of the duration. `0.00` for a free duration.
   */

  /**
   * @typedef {{}} Wl_Resource_Edit_ResourceEditModel_a_resource_a_tag
   * @property {boolean} is_primary `true` if the category is the primary one, `false` otherwise.
   */

  /**
   * @typedef {{}} Wl_Resource_Edit_ResourceEditModel_a_resource
   * @property {string[]} a_class_tab Keys of the Book Now tabs of the assets in which the asset is shown. `'0'` is the default tab of the assets of the business.
   * @property {Wl_Resource_Edit_ResourceEditModel_a_resource_a_member_group_book_window} a_member_group_book_window Booking windows of the member groups, while `is_member_group_book_window` is set. The keys are the keys of the member groups ; each value:
   * @property {Wl_Resource_Edit_ResourceEditModel_a_resource_a_period} a_period Booking durations and their prices. The keys are the durations in minutes; each value:
   * @property {string[]} a_search_tag Keys of the search tags of the asset.
   * @property {string[]} a_shop_product Keys of the QUICK buy products of the asset, while `is_quick_buy` is set.
   * @property {Wl_Resource_Edit_ResourceEditModel_a_resource_a_tag} a_tag Revenue categories of the asset, while the booking is on. The keys are the keys of the categories ; each value:
   * @property {string[]} a_tax Keys of the taxes of the booking, while `is_tax_enable` is set.
   * @property {string} f_deposit Deposit of the booking, while `id_service_require` is {@link RsServiceRequireSid}. A percent of the price while `is_deposit_percent` is set, an amount otherwise.
   * @property {boolean} hide_application `true` if the asset is hidden in the mobile application, `false` otherwise. Changed by an administrator only.
   * @property {?number} i_age_from_month Months of the minimum age of a client. `null` if not set.
   * @property {?number} i_age_from_year Years of the minimum age of a client. `null` if not set.
   * @property {?number} i_age_to_month Months of the maximum age of a client. `null` if not set.
   * @property {?number} i_age_to_year Years of the maximum age of a client. `null` if not set.
   * @property {number} i_angle Rotation of the shape in degrees, from 0 to 359, while `id_image` is {@link Wl_Resource_Image_ImageSid}.
   * @property {number} i_book_before Clients must book at least this time before the start of a session.
   * @property {number} i_book_future Clients may book at most this time before the start of a session.
   * @property {number} i_book_open Minutes after the start of a session in which a client may check in.
   * @property {number} i_book_quick Look ahead window of the staff.
   * @property {number} i_book_quick_app Look ahead window of the clients.
   * @property {number} i_cancel Clients must cancel at least this time before a session to avoid a penalty.
   * @property {number} i_grace_period Time after a booking in which a client may cancel it without a penalty.
   * @property {number} i_interval Booking interval in minutes. `0` for the custom interval of `i_interval_hour` and `i_interval_minute`.
   * @property {number} i_interval_hour Hours of the custom booking interval.
   * @property {number} i_interval_minute Minutes of the custom booking interval.
   * @property {number} i_padding_after_hour Hours of the time the asset is blocked after each booking, while `is_padding` is set.
   * @property {number} i_padding_after_minute Minutes of the time the asset is blocked after each booking, while `is_padding` is set.
   * @property {number} i_padding_before_hour Hours of the time the asset is blocked before each booking, while `is_padding` is set.
   * @property {number} i_padding_before_minute Minutes of the time the asset is blocked before each booking, while `is_padding` is set.
   * @property {number} i_promote Time before a session when a client is moved from the wait list to the active list.
   * @property {number} i_promote_fastest_response Time before a session in which the clients of the wait list are notified.
   * @property {number} i_promote_require_confirm Time in which a client must confirm the move from the wait list to the active list.
   * @property {number} i_quantity Count of the units of the asset, from 1 to 1024.
   * @property {number} i_service_virtual_auto_start Minutes before a virtual session when it starts automatically.
   * @property {number} i_visit Count of the visits of a purchase option that a booking takes, while `is_visit_multiple` is set.
   * @property {number} i_wait_list_limit The maximum count of the clients in the wait list, while `is_wait_list_limit` is set.
   * @property {?number} id_age_restrict Kind of the age restriction. One of {@link Wl_Service_AgeRestrictionStatusSid} constants. `null` if not set.
   * @property {number} id_book_before Unit of `i_book_before`. One of {@link ADurationSid} constants.
   * @property {number} id_book_future Unit of `i_book_future`. One of {@link ADurationSid} constants.
   * @property {number} id_book_quick Unit of `i_book_quick`. One of {@link ADurationSid} constants.
   * @property {number} id_book_quick_app Unit of `i_book_quick_app`. One of {@link ADurationSid} constants.
   * @property {number} id_cancel Unit of `i_cancel`. One of {@link ADurationSid} constants.
   * @property {number} id_grace_period Unit of `i_grace_period`. One of {@link ADurationSid} constants.
   * @property {number} id_image Kind of the image of the asset. One of {@link Wl_Resource_Image_ImageSid} constants.
   * @property {number} id_image_icon Icon of the asset, while `id_image` is {@link Wl_Resource_Image_ImageSid}. One of {@link Wl_Resource_Image_ImageIconSid} constants.
   * @property {number} id_image_shape Shape of the asset, while `id_image` is {@link Wl_Resource_Image_ImageSid}. One of {@link Wl_Resource_Image_ImageShapeSid} constants.
   * @property {number} id_note Kind of the notes of the visits. One of {@link Wl_Visit_Note_Sid_NoteSid} constants. `0` if not set.
   * @property {number} id_promote Unit of `i_promote`. One of {@link ADurationSid} constants.
   * @property {number} id_promote_fastest_response Unit of `i_promote_fastest_response`. One of {@link ADurationSid} constants.
   * @property {number} id_promote_require_confirm Unit of `i_promote_require_confirm`. One of {@link ADurationSid} constants.
   * @property {number} id_promotion_mode Which purchase options are offered. One of {@link Wl_Service_Edit_PromotionAvailableModeSid} constants.
   * @property {number} id_service_require What a client must pay to book. One of {@link RsServiceRequireSid} constants.
   * @property {number} id_visit_action Status given to a booking by default. One of {@link RsVisitActionSid} constants.
   * @property {?number} id_wait_list_promotion How the clients of the wait list are promoted. One of {@link Wl_Business_Policy_BusinessPolicyWaitListPromotionEnum} cases.
   * @property {boolean} is_active `true` if the asset is active, `false` otherwise.
   * @property {boolean} is_age_public `true` if the age restriction is shown to the clients, `false` otherwise.
   * @property {?boolean} is_age_restrict `true` if the age restriction is on, `false` otherwise. `null` for a new asset.
   * @property {boolean} is_apply_already_scheduled `true` to apply the cancellation policy to the bookings that exist already, `false` otherwise. Not saved: `get()` returns `false`.
   * @property {boolean} is_attend_auto `true` if the clients are checked in automatically, `false` otherwise.
   * @property {boolean} is_attend_free `true` if an unpaid client may check in, `false` otherwise.
   * @property {boolean} is_attend_self `true` if the clients may check in themselves, `false` otherwise.
   * @property {boolean} is_attend_self_reception `true` if the clients may check in through the attendance web application, `false` otherwise.
   * @property {boolean} is_auto_charge_promotion `true` if a client promoted from the wait list is charged automatically, `false` otherwise.
   * @property {boolean} is_birthday_update_require `true` to make the birthday of a client required while the age restriction is on, `false` otherwise. Not saved: `get()` returns `false`.
   * @property {boolean} is_book `true` if the asset may be booked apart from the services, `false` otherwise.
   * @property {boolean} is_book_client `true` if the clients may book the asset themselves, `false` otherwise.
   * @property {boolean} is_book_for_guest `true` if the clients may book the asset for a guest, `false` otherwise.
   * @property {boolean} is_book_open `true` if a client may check in to a session in progress, `false` otherwise.
   * @property {boolean} is_client_notification `true` if the clients get the reminders of their bookings, `false` otherwise.
   * @property {boolean} is_config `true` if the asset has booking policies of its own, `false` if it takes those of the business.
   * @property {boolean} is_deposit_percent `true` if `f_deposit` is a percent of the price, `false` if it is an amount.
   * @property {boolean} is_enable_client_cancel `true` if the clients may cancel their bookings, `false` otherwise.
   * @property {boolean} is_enable_grace_period `true` if `i_grace_period` is on, `false` otherwise.
   * @property {boolean} is_member_group_book_window `true` if `a_member_group_book_window` is on, `false` otherwise.
   * @property {boolean} is_padding `true` if the asset is blocked before and after each booking, `false` otherwise.
   * @property {boolean} is_prevent_booking `true` if a client with a negative balance may not book, `false` otherwise.
   * @property {boolean} is_promote_waive_penalty `true` if a client promoted from the wait list after the late cancellation period started gets no penalty, `false` otherwise.
   * @property {boolean} is_quick_buy `true` if the asset offers QUICK buy products, `false` otherwise.
   * @property {boolean} is_reconcile_auto `true` if the unpaid visits are reconciled at the check-in, `false` otherwise.
   * @property {boolean} is_request_free `true` if a requested booking is paid after the staff approves it, `false` if before.
   * @property {boolean} is_select `true` if a client selects the unit of the asset on the layout, `false` otherwise.
   * @property {boolean} is_self_reception `true` if the clients may check in through the self check-in kiosk, `false` otherwise.
   * @property {boolean} is_service_virtual_auto_start `true` if a virtual session starts automatically, `false` otherwise.
   * @property {boolean} is_single_buy `true` if a single session may be bought, `false` otherwise.
   * @property {boolean} is_single_default `true` if a single session is the default purchase option, `false` otherwise.
   * @property {boolean} is_staff_confirm `true` if the staff must approve a booking, `false` otherwise.
   * @property {boolean} is_staff_notification `true` if the staff get the reminders of the bookings, `false` otherwise.
   * @property {boolean} is_tax_enable `true` if `a_tax` is on, `false` otherwise.
   * @property {boolean} is_visit_multiple `true` if a booking takes `i_visit` visits of a purchase option, `false` if one visit.
   * @property {boolean} is_wait `true` if the wait list is on, `false` otherwise.
   * @property {boolean} is_wait_list_limit `true` if `i_wait_list_limit` is on, `false` otherwise.
   * @property {boolean} is_wait_list_unpaid `true` if a client of the wait list does not pay, `false` otherwise.
   * @property {string} k_city City of an off-site venue. `'0'` if not set.
   * @property {?string} k_class_tab Key of the Book Now tab of the asset, while the booking is on. `null` if not set.
   * @property {string} k_location Key of the location of the asset. The only location of the business when it has one.
   * @property {?string} k_promotion_default Key of the default purchase option. `null` if not set.
   * @property {string} s_color Colors of the background and of the border in the calendar, separated by a space.
   * @property {string} s_color_custom Color of the background in the calendar, used when `s_color` is empty. Not saved: `get()` returns an empty string.
   * @property {string} s_description Description of the asset.
   * @property {string} s_select_prompt Prompt of the selection of a unit, while `is_select` is set. 256 characters at most.
   * @property {string} s_title Title of the asset. From 1 to 256 characters.
   * @property {string} text_address Address of an off-site venue. 1024 characters at most.
   * @property {string} text_guide Second line of the address of an off-site venue. 1024 characters at most.
   * @property {string} text_postal Postal code of an off-site venue. 32 characters at most.
   */

  /**
   * Settings of the asset.
   *
   * `get()` returns every setting. For an asset of an off-site venue category
   *  it returns only `i_quantity`, `is_active`, `k_city`,
   * `k_location`, `s_description`, `s_title`, `text_address`, `text_guide` and `text_postal`; the keys in brackets
   * are absent then.
   *
   * `post()` takes any part of the settings: a key that is not sent keeps its saved value,
   * or the value of a new asset. A `null` value takes the default value of the setting. An asset of an off-site
   * venue category takes only its own settings.
   *
   * While the booking is off (`is_book` is `false`), the prices, the purchase rule, the deposit, the taxes and the
   * booking interval are kept as they are; the other settings of the booking are cleared, as on the page.
   *
   * The settings:
   *
   * @get result
   * @post post
   * @type {Wl_Resource_Edit_ResourceEditModel_a_resource}
   */
  this.a_resource = undefined;

  /**
   * Key of the business of the asset.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the asset. `'0'` for a new asset.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_resource = "";

  /**
   * Key of the saved asset. The key of the new asset when an asset is created.
   *
   * @post result
   * @type {string}
   */
  this.k_resource_save = undefined;

  /**
   * Key of the category of a new asset. Not used for a saved asset.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_resource_type = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Resource_Edit_ResourceEditModel);

/**
 * @inheritDoc
 */
Wl_Resource_Edit_ResourceEditModel.prototype.config=function()
{
  return {"a_field":{"a_delete":{"delete":{"result":true}},"a_resource":{"get":{"result":true},"post":{"post":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_resource":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_resource_save":{"post":{"result":true}},"k_resource_type":{"get":{"get":true},"post":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Resource_Edit_ResourceEditModel.instanceGet
 * @param {string} k_business Key of the business of the asset.
 * @param {string} k_resource Key of the asset. `'0'` for a new asset.
 * @returns {Wl_Resource_Edit_ResourceEditModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Removes the asset.
 *
 * The asset is removed with every record of it: its bookings, its working hours, its records in the purchase
 * options, the discount codes and the bundles. An asset used by an active service, by a class session that is
 * not over, or reserved for a session that is not over, is not removed; nor is an asset bought in a purchase.
 * Returns the count of the records of each kind that were removed with the asset.
 *
 * @function
 * @name Wl_Resource_Edit_ResourceEditModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Returns the settings of the asset.
 *
 * For a new asset (`k_resource` is `'0'`) returns the settings that a new asset of the category `k_resource_type`
 * starts with, with the booking policies of the business.
 *
 * @function
 * @name Wl_Resource_Edit_ResourceEditModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Creates or edits the asset.
 *
 * Saves the sent settings over the saved ones (over the settings of a new asset when `k_resource` is `'0'`), with
 * the checks and the effects of the page of the back office that edits an asset. While the booking is off, the
 * prices, the purchase rule, the deposit, the taxes and the booking interval are kept and checked as they are.
 * Returns the key of the saved asset.
 *
 * @function
 * @name Wl_Resource_Edit_ResourceEditModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
