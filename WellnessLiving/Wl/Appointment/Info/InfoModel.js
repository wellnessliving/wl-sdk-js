/**
 * Gets information about appointment.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Appointment_Info_InfoModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_appointment";

  /**
   * @typedef {{}} Wl_Appointment_Info_InfoModel_a_next
   * @property {boolean} can_view `true` if employees (staff) can view this appointment, `false` otherwise.
   * @property {string} dt_date_local Start date and time of the next appointment in local time in MySQL format.
   * @property {boolean} has_note `true` if visit has a note, `false` otherwise.
   * @property {number} i_duration Duration of the next appointment in minutes.
   * @property {string} k_appointment Next appointment key.
   * @property {string} k_visit Visit key of next appointment.
   * @property {string} text_appointment_title Title of next appointment.
   * @property {string} text_staff_name Name of the staff member. For a request from the back office of the business, the full first and last name,   for example `Alice Smith`. Otherwise in the form that the business shows to clients (the setting of the   business, one of {@link Wl_Schedule_Design_StaffNameSid} constants). <p>Empty if no staff assigned.</p>
   */

  /**
   * Next appointment data, or empty array if there are no appointments in the future:
   *
   * @get result
   * @type {Wl_Appointment_Info_InfoModel_a_next}
   */
  this.a_next = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Info_InfoModel_a_previous
   * @property {boolean} can_view `true` if employees (staff) can view this appointment, `false` otherwise.
   * @property {string} dt_date_local Start date and time of the previous appointment in local time in MySQL format.
   * @property {boolean} has_note `true` if visit has a note, `false` otherwise.
   * @property {number} i_duration Duration of the previous appointment in minutes.
   * @property {string} k_appointment Previous appointment key.
   * @property {string} k_visit Visit key of previous appointment.
   * @property {string} text_appointment_title Title of previous appointment.
   * @property {string} text_staff_name Name of the staff member. For a request from the back office of the business, the full first and last name,   for example `Alice Smith`. Otherwise in the form that the business shows to clients (the setting of the   business, one of {@link Wl_Schedule_Design_StaffNameSid} constants). <p>Empty if no staff assigned.</p>
   */

  /**
   * Previous appointment data, or empty array if there are no appointments in the past:
   *
   * @get result
   * @type {Wl_Appointment_Info_InfoModel_a_previous}
   */
  this.a_previous = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Info_InfoModel_a_question
   * @property {number} i_size Size of rows for answer.
   * @property {boolean} is_multiple `true` if `i_size` greater than 1, `false` otherwise. Can be empty if answer is loaded.
   * @property {string} s_answer Answer for `s_question`.
   * @property {string} s_key Answer key.
   * @property {string} s_question Question.
   */

  /**
   * List of questions and answers:
   *
   * @get result
   * @type {Wl_Appointment_Info_InfoModel_a_question[]}
   */
  this.a_question = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Info_InfoModel_a_repeat
   * @property {number[]} a_week Days of week to repeat appointment. Constants from {@link ADateWeekSid}.
   * @property {string} dl_edit_from Start date for range edit in location timezone.   This is a current appointment date.
   * @property {string} dl_edit_to End date for range edit in location timezone.   This is a date of last created appointment in repeatable group.
   * @property {string} dl_end Date when the repeat cycle stops, in location timezone. Empty if the repeat cycle does not stop at a certain date.
   * @property {string} dl_end_plan Planned end date of the series, in location timezone. For a series that stops at a certain date, this is that date. For a series that stops after a number of occurrences, this is the date of the last occurrence, computed from the repeat settings of the series, not from the booked appointments. Empty for a series that does not stop, or when the date can not be computed.
   * @property {number} i_occurrence Number of occurrences after that the repeat cycle stops. `0` if the repeat cycle does not stop after a certain number of occurrences.
   * @property {number} i_period Frequency of the repeats. For example, `2` for every second week.
   * @property {number} id_end Type of repeat cycle end. One of {@link RsRepeatEndSid} constants.
   * @property {number} id_period Measurement unit of `i_period`. One of {@link ADurationSid} constants.
   * @property {boolean} is_month `true` if the appointment repeats monthly at the same date. `false` if the appointment repeats monthly at the same week day or does not repeat monthly.
   * @property {boolean} is_stopped `true` if the series does not stop, is not cancelled by staff, and no longer books new occurrences because its service is deleted or its staff member is removed. Always `false` for a series that stops at a certain date or after a number of occurrences, and for a cancelled series.
   * @property {string} s_time Current appointment local start time in MySQL time format (`HH:MM:SS`).  <p><b>WARNING!</b></p>  <p>If the session you are starting the reschedule with was previously changed, its time may NOT match  the time of the remaining sessions.</p>
   */

  /**
   * Repeat settings for appointment reschedule.
   *
   * Empty array for non-recurring appointment.
   *
   * Has next keys:
   *
   * @get result
   * @type {Wl_Appointment_Info_InfoModel_a_repeat}
   */
  this.a_repeat = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Info_InfoModel_a_request_answer
   * @property {number} id_request_status How the request was answered: accepted or denied. One of {@link RsAppointmentRequestSid} constants, `APPROVE` or `DENY`.
   * @property {?string} text_name Full name of the user who answered, `null` if the answer came without a user.
   * @property {?string} uid_answer Key of the user who answered, a staff member of the appointment as a rule, `null` if the answer came without a user.
   */

  /**
   * How the request of the appointment was answered and who answered it, or `null` if the appointment was not
   * requested or its request is not answered yet: 
   *
   * The first answer counts for every staff member of an appointment of several staff members, so this tells a
   * staff member who answers later that the request was answered already, by whom and how. It is given to a staff
   * member of the business or an administrator only, `null` for a client.
   *
   * @get result
   * @type {?Wl_Appointment_Info_InfoModel_a_request_answer}
   */
  this.a_request_answer = null;

  /**
   * @typedef {{}} Wl_Appointment_Info_InfoModel_a_resource
   * @property {number} i_color_background Background color of the asset as an integer (RGB).
   * @property {number} i_color_border Border color of the asset as an integer (RGB).
   * @property {number} i_index Index of the booked asset slot.
   * @property {boolean} is_remove `true` if the asset was removed from the booking, `false` otherwise.
   * @property {string} k_resource Asset key.
   * @property {string} k_resource_type Asset category key.
   * @property {string} s_resource Asset name.
   * @property {string} s_resource_type Asset category name.
   * @property {string} text_resource_alias Display alias for the asset slot, if configured.
   */

  /**
   * List of assets used by this appointment. Each element contains:
   *
   * @get result
   * @type {Wl_Appointment_Info_InfoModel_a_resource[]}
   */
  this.a_resource = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Info_InfoModel_a_shop_product_option_a_login_product
   * @property {string} k_login_product Purchased product key.
   */

  /**
   * @typedef {{}} Wl_Appointment_Info_InfoModel_a_shop_product_option
   * @property {Wl_Appointment_Info_InfoModel_a_shop_product_option_a_login_product} a_login_product List of purchased product keys. Empty if no products were purchased. Each element:
   * @property {string} k_login_product Deprecated, always `null`.
   * @property {string} k_shop_product Primary key of add-on.
   * @property {string} k_shop_product_option Add-on option.
   * @property {string} m_amount Price that it adds to an appointment.
   */

  /**
   * List of appointment add-ons. Every element has next keys:
   *
   * @get result
   * @type {Wl_Appointment_Info_InfoModel_a_shop_product_option[]}
   */
  this.a_shop_product_option = undefined;

  /**
   * Staff members who conduct this appointment: the main staff member first (the one of `uid_staff`), then the
   * others in their order. Empty if no staff member conducts it (an asset is booked).
   *
   * @get result
   * @type {string[]}
   */
  this.a_uid_staff_list = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Info_InfoModel_a_visit_note
   * @property {?number} id_note Type of the note. One of {@link Wl_Visit_Note_Sid_NoteSid} constants.
   * @property {string} text_preview Text of a quick note without HTML tags, shortened to 100 characters with three dots at the end . An empty string for a SOAP note and for a quick note without text.
   */

  /**
   * Preview of the note of the visit of this appointment, as the staff see it when they hover over the appointment
   * on the schedule.
   *
   * `null` if the visit has no note, if the current user may not view the appointment as staff (a client who
   * reads their own appointment), if the current user is an admin of `WellnessLiving`, and if the current user is
   * staff who have neither the privilege to view nor the privilege to edit the notes of visits. Otherwise:
   *
   * @get result
   * @type {?Wl_Appointment_Info_InfoModel_a_visit_note}
   */
  this.a_visit_note = null;

  /**
   * Date/time of appointment in location timezone.
   *
   * @get result
   * @type {string}
   */
  this.dt_date_local = undefined;

  /**
   * Date and time when the booking was made, in UTC, in MySQL format.
   *
   * Returned only to staff with the privilege to view the appointment.
   * `null` for every other user, or when the date of the booking is not known.
   *
   * @get result
   * @type {?string}
   */
  this.dtu_book = null;

  /**
   * The date and time when the appointment was cancelled, in UTC in MySQL format, for example `2026-03-06 09:00:00`.
   *
   * An empty string if the appointment is not cancelled (also if it is marked as a no-show and was not cancelled),
   * and if the current user has no staff access to the appointment (a client who reads their own appointment).
   *
   * @get result
   * @type {string}
   */
  this.dtu_cancel = undefined;

  /**
   * Background color of the appointment on the schedule (RGB).
   *
   * Uses the service color, or the asset color for a booking with no service.
   *
   * @get result
   * @type {number}
   */
  this.i_color_background = undefined;

  /**
   * Border color of the appointment on the schedule (RGB).
   *
   * Uses the service color, or the asset color for a booking with no service.
   *
   * @get result
   * @type {number}
   */
  this.i_color_border = undefined;

  /**
   * Appointment duration (in minutes).
   *
   * @get result
   * @type {?number}
   */
  this.i_duration = null;

  /**
   * Index of booked asset.
   *
   * @get result
   * @type {?number}
   */
  this.i_index = null;

  /**
   * Status of appointment payment. One of {@link RsAppointmentPaySid} constants.
   *
   * @get result
   * @see RsAppointmentPaySid
   * @type {number}
   */
  this.id_appointment_pay = undefined;

  /**
   * Virtual provider ID.
   *
   * `null` for non-virtual services.
   *
   * @get result
   * @see Wl_Virtual_VirtualProviderSid
   * @type {?number}
   */
  this.id_virtual_provider = null;

  /**
   * Whether a user marked the appointment as cancelled or as a no-show.
   *
   * `true` if a user marked it: a staff member, or a user who is not an active staff member of the business (then
   * `text_cancel_name` is `Admin`). `false` if no user marked it: the automatic attendance tracking did, or the
   * system removed a request of the appointment that was neither approved nor denied (then `text_cancel_name` says
   * that the request was not paid or approved in time). The schedule shows the first case as "Marked as ... by ..."
   * and the second one as "Marked as ... via ...".
   *
   * Also `false` if the appointment is not marked as cancelled (early or late) or as a no-show, and if the current
   * user has no staff access to the appointment (a client who reads their own appointment).
   *
   * @get result
   * @type {boolean}
   */
  this.is_cancel_staff = undefined;

  /**
   * Whether the booking was made as a Phone Call.
   *
   * This is the type of the service at the time of booking. It stays `true` after the service is switched to another type,
   * so it can differ from `id_virtual_provider`. `false` otherwise (in-person, virtual, class visits).
   *
   * @get result
   * @type {boolean}
   */
  this.is_phone_call = undefined;

  /**
   * Whether the service is virtual.
   *
   * `null` for non-virtual services.
   *
   * @get result
   * @type {boolean}
   */
  this.is_virtual = undefined;

  /**
   * Appointment key to get information for.
   *
   * @get get
   * @type {string}
   */
  this.k_appointment = "";

  /**
   * Location key.
   *
   * @get result
   * @type {string}
   */
  this.k_location = undefined;

  /**
   * Purchased promotion which provides this appointment.
   *
   * @get result
   * @type {?string}
   */
  this.k_login_promotion = null;

  /**
   * Asset key.
   *
   * @get result
   * @type {?string}
   */
  this.k_resource = null;

  /**
   * Asset category key.
   *
   * @get result
   * @type {?string}
   */
  this.k_resource_type = null;

  /**
   * Service key.
   *
   * @get result
   * @type {?string}
   */
  this.k_service = null;

  /**
   * Service category key.
   *
   * @get result
   * @type {?string}
   */
  this.k_service_category = null;

  /**
   * Purchased drop-in which provides this appointment.
   *
   * @get result
   * @type {?string}
   */
  this.k_session_pass = null;

  /**
   * Staff member who conducts this appointment.
   *
   * Deprecated: returned only for a limited list of third-party apps to keep backward compatibility.
   * Use `uid_staff` instead.
   *
   * @get result
   * @type {?string}
   */
  this.k_staff = null;

  /**
   * Who made the booking, as plain text, the same as the class roster shows it.
   *
   * The full name of the staff member, the client or the relative who booked, or a label such as `AI`, `GymPass`,
   * `System` or `Admin`. The labels are translated into the language of the user.
   *
   * Returned only to staff with the privilege to view the appointment.
   * `null` for every other user.
   *
   * @get result
   * @type {?string}
   */
  this.text_book_by = null;

  /**
   * Who marked the appointment as cancelled or as a no-show, translated to the language of the current user.
   *
   * The full name of the staff member who marked it. `Admin` if the user who marked it is not an active staff member
   * of the business. If no user marked it (see `is_cancel_staff`): `automatic removal of a request that was not paid
   * or approved in time` if the system removed a request of the appointment that was neither approved nor denied,
   * and `automatic attendance tracking` otherwise.
   *
   * An empty string if the appointment is not marked as cancelled (early or late) or as a no-show, and if the
   * current user has no staff access to the appointment (a client who reads their own appointment).
   *
   * @get result
   * @type {string}
   */
  this.text_cancel_name = undefined;

  /**
   * The reason of the cancel, as it was entered when the appointment was cancelled.
   *
   * An empty string if no reason was given, if the appointment is not marked as cancelled (early or late) or as a
   * no-show, and if the current user has no staff access to the appointment (a client who reads their
   * own appointment).
   *
   * @get result
   * @type {string}
   */
  this.text_cancel_reason = undefined;

  /**
   * Phone number the staff calls for this Phone Call booking.
   *
   * The number in the international E.164 format, for example `+15550101001`.
   * `null` if the booking is not a Phone Call or has no number.
   * The number is returned wherever the appointment is returned, like the meeting link of a virtual appointment.
   *
   * @get result
   * @type {?string}
   */
  this.text_phone = null;

  /**
   * Title of the appointment.
   *
   * @get result
   * @type {string}
   */
  this.text_title = undefined;

  /**
   * User for whom this appointment was booked.
   *
   * @get result
   * @type {string}
   */
  this.uid_appointment = undefined;

  /**
   * User who made the booking.
   *
   *
   * Returned only to staff with the privilege to view the appointment.
   * `null` for every other user, or when the booking has no author (a booking of the system or an import).
   *
   * @get result
   * @type {?string}
   */
  this.uid_book = null;

  /**
   * Staff member who conducts this appointment.
   *
   * @get result
   * @type {?string}
   */
  this.uid_staff = null;

  /**
   * The absolute URL of the profile of the staff member named in `text_cancel_name`, for example
   * `https://example.com/rs/staff-edit.html?uid_staff=12345`.
   *
   * An empty string if `text_cancel_name` is not the name of an active staff member of the business, if the
   * appointment is not marked as cancelled (early or late) or as a no-show, and if the current user has no staff
   * access to the appointment (a client who reads their own appointment).
   *
   * @get result
   * @type {string}
   */
  this.url_cancel_staff = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Appointment_Info_InfoModel);

