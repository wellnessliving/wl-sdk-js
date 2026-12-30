/**
 * Gets schedule of business {@link Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.k_business} for day
 * {@link Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.dt_date}.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "dt_date,k_business,uid";

  /**
   * @typedef {{}} Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_config
   * @property {boolean} is_appointment_cancel_recurring If needed to show recurring canceled appointments on schedule.
   * @property {boolean} is_appointment_cancel_single If needed to show single canceled appointments on schedule.
   * @property {boolean} is_class_cancel If needed to show canceled classes on schedule.
   */

  /**
   * Configuration options for schedule.
   * Key is option name, value is boolean.
   *
   * May contain the following keys:
   *
   * @get get
   * @type {Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_config}
   */
  this.a_config = undefined;

  /**
   * @typedef {{}} Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_schedule_a_quiz
   * @property {number} id_status Response status ID. One of {@link Core_Quiz_Response_ResponseStatusSid} constants.
   * @property {boolean} is_hide Whether it's hidden. `true` quiz is hidden, `false` otherwise.
   * @property {boolean} is_require Whether it's required. `true` quiz is required, `false` otherwise.
   * @property {string} k_quiz Quiz key.
   * @property {string} k_quiz_login Quiz login key.
   * @property {string} k_quiz_response Quiz response key.
   * @property {string} text_title Quiz title.
   */

  /**
   * @typedef {{}} Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_schedule_a_appointment_visit_info
   * @property {number} id_visit Visit id. One of {@link Wl_Visit_VisitSid} constants.
   * @property {boolean} is_confirmed `true` means that appointment was requested and confirmed by the staff.
   * @property {boolean} is_deny `true` means that appointment was requested and denied by the staff.
   * @property {boolean} is_makeup_cancel `true` means that the visit was cancelled as Early Cancel (Make-up), with or without an issued make-up pass. `id_visit` is {@link Wl_Visit_VisitSid} in this case, as for a regular early cancel. `false` for any other status of the visit.
   * @property {boolean} is_notify_request_accept `true` means that the client will receive a notification, if appointment will be confirmed by the staff.
   * @property {boolean} is_notify_request_deny `true` means that the client will receive a notification, if appointment will be denied by the staff.
   * @property {boolean} is_request `true` means that appointment was requested, but not confirmed by the staff.
   */

  /**
   * @typedef {{}} Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_schedule_a_resource_padding
   * @property {number} i_padding_after Padding after each booking of the asset, in minutes. `0` if the asset has no padding after.
   * @property {number} i_padding_before Padding before each booking of the asset, in minutes. `0` if the asset has no padding before.
   */

  /**
   * @typedef {{}} Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_schedule_a_staff_info
   * @property {boolean} is_staff_change `true` means staff is substituted, `false` simple staff member.
   * @property {string} k_staff Staff key.  Returned only for applications in the `APPS_USE_OLD_K_STAFF` allow-list.
   * @property {string} text_staff Staff full name.
   * @property {string} uid_staff Staff user key.
   */

  /**
   * @typedef {{}} Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_schedule_o_series
   * @property {number[]} a_week The days of the week, sorted, one of {@link ADateWeekSid} each. For a weekly series, the days of the series. For a monthly series by the day of the week, the day of the week of the first session. Empty for the others.
   * @property {string} dl_booked_end The local date of the last session of the series that is booked and not cancelled. A session of a denied request is not counted. Empty if there is no such session.
   * @property {string} dl_end The local date when the series ends. For a series with an end date, this date. For a series of a number of sessions, the date of the last of these sessions. Empty for an ongoing series, and when the date can not be found.
   * @property {number} i_day_month The day of the month of a monthly series by the date. `0` for the others.
   * @property {number} i_period How many `id_period` units are between two repeats.
   * @property {number} i_week_month The number of the week in the month of a monthly series by the day of the week: from `1` to `4`, or `-1` for the last week. `0` for the others.
   * @property {number} id_end How the series ends. One of {@link RsRepeatEndSid}.
   * @property {number} id_period The unit of the repeat. One of {@link ADurationSid}: day, week, month or year.
   * @property {boolean} is_month `true` for a monthly series by the date, `false` otherwise.
   * @property {boolean} is_partial `true` if the series is not booked to its end: it is stopped, nothing is booked, an ongoing series is booked less than 30 days ahead, a series of a number of sessions is booked before `dl_end`, or a series with an end date is booked before its last planned session. `false` otherwise.
   * @property {boolean} is_stopped `true` if an ongoing series that is not cancelled can not be continued: its appointment type is deleted, or its staff member is removed. `false` otherwise.
   */

  /**
   * @typedef {{}} Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_schedule
   * @property {Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_schedule_a_appointment_visit_info} a_appointment_visit_info Additional visit information about this appointment. Empty array if it's a class.
   * @property {string[]} a_note List of notes.
   * @property {?Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_schedule_a_quiz} a_quiz List of quizzes. Has next structure:
   * @property {string[]} a_resource A list of assets involved in the session.
   * @property {Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_schedule_a_resource_padding} a_resource_padding Padding of the assets of `a_resource`. Keys are asset keys, values are: Classes are not padded. Whether to show the padding is up to the application.
   * @property {string[]} a_resource_removed List of removed assets involved in the session.
   * @property {string[]} a_staff A list of staff members who will conduct the session.
   * @property {Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_schedule_a_staff_info} a_staff_info Information about staff members who conduct this session. For applications in the `APPS_USE_OLD_K_STAFF` allow-list, keys are staff keys.
   * @property {string[]} a_uid_staff A list of staff members who will conduct the session. For an appointment of several staff members, every one of them: the main staff member first, then the others in their order.
   * @property {string[]} a_user For appointments, this is a list of the names of users who are scheduled to attend the session.
   * @property {string[]} a_virtual_location List of virtual locations.
   * @property {string} dt_confirm Confirmation date for appointment in MySQL format. Will be zero date + time in case appointment is not yet confirmed by client.
   * @property {string} dt_date The date/time of the session in UTC.
   * @property {string} dt_date_cancel The date/time when the session was canceled in UTC. Only used for appointments.
   * @property {string} dt_date_local The date/time of the session in local time.
   * @property {boolean} has_quiz_uncompleted `true` if has uncompleted quizzes, `false` otherwise.
   * @property {number} i_addon The number of addons for the current appointment. Set only if the current session is an appointment.
   * @property {number} i_book The number of clients booked into the session.
   * @property {number} i_capacity The maximum capacity of the session.
   * @property {number} i_duration The duration of the session in minutes.
   * @property {number} i_padding_after The padding time after the session in minutes. Only used for appointments.
   * @property {number} i_padding_before The padding time before the session in minutes. Only used for appointments.
   * @property {number} i_start The start time in minutes after midnight. For example, a class starting at 10:30 in the morning local time will have an `i_start` value of 630.
   * @property {number} i_wait Count clients on waitlist.
   * @property {number} id_option Appointment title display style.  Set only for appointments, for others it will be equal to 0.  Constants from {@link Wl_Schedule_Design_OptionSid}.
   * @property {number} id_service The ID of the service type. One of {@link RsServiceSid} constants.
   * @property {boolean} is_arrive For appointments: `true` if user has checked-in; `false` otherwise. For classes always `null`.
   * @property {boolean} is_class_view `true` if this class or event session is visible only through the "View other staff schedules" permission and must be shown read-only (no attendance roster, no booked client identities, and no edit, cancel, reschedule, or booking actions); `false` otherwise.
   * @property {boolean} is_pay For appointments: `true` if appointment is paid; `false` otherwise. For classes always `null`.
   * @property {boolean} is_phone_call For appointments: `true` if the appointment was booked as a Phone Call; `false` otherwise. This is the type of the service at the time of booking, so it stays `true` after the service is switched to another type. For classes and events always `false`.
   * @property {boolean} is_repeat For appointments: `true` if appointment is recurring; `false` otherwise. For classes always `null`.
   * @property {boolean} is_ticket `true` if the session belongs to a ticketed event, `false` otherwise. Always `false` for classes, appointments, assets and events that are not ticketed.
   * @property {boolean} is_virtual_service `true` - If the business has at least one virtual service, `false` - otherwise.
   * @property {string} k_appointment The appointment key.  If the session isn't an appointment, this will be `0`.
   * @property {string} k_class The class key.  If the session isn't a class, this will be `0`.
   * @property {string} k_class_period The class period key.  If the session isn't a class, this will be `0`.
   * @property {string} k_location The location key for where the session takes place.
   * @property {string} k_service This is the key of the appointment type, while `k_appointment` is the specific instance.
   * @property {Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_schedule_o_series} o_series The series of a recurring appointment. Present only when `is_repeat` is `true`:
   * @property {string} s_title The name of the session.
   * @property {boolean} show_quiz_icon `true` when need show quiz icon, `false` otherwise.
   * @property {number} t_business_end The latest time the business where the session takes place, closes. In Unix format.
   * @property {number} t_business_start The earliest time the business where the session takes place, opens. In Unix format.
   * @property {string} text_alert Alert message.
   * @property {string} text_color_background The background color in hex representation as used on WellnessLiving.
   * @property {string} text_color_border The border color in hex representation as used on WellnessLiving.
   * @property {string} text_quiz_title Title for quiz icon.
   * @property {string} url_image URL to image. Empty if image not exist.
   */

  /**
   * The sessions present on the business schedule. These are sorted chronologically in ascending order.
   * Every element has the following keys:
   *
   * @get result
   * @type {Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel_a_schedule[]}
   */
  this.a_schedule = undefined;

  /**
   * The end date of the range from which the list of schedule sessions should be retrieved.
   *
   * This will be `null` if the range has no end date. If this value is used,
   * {@link Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.dt_date} should not be set.
   *
   * @get get
   * @type {string}
   */
  this.dl_end = "";

  /**
   * The start date of the range from which the list of scheduled sessions should be retrieved.
   *
   * This will be `null` if the range has no start date. If this value is used,
   * {@link Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.dt_date} should not be set.
   *
   * @get get
   * @type {string}
   */
  this.dl_start = "";

  /**
   * The date of the sessions in Coordinated Universal Time (UTC) and MySQL format.
   *
   * If this value is used, then
   * {@link Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.dl_end} and
   * {@link Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.dl_start} should not be set.
   *
   * @get get
   * @type {string}
   */
  this.dt_date = "";

  /**
   * `true` - If the business has at least one virtual service, `false` - otherwise.
   *
   * @get result
   * @type {boolean}
   */
  this.is_virtual_service = undefined;

  /**
   * Business key.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * User key.
   *
   * @get get
   * @type {string}
   */
  this.uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel);

/**
 * @inheritDoc
 */
Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.prototype.config=function()
{
  return {"a_field":{"a_config":{"get":{"get":true}},"a_schedule":{"get":{"result":true}},"dl_end":{"get":{"get":true}},"dl_start":{"get":{"get":true}},"dt_date":{"get":{"get":true}},"is_virtual_service":{"get":{"result":true}},"k_business":{"get":{"get":true}},"uid":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.instanceGet
 * @param {string} dt_date The date of the sessions in Coordinated Universal Time (UTC) and MySQL format. If this value is used, then {@link Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.dl_end} and {@link Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.dl_start} should not be set.
 * @param {string} k_business Business key.
 * @param {string} uid User key.
 * @returns {Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Gets schedule of business {@link Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.k_business} for day
 * {@link Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.dt_date}.
 *
 * Returns all classes and appointments scheduled for the given business on the specified date,
 * sorted chronologically. Supports both single-day and date-range modes, and includes full
 * session details such as staff, visit counts, assets, and class images.
 *
 * @function
 * @name Wl_Schedule_ScheduleList_StaffApp_ScheduleListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
