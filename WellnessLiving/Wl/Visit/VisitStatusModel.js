/**
 * Gets visit status.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Visit_VisitStatusModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_visit,k_business";

  /**
   * @typedef {{}} Wl_Visit_VisitStatusModel_a_cancel_a_penalty
   * @property {boolean} is_flat `true` in a case of flat penalty type; `false` in a case of percentage penalty type.
   * @property {string} k_currency Currency .
   * @property {string} m_amount Penalty amount.
   */

  /**
   * @typedef {{}} Wl_Visit_VisitStatusModel_a_cancel
   * @property {?Wl_Visit_VisitStatusModel_a_cancel_a_penalty} a_penalty `null` if penalty must be not applied.
   * @property {boolean} can_cancel `true` if the booking can be canceled online by the specified user, `false` otherwise.
   * @property {boolean} is_flag `true` if the client's account will be flagged instead of charging a monetary fee, `false` otherwise.
   * @property {boolean} is_late `true` if the cancellation would be considered a late cancel, `false` otherwise.
   * @property {boolean} is_refund `true` if the visit credit (from the purchase option used to book) will be returned    to the user's profile after cancellation, `false` otherwise.
   */

  /**
   * Information about whether the given user can cancel an online booking and what
   * consequences the cancellation would have:
   *
   * A client that has come only by {@link Wl_Visit_VisitStatusModel.s_status_secret}, with no login or with no access of its
   * own to the visit, cannot cancel the visit: it gets `can_cancel` as `false` and the other values as empty.
   *
   * @get result
   * @type {Wl_Visit_VisitStatusModel_a_cancel}
   */
  this.a_cancel = undefined;

  /**
   * An array of service resources.
   *
   * The key refers to the `k_resource_type`. 
   * The value is an array with the following key: `k_resource`. 
   * The array element contains a nested array with `i_index` and `i_quantity`. 
   *
   * This will be empty if not set yet.
   *
   * @get result
   * @type {?string[]}
   */
  this.a_resource = null;

  /**
   * @typedef {{}} Wl_Visit_VisitStatusModel_a_resource_alias
   * @property {number} i_index Index of the resource on the layout.
   * @property {number} i_quantity Quantity of the resource on the layout.
   * @property {string} k_resource Resource .
   * @property {string} k_resource_type Resource type .
   * @property {string} text_alias Resource's custom name (alias) on the layout.
   * @property {string} text_title Resource's title.
   */

  /**
   * An array of service resources.
   *
   * Contains an extended data set, as well as a different format than {@link Wl_Visit_VisitStatusModel.a_resource}.
   *
   * Each element contains the following set of data:
   *
   * @get result
   * @type {?Wl_Visit_VisitStatusModel_a_resource_alias[]}
   */
  this.a_resource_alias = null;

  /**
   * The list of keys of staff members that conduct the class.
   *
   * @deprecated This field is deprecated. Use {@link Wl_Visit_VisitStatusModel.a_uid_staff} instead.
   * @get result
   * @type {string[]}
   */
  this.a_staff = undefined;

  /**
   * The list of user IDs of staff members that conduct the class.
   *
   * @get result
   * @type {string[]}
   */
  this.a_uid_staff = undefined;

  /**
   * The visit date and time in UTC and in MySQL format.
   *
   * @get result
   * @type {string}
   */
  this.dt_date = undefined;

  /**
   * The visit date in the location's time zone and in MySQL format.
   *
   * @get result
   * @type {string}
   */
  this.dtl_date = undefined;

  /**
   * The service duration (in minutes).
   *
   * @get result
   * @type {number}
   */
  this.i_duration = undefined;

  /**
   * The client's place in a waiting list.
   *
   * @get result
   * @type {number}
   */
  this.i_wait_spot = undefined;

  /**
   * The source of the visit or the visit change.
   * One of the {@link Wl_Mode_ModeSid} constants.
   * If you're unsure about the value to use, keep the default value.
   *
   * @get result
   * @post post
   * @see Wl_Mode_ModeSid
   * @type {?number}
   */
  this.id_mode = null;

  /**
   * The status of the visit.
   * One of the {@link Wl_Visit_VisitSid} constants.
   *
   * @get result
   * @post post
   * @see Wl_Visit_VisitSid
   * @type {number}
   */
  this.id_visit = 0;

  /**
   * The status of the visit from which the transition is made. One of the {@link Wl_Visit_VisitSid} constants.
   *
   * If the visit status is passed, it will be used to check with the actual status in the database.
   * If `null`, the visit hasn't yet passed.
   *
   * If the status of this parameter is out of date, the API call will refresh it.
   *
   * @post post,result,error
   * @see Wl_Visit_VisitSid
   * @type {?number}
   */
  this.id_visit_from = null;

  /**
   * The staff decision to charge (or not charge) a penalty when a client meets late cancel/no-show requirements.
   *
   * If `true`, a late cancel fee should be charged. Otherwise, this will be `false`.
   *
   * @post get
   * @type {boolean}
   */
  this.is_charge_fee = true;

  /**
   * Determines whether the visit is from an event.
   *
   * @get result
   * @type {boolean}
   */
  this.is_event = undefined;

  /**
   * Whether to send email notification.
   *
   * `true` - email notification will be sent.
   * `false` - email notification will not be sent.
   *
   * @post post
   * @type {boolean}
   */
  this.is_mail = false;

  /**
   * The choice about the make-up pass of an early or a late cancel under the Make-up Passes policy of the business.
   *
   * `true` to issue the make-up pass, `false` not to issue it. Accepted only for an early or a late cancel
   * (`id_visit`). 
   *
   * `null` to change the status without make-up passes, as for a visit that does not qualify for a pass.
   *
   * Without the privilege "Override make-up passes", which an administrator always has, only the default of the
   * policy is accepted: to issue the pass for an early cancel of a client below the maximum of active passes and the
   * purchase limit of the pass, not to issue it otherwise; a choice to issue the pass for a client at the maximum is
   * accepted too and issues no pass.
   * The choice to issue the pass is refused when the visit no longer qualifies or the client has reached the
   * purchase limit of the pass.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_makeup_issue = null;

  /**
   * Whether to send push notification.
   *
   * `true` - push notification will be sent.
   * `false` - push notification will not be sent.
   *
   * @post post
   * @type {boolean}
   */
  this.is_push = false;

  /**
   * Whether this visit is requested and requires staff confirmation.
   *
   * * `true` - visit is requested.
   * * `false` - visit is confirmed or denied or this is a system request.
   *
   * @get result
   * @type {boolean}
   */
  this.is_request = undefined;

  /**
   * Whether to send sms notification.
   *
   * `true` - sms notification will be sent.
   * `false` - sms notification will not be sent.
   *
   * @post post
   * @type {boolean}
   */
  this.is_sms = false;

  /**
   * The business key.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The class key.
   *
   * @get result
   * @type {string}
   */
  this.k_class = undefined;

  /**
   * The class period key.
   *
   * @get result
   * @type {string}
   */
  this.k_class_period = undefined;

  /**
   * The key of the location where visit provides.
   *
   * @get result
   * @type {string}
   */
  this.k_location = undefined;

  /**
   * The email pattern key.
   * If `null`, the live email pattern shouldn't be used.
   *
   * @post get
   * @type {?string}
   */
  this.k_mail_pattern_live = null;

  /**
   * The service key.
   * If 'null', the visit isn't from an appointment.
   *
   * @get result
   * @type {?string}
   */
  this.k_service = null;

  /**
   * The key of the staff providing the appointment.
   * If `null`, the visit isn't from an appointment (for example, the visit is from an asset).
   *
   * @deprecated This field is deprecated. Use {@link Wl_Visit_VisitStatusModel.uid_staff} instead.
   * @get result
   * @type {?string}
   */
  this.k_staff = null;

  /**
   * The time zone key.
   *
   * `null` if not set then use default timezone client.
   *
   * @get get
   * @type {?string}
   */
  this.k_timezone = null;

  /**
   * The visit key.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_visit = "";

  /**
   * The .ics file for adding the service to a phone calendar.
   *
   * @get result
   * @type {string}
   */
  this.s_calendar_file_content = undefined;

  /**
   * The temporary secret of the visit, which gives its status to a client that has no login or has no access of its
   * own to the visit. It is given with the visit by the receipt of the purchase, see
   * {@link Wl_Purchase_Receipt_PurchaseReceiptModel.a_purchase_item}, and expires in one hour. An empty value, a
   * secret that has expired or a secret of another visit gives nothing: the access is checked as without it. Only
   * the status is given by it, the visit cannot be changed, and the link to join a virtual visit is never given.
   *
   *
   * The value is passed in the query of a GET request, so it may be written to the access logs of the web server and
   * to the referrer of a page. The expiration in one hour and the access to one visit limit what a leaked value gives.
   *
   * Example: `1767225600-0f3a...`, where the number is the time of the expiration in UTC, and the rest is the
   * signature in 64 hexadecimal digits.
   *
   * @get get
   * @type {string}
   */
  this.s_status_secret = "";

  /**
   * The text abbreviation of the time zone.
   *
   * @get result
   * @type {string}
   */
  this.text_abbr_timezone = undefined;

  /**
   * The full address of the location for the visit (not the name of the location).
   *
   * @get result
   * @type {string}
   */
  this.text_location = undefined;

  /**
   * The main phone number of a Phone Call appointment, in the international E.164 format. It is the same value that
   * {@link Wl_Appointment_Phone_PhoneModel.text_phone} returns for the visit.
   *
   * Example: `+12025550123`.
   *
   * `null` if the visit has no number: a visit of a class, of an event or of a gym, an appointment that is not a
   * Phone Call, or a Phone Call with no saved number.
   *
   * @get result
   * @type {?string}
   */
  this.text_phone = null;

  /**
   * The reason the visit was canceled.
   *
   * @post get
   * @type {string}
   */
  this.text_reason = "";

  /**
   * The full name of the staff member who conducts this visit.
   * If there are several staff members conducting the visit, their names will all be listed and separated by commas.
   *
   * @get result
   * @type {string}
   */
  this.text_staff = undefined;

  /**
   * The service title.
   *
   * @get result
   * @type {string}
   */
  this.text_title = undefined;

  /**
   * User key who made a visit.
   * `null` for a guest visit.
   *
   * @get result
   * @type {?string}
   */
  this.uid = null;

  /**
   * The ID of the user who is the staff providing the appointment.
   * If `null`, the visit isn't from an appointment (for example, the visit is from an asset).
   *
   * @get result
   * @type {?string}
   */
  this.uid_staff = null;

  /**
   * The direct link to start class/event booking on the WellnessLiving website.
   * `null` for appointments/events/gym visits.
   *
   * @get result
   * @type {?string}
   */
  this.url_book_referral = null;

  /**
   * The shortened direct link to start class/event booking on the WellnessLiving website.
   * `null` for appointments/events/gym visits.
   *
   * @get result
   * @type {?string}
   */
  this.url_book_referral_short = null;

  /**
   * URL of virtual service. Empty if the visit is not virtual. Also empty for a virtual visit that is opened only by
   * {@link Wl_Visit_VisitStatusModel.s_status_secret}: the link holds the permanent secret of the visit.
   *
   * @get result
   * @type {string}
   */
  this.url_virtual_service = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Visit_VisitStatusModel);