/**
 * @inheritDoc
 */
Wl_Appointment_Info_InfoModel.prototype.config=function()
{
  return {"a_field":{"a_next":{"get":{"result":true}},"a_previous":{"get":{"result":true}},"a_question":{"get":{"result":true}},"a_repeat":{"get":{"result":true}},"a_request_answer":{"get":{"result":true}},"a_resource":{"get":{"result":true}},"a_shop_product_option":{"get":{"result":true}},"a_uid_staff_list":{"get":{"result":true}},"a_visit_note":{"get":{"result":true}},"dt_date_local":{"get":{"result":true}},"dtu_book":{"get":{"result":true}},"dtu_cancel":{"get":{"result":true}},"i_color_background":{"get":{"result":true}},"i_color_border":{"get":{"result":true}},"i_duration":{"get":{"result":true}},"i_index":{"get":{"result":true}},"id_appointment_pay":{"get":{"result":true}},"id_virtual_provider":{"get":{"result":true}},"is_cancel_staff":{"get":{"result":true}},"is_phone_call":{"get":{"result":true}},"is_virtual":{"get":{"result":true}},"k_appointment":{"get":{"get":true}},"k_location":{"get":{"result":true}},"k_login_promotion":{"get":{"result":true}},"k_resource":{"get":{"result":true}},"k_resource_type":{"get":{"result":true}},"k_service":{"get":{"result":true}},"k_service_category":{"get":{"result":true}},"k_session_pass":{"get":{"result":true}},"k_staff":{"get":{"result":true}},"text_book_by":{"get":{"result":true}},"text_cancel_name":{"get":{"result":true}},"text_cancel_reason":{"get":{"result":true}},"text_phone":{"get":{"result":true}},"text_title":{"get":{"result":true}},"uid_appointment":{"get":{"result":true}},"uid_book":{"get":{"result":true}},"uid_staff":{"get":{"result":true}},"url_cancel_staff":{"get":{"result":true}}}};
};

/**
 * @function
 * @name Wl_Appointment_Info_InfoModel.instanceGet
 * @param {string} k_appointment Appointment key to get information for.
 * @returns {Wl_Appointment_Info_InfoModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Gets information about appointment.
 *
 * Returns detailed information about the specified appointment, including service details, staff member,
 * date and time in the location's timezone, booking status, client information, and any associated
 * assets or add-ons. Access is validated against the current user's permissions.
 *
 * @function
 * @name Wl_Appointment_Info_InfoModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
