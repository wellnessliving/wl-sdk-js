/**
 * Returns class information including schedules, images, and booking settings for the specified business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Classes_ClassView_ElementModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Classes_ClassView_ElementModel_a_class_list_a_schedule_a_repeat
   * @property {number} i_repeat A count of the periods specified in `id_repeat`.
   * @property {number} id_repeat The measuring unit of `i_repeat`. One of {@link ADurationSid} constants.
   */

  /**
   * @typedef {{}} Wl_Classes_ClassView_ElementModel_a_class_list_a_schedule
   * @property {Wl_Classes_ClassView_ElementModel_a_class_list_a_schedule_a_repeat} a_repeat Schedule repeat options:
   * @property {string[]} a_staff_key A list of staff member keys that provide sessions for this schedule. Deprecated: returned only for a limited list of applications to keep backward compatibility. Use `a_uid_staff_key` instead.
   * @property {string[]} a_uid_staff_key A list of staff member keys UID that provide sessions for this schedule.
   * @property {string} dl_end The end date of the schedule in the location's time zone. This will be empty or zero if the schedule is ongoing.
   * @property {string} dl_start The start date of the schedule in location's time zone.
   * @property {?string} dtl_publish The date and time from which clients see the schedule, in the local time of the location, in the MySQL format (for example, `2026-05-25 09:00:00`). `null` if the schedule has no publish date. Returned only to staff members with backend access to the business, absent for other users.
   * @property {?string} dtl_unpublish The date and time from which clients no longer see the schedule, in the local time of the location, in the MySQL format (for example, `2026-05-25 09:00:00`). `null` if the schedule has no unpublish date. Returned only to staff members with backend access to the business, absent for other users.
   * @property {number} i_day The day of the week, where the class schedule exists, starting with 1 for Monday and ending with 7 for Sunday.
   * @property {number} i_duration The duration of the schedule sessions in minutes.
   * @property {boolean} is_cancel Defines whether the schedule canceled or not.
   * @property {boolean} is_published `true` if clients see the schedule now by its publish and unpublish dates, `false` otherwise. The cancellation and the end date of the schedule are not taken into account here: see `is_cancel` and `dl_end`. Returned only to staff members with backend access to the business, absent for other users.
   * @property {string} k_location The location key of the schedule.
   * @property {string} m_price The price of a single session of the schedule.
   * @property {string} text_room The room of the class period.
   * @property {string} text_time The time of the session in the following format: `[start_time] - [end_time]` in the locale's time zone.
   */

  /**
   * @typedef {{}} Wl_Classes_ClassView_ElementModel_a_class_list_a_config
   * @property {string[]} a_family_relation List of allowed relation types specific to a given business.  Key is ID. One of {@link RsFamilyRelationSid} constant.  Value is SID.
   * @property {number[]} a_family_relation_login_allow List of allowed relation types specific to a given business.  Each value constant from {@link RsFamilyRelationSid} class.
   */

  /**
   * @typedef {{}} Wl_Classes_ClassView_ElementModel_a_class_list_a_resource_type
   * @property {boolean} is_client `true` if the client selects the asset when booking the class. `false` if the asset is selected automatically.
   * @property {boolean} is_share `true` if one asset is used for the whole session. `false` if one asset is used for each client.
   * @property {string} k_resource_type The asset category key.
   * @property {string} text_title The title of the asset category.
   */

  /**
   * @typedef {{}} Wl_Classes_ClassView_ElementModel_a_class_list_a_makeup_class
   * @property {string} k_class The key of the class or event.
   * @property {?string} text_title The title of the class or event. `null` if the class or event has no title.
   */

  /**
   * @typedef {{}} Wl_Classes_ClassView_ElementModel_a_class_list_a_notification_confirmation
   * @property {boolean} is_active `true` if the class has its own active template of this notification, `false` otherwise.
   * @property {boolean} is_mail `true` if the own template of the class is sent by email, `false` otherwise or if the class has no own template.
   * @property {boolean} is_push `true` if the own template of the class is sent as a push notification, `false` otherwise or if the class has no own template.
   * @property {boolean} is_sms `true` if the own template of the class is sent by SMS, `false` otherwise or if the class has no own template.
   */

  /**
   * @typedef {{}} Wl_Classes_ClassView_ElementModel_a_class_list_a_notification_reminder
   * @property {boolean} is_active `true` if the class has its own active template of this notification, `false` otherwise.
   * @property {boolean} is_mail `true` if the own template of the class is sent by email, `false` otherwise or if the class has no own template.
   * @property {boolean} is_push `true` if the own template of the class is sent as a push notification, `false` otherwise or if the class has no own template.
   * @property {boolean} is_sms `true` if the own template of the class is sent by SMS, `false` otherwise or if the class has no own template.
   */

  /**
   * @typedef {{}} Wl_Classes_ClassView_ElementModel_a_class_list_a_search_tag
   * @property {string} k_search_tag Search tag key.
   * @property {string} text_title Name of the tag.
   */

  /**
   * @typedef {{}} Wl_Classes_ClassView_ElementModel_a_class_list_a_visits_required
   * @property {number} i_count Number of visits.
   * @property {boolean} is_event `true` if this is an event, `false` if this is a class.
   * @property {string} k_class Key of the class or event.
   * @property {string} text_title Name of the class or event.
   */

  /**
   * @typedef {{}} Wl_Classes_ClassView_ElementModel_a_class_list
   * @property {?Wl_Classes_ClassView_ElementModel_a_class_list_a_config} a_config Class-specific business policies overriding the business defaults. Has the same structure as {@link Wl_Business_Config_BusinessConfigModel.a_business_policy}. `null` when the class uses the default business policy without overrides.
   * @property {{}} a_login_type_restriction Keys are client type keys.  Values are the titles of the client types. The active client types that can book the class online when `id_bookable` is {@link Wl_Service_BookableSid}. Empty otherwise. Returned only to staff members with backend access to the business, absent for other users.
   * @property {Wl_Classes_ClassView_ElementModel_a_class_list_a_makeup_class} a_makeup_class The classes and events whose sessions a client can book as a make-up of this class or event. Inactive and removed classes and events are listed too. An empty array if make-ups are off. Returned only to staff members with backend access to the business, absent for other users. Each element has the next structure:
   * @property {{}} a_member_group_restriction Keys are client group keys.  Values are the titles of the client groups. The client groups that can book the class online when `id_bookable` is {@link Wl_Service_BookableSid}. Empty otherwise. Returned only to staff members with backend access to the business, absent for other users.
   * @property {Wl_Classes_ClassView_ElementModel_a_class_list_a_notification_confirmation} a_notification_confirmation The custom confirmation of a booking of the class, as the notifications of the class setup show it. For an event it is the confirmation of an order of tickets for a ticketed event, the confirmation of a booking of a session for a non-block event, and the confirmation of a booking for a block event. Returned only to staff members with backend access to the business, absent for other users.
   * @property {Wl_Classes_ClassView_ElementModel_a_class_list_a_notification_reminder} a_notification_reminder The custom reminder of a visit to the class, as the notifications of the class setup show it. For an event it is the reminder of the event. Returned only to staff members with backend access to the business, absent for other users.
   * @property {Wl_Classes_ClassView_ElementModel_a_class_list_a_resource_type} a_resource_type The asset categories that the class needs. An empty array if the class needs none. Returned only to the staff of the business in `k_business`; absent for the other users. Each element has the next structure:
   * @property {Wl_Classes_ClassView_ElementModel_a_class_list_a_schedule} a_schedule A list of class schedules. Each element has the next structure:
   * @property {Wl_Classes_ClassView_ElementModel_a_class_list_a_search_tag} a_search_tag Tags for quick search.
   * @property {Wl_Classes_ClassView_ElementModel_a_class_list_a_visits_required} a_visits_required Information about visits that should be reviewed prior to visiting this class/event.
   * @property {?boolean} has_own_image This field will be `true` if the image used for the class is an image uploaded in the class setup. If an image isn't uploaded in the class setup, but there's at least one image in Setup->Locations image slider, this field will be `false`. This field will be `null` if the class image isn't uploaded, and there are no images in location slider. In such cases, an empty image is used.
   * @property {string} html_description The browser-safe description.
   * @property {string} html_special_instruction Special instructions safe to be inserted to a browser.
   * @property {number} i_age_from The minimum age restriction. Deprecated and is left only for back compatibility.
   * @property {number} i_age_from_month The minimum age restriction (months).
   * @property {number} i_age_from_year The minimum age restriction (years).
   * @property {number} i_age_to The maximum age restriction. Deprecated and is left only for back compatibility.
   * @property {number} i_age_to_month The maximum age restriction (months).
   * @property {number} i_age_to_year The maximum age restriction (years).
   * @property {number} i_makeup_cap The number of make-up sessions that a client may take, from `0` to `100`.
   * @property {number} id_bookable How the class can be booked online by clients. One of {@link Wl_Service_BookableSid} constants. Returned only to staff members with backend access to the business, absent for other users.
   * @property {number} id_pay_require The purchase rule of the class or the event: how clients pay for a booking. One of {@link Wl_Classes_RequirePaySid} constants. This is the stored value. The class setup form offers the deposit only for events. When the business has no merchant for its currency, the class setup form shows only the payment at the visit, whatever is stored.
   * @property {boolean} is_age_public Determines whether age restriction exist and should be taken into account prior to booking this class/event.
   * @property {boolean} is_bookable Determines whether clients can book the class or event online.
   * @property {boolean} is_client_notification The client notification switch of the class: `true` if it is on, `false` if it is off, and then the reminders of the class are not sent to clients. Returned only to staff members with backend access to the business, absent for other users.
   * @property {boolean} is_deposit_percent `true` if the deposit in `m_deposit` is a percent of the price, `false` if it is an amount of money. This is the stored value, returned whatever the purchase rule in `id_pay_require` is.
   * @property {boolean} is_event Determines whether the item is an event or class instance. If `true`, the item is an event instance. Otherwise, this will be `false`.
   * @property {boolean} is_makeup `true` if make-up sessions are allowed for the class or event: it has at least one class or event in `a_makeup_class`. `false` otherwise. Returned only to staff members with backend access to the business, absent for other users.
   * @property {boolean} is_online_private `true` - show classes only for clients who can book online. `false` - show classes for all clients.
   * @property {boolean} is_promotion_client Determines whether clients of the business can see a list of applicable Purchase Options.
   * @property {boolean} is_promotion_only Determines whether the item can be booked only using promotions.
   * @property {boolean} is_promotion_staff Determines whether staff members of the business can see a list of applicable Purchase Options.
   * @property {boolean} is_single_buy Determines whether the item can be paid with Drop In or not. If it can be paid with Drop In, then `m_price` shows the price for one visit. If this is `0`, it means the class is free.
   * @property {boolean} is_virtual Determines whether the item is virtual.
   * @property {string} k_class The class key.
   * @property {string} k_promotion_default Promotion key of the default promotion to use when paying for the class. `null` if no promotion is selected.
   * @property {?string} m_deposit The deposit that clients leave to book the class or the event: a percent of the price or an amount of money, as `is_deposit_percent` says. This is the stored value; `0.00` if no deposit is stored. `null` if the purchase rule in `id_pay_require` is not {@link Wl_Classes_RequirePaySid}.
   * @property {string} m_price Drop In price, if the class allows payment for one visit.
   * @property {boolean} show_special_instructions This will be `true` if special instructions can be public. Otherwise, this will be `false` if they should only be shown to the clients who booked the class.
   * @property {string} url_image The URL link to the item image.
   * @property {string} xml_description The item description.
   * @property {string} xml_special_instruction The item's special instructions.
   */

  /**
   * Displays information about the class schedule(s). Each element has the next structure:
   *
   * @get result
   * @type {Wl_Classes_ClassView_ElementModel_a_class_list[]}
   */
  this.a_class_list = undefined;

  /**
   * The image height in pixels. Specify this value if you need the image to be returned in a specific size.
   * If this value isn't specified, the returned image will have default thumbnail size.
   *
   * @get get
   * @type {number}
   */
  this.i_image_height = 0;

  /**
   * The image width in pixels. Specify this value if you need the image to be returned in a specific size.
   * If this value isn't specified, the returned image will have default thumbnail size.
   *
   * @get get
   * @type {number}
   */
  this.i_image_width = 0;

  /**
   * The business key.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The class key used to get information for a specific class.
   *
   * An empty value returns information for all classes of the business.
   *
   * @get get
   * @type {string}
   */
  this.k_class = "";

  /**
   * Defines if canceled schedules should be included in the result.
   *
   * If `true`, canceled schedules will be shown. Otherwise, this will be `false`.
   *
   * @get get
   * @type {boolean}
   */
  this.show_cancelled = false;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Classes_ClassView_ElementModel);

/**
 * @inheritDoc
 */
Wl_Classes_ClassView_ElementModel.prototype.config=function()
{
  return {"a_field":{"a_class_list":{"get":{"result":true}},"i_image_height":{"get":{"get":true}},"i_image_width":{"get":{"get":true}},"k_business":{"get":{"get":true}},"k_class":{"get":{"get":true}},"show_cancelled":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Classes_ClassView_ElementModel.instanceGet
 * @param {string} k_business The business key.
 * @returns {Wl_Classes_ClassView_ElementModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns class information including schedules, images, and booking settings for the specified business.
 *
 * Used by import tools to read the full class catalog for a business. Returns a map of all classes
 * (or a single class) with the information needed to replicate class data in an external system:
 * schedules, images, booking constraints, and descriptions.
 *
 * @function
 * @name Wl_Classes_ClassView_ElementModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