/**
 * @inheritDoc
 */
Wl_Visit_VisitStatusModel.prototype.config=function()
{
  return {"a_field":{"a_cancel":{"get":{"result":true}},"a_resource":{"get":{"result":true}},"a_resource_alias":{"get":{"result":true}},"a_staff":{"get":{"result":true}},"a_uid_staff":{"get":{"result":true}},"dt_date":{"get":{"result":true}},"dtl_date":{"get":{"result":true}},"i_duration":{"get":{"result":true}},"i_wait_spot":{"get":{"result":true}},"id_mode":{"get":{"result":true},"post":{"post":true}},"id_visit":{"get":{"result":true},"post":{"post":true}},"id_visit_from":{"post":{"post":true,"result":true,"error":true}},"is_charge_fee":{"post":{"get":true}},"is_event":{"get":{"result":true}},"is_mail":{"post":{"post":true}},"is_makeup_issue":{"post":{"post":true}},"is_push":{"post":{"post":true}},"is_request":{"get":{"result":true}},"is_sms":{"post":{"post":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"k_class":{"get":{"result":true}},"k_class_period":{"get":{"result":true}},"k_location":{"get":{"result":true}},"k_mail_pattern_live":{"post":{"get":true}},"k_service":{"get":{"result":true}},"k_staff":{"get":{"result":true}},"k_timezone":{"get":{"get":true}},"k_visit":{"get":{"get":true},"post":{"get":true}},"s_calendar_file_content":{"get":{"result":true}},"s_status_secret":{"get":{"get":true}},"text_abbr_timezone":{"get":{"result":true}},"text_location":{"get":{"result":true}},"text_phone":{"get":{"result":true}},"text_reason":{"post":{"get":true}},"text_staff":{"get":{"result":true}},"text_title":{"get":{"result":true}},"uid":{"get":{"result":true}},"uid_staff":{"get":{"result":true}},"url_book_referral":{"get":{"result":true}},"url_book_referral_short":{"get":{"result":true}},"url_virtual_service":{"get":{"result":true}}}};
};

/**
 * @function
 * @name Wl_Visit_VisitStatusModel.instanceGet
 * @param {string} k_visit The visit key.
 * @param {string} k_business The business key.
 * @returns {Wl_Visit_VisitStatusModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Gets visit status.
 *
 * Returns full details for the specified visit, including date, duration, staff, location,
 * virtual service join URL, assigned resources, downloadable calendar data, and whether
 * the visit can still be cancelled. Handles class, appointment, and gym visit types. Used
 * to render the visit detail view and action buttons in the client portal. A visit of a class can also be read
 * without a login and without the access of the user by its temporary secret,
 * {@link Wl_Visit_VisitStatusModel.s_status_secret}. Such a visit has no link to join a virtual service. The phone number of
 * a Phone Call appointment is returned in {@link Wl_Visit_VisitStatusModel.text_phone}.
 *
 * @function
 * @name Wl_Visit_VisitStatusModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Changes visit status.
 *
 * Applies a status transition to the specified visit (for example, check-in, no-show, or
 * cancellation). Supports optimistic concurrency via an expected-from status, optional
 * late-cancel fee charging, and client notification flags. Requires backend access or
 * appropriate staff privileges.
 *
 * @function
 * @name Wl_Visit_VisitStatusModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
