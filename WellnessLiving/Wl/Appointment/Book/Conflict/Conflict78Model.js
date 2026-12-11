/**
 * Gets booking conflicts.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Appointment_Book_Conflict_Conflict78Model()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Appointment_Book_Conflict_Conflict78Model_a_conflict_a_session_a_client
   * @property {string} text_name Full name of the client, or the word "Walk-in" for a walk-in.
   * @property {?string} uid Key of the client. `null` for a walk-in.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Conflict_Conflict78Model_a_conflict_a_session
   * @property {Wl_Appointment_Book_Conflict_Conflict78Model_a_conflict_a_session_a_client} a_client The clients who hold the session, one for each booked, attended or pending visit, in the order of the   visits:
   * @property {string[]} a_uid_wait The clients of the request who are already on the wait list of the session, in the order of the request.
   * @property {number} i_wait Number of the clients on the wait list of the session, including the clients awaiting   confirmation.
   * @property {number} i_wait_confirm Number of the clients on the wait list of the session who are awaiting confirmation, and only   them.
   * @property {boolean} is_wait_enabled `true` if the wait list of the service is on, so clients may be added to the wait list of the session;   `false` otherwise.
   * @property {boolean} is_wait_full `true` if no client may join the session, also not by the wait list: the wait list is full, or the wait   lists are off and the session is full. `false` otherwise.
   * @property {string} k_appointment Key of the appointment of the session, the lowest key among its appointments with a booked, attended   or pending visit.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Conflict_Conflict78Model_a_conflict
   * @property {string[]} a_resource Titles of assets that cause the conflict. Not empty only if the conflict is caused by assets.
   * @property {Wl_Appointment_Book_Conflict_Conflict78Model_a_conflict_a_session} a_session The appointment session that makes the staff member busy: an appointment of the same service, staff member, location and start time that other clients already hold, and that has no room for the clients of the request. Given only for a conflict of the staff member of a service booking, and only to a user who may book appointments for other clients in the business. Absent for every other conflict and for the other users.
   * @property {string} dt_date_global Date and time of the conflict in UTC, in MySQL format.
   * @property {string} dt_date_local Date and time of the conflict in the location timezone, in MySQL format.
   * @property {string} html_title Message describing a client age restriction conflict, already HTML-escaped.
   * @property {boolean} is_age_conflict `true` if the conflict is caused by a client age restriction.
   * @property {boolean} is_holiday `true` if the conflict is caused by a holiday, `false` for another reason.
   * @property {boolean} is_staff_conflict `true` if the conflict is caused by the staff member's working hours, `false` for another reason.
   * @property {string} k_staff Staff member key, kept only for applications still using the deprecated legacy staff identifier.
   * @property {string} text_staff Name of the staff member who conducts the appointment.
   * @property {string} uid User ID of the client whose age restriction caused the conflict.
   * @property {string} uid_staff Staff member user ID resolved for the conflict entry.
   */

  /**
   * List of appointment booking conflicts.
   *
   * @get result
   * @type {Wl_Appointment_Book_Conflict_Conflict78Model_a_conflict[]}
   */
  this.a_conflict = undefined;

  /**
   * List of add-ons.
   *
   * @get get
   * @type {string[]}
   */
  this.a_product = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Conflict_Conflict78Model_a_repeat
   * @property {number[]} a_week Days of week when the appointment repeats. One of {@link ADateWeekSid} constants.    Empty if the appointment does not repeat weekly.
   * @property {string} dl_end Date when the repeat cycle stops. Empty if the repeat cycle does not stop at a certain date.
   * @property {number} i_occurrence Number of occurrences after which the repeat cycle stops. Empty if the repeat cycle does    not stop after a certain number of occurrences.
   * @property {number} i_period Frequency of the repeat cycle.
   * @property {number} id_period Measurement unit of `i_period`. One of {@link ADurationSid} constants.
   * @property {boolean} is_month `true` if the appointment repeats monthly on the same date, `false` if it repeats    monthly on the same day of the week, `null` if the appointment does not repeat monthly.
   */

  /**
   * Data of appointment repeat.
   * See key `a_repeat` of {@link Wl_Appointment_Book_Finish_FinishModel.a_book_data} for details.
   *
   * `null` if repeat is not required. Empty array if the appointment is not recurring, otherwise:
   *
   * @get get
   * @type {?Wl_Appointment_Book_Conflict_Conflict78Model_a_repeat}
   */
  this.a_repeat = null;

  /**
   * @typedef {{}} Wl_Appointment_Book_Conflict_Conflict78Model_a_resource
   * @property {number} i_index Asset index in layout.
   * @property {string} k_resource Asset key.
   */

  /**
   * List of assets.
   *
   *
   * May be specified for service booking only.
   *
   * @get get
   * @type {Wl_Appointment_Book_Conflict_Conflict78Model_a_resource[]}
   */
  this.a_resource = undefined;

  /**
   * List of user keys to book appointments.
   * There may be empty values in this list, which means that this is a walk-in.
   *
   * @get get
   * @type {string[]}
   */
  this.a_uid = undefined;

  /**
   * The staff members who conduct the appointment together, in their order, the main one first.
   *
   *
   * For an appointment type with several staff members on one appointment. Every staff member of the list is
   * checked, and every one who is not free is a conflict of his own, which names him by `uid_staff` and
   * `text_staff`, so one date may have several conflicts. A holiday and the assets do not depend on the staff
   * member, and come once, in the conflict of the main staff member. If {@link Wl_Appointment_Book_Conflict_Conflict78Model.uid_staff} is given
   * too, it must be the first of the list.
   *
   * Every staff member of the list must provide the appointment type, otherwise the request is refused with the
   * error `staff-not-service`. A list of 2 or more staff members is refused with the error `staff-multiple-off`
   * while the business cannot book several staff members on one appointment yet.
   *
   * Not for an asset booking. Empty to search for {@link Wl_Appointment_Book_Conflict_Conflict78Model.uid_staff} alone.
   *
   * @get get
   * @type {string[]}
   */
  this.a_uid_staff_list = undefined;

  /**
   * New weekdays for a weekly forward reschedule, constants of {@link ADateWeekSid}.
   * Empty to keep the current weekdays.
   *
   * @get get
   * @type {number[]}
   */
  this.a_week = undefined;

  /**
   * First local date of the bounded reschedule range, in MySQL format.
   * Required for {@link Wl_Appointment_Edit_EditRangeSid}; empty otherwise.
   *
   * @get get
   * @type {string}
   */
  this.dl_edit_from = "";

  /**
   * Last local date of the bounded reschedule range, in MySQL format.
   * Required for {@link Wl_Appointment_Edit_EditRangeSid}; empty otherwise.
   *
   * @get get
   * @type {string}
   */
  this.dl_edit_to = "";

  /**
   * Date/time of appointment. In location timezone.
   *
   * @get get
   * @type {string}
   */
  this.dt_date = "";

  /**
   * Appointment duration.
   * Must be specified for asset booking only.
   *
   * @get get
   * @type {number}
   */
  this.i_duration = 0;

  /**
   * Scope of a staff reschedule of a recurring appointment.
   *
   * Omitted or {@link Wl_Appointment_Edit_EditRangeSid} keeps the existing single-session behavior.
   * A wider scope keeps each session's calendar date and checks its new time in the destination location.
   * Each returned `dt_date_global` is the key of that session's conflict solution on the write.
   *
   * @get get
   * @see Wl_Appointment_Edit_EditRangeSid
   * @type {number}
   */
  this.id_edit_range = 1;

  /**
   * If `true`, the client is a walk-in. Otherwise, this will be `false`.
   *
   * @get get
   * @type {boolean}
   */
  this.is_walk_in = false;

  /**
   * Keys of the selected add-ons of the appointment, in JSON.
   *
   * For example `["12","34"]`. An empty string or an empty list if the appointment is booked without add-ons. The
   * add-ons are services that are linked to the appointment as its add-ons. They run after the appointment, and the
   * staff member of the appointment conducts them.
   *
   * @get get
   * @type {string}
   */
  this.json_service_addon = "";

  /**
   * Appointment key. Empty for a new appointment.
   *
   * @get get
   * @type {string}
   */
  this.k_appointment = "";

  /**
   * A session of a recurring series to extend. Empty for a booking that does not extend a series.
   *
   * Given, the request checks the new sessions of the series as {@link Wl_Appointment_Book_Finish_FinishMultipleModel.a_book_data} books them
   * (key `k_appointment_extend` of a provider): `dt_date` is the first new session, `a_repeat` has only the new end
   * of the series (`id_end` with `i_occurrence`, the new total of the sessions, or with `dl_end`, the new last day),
   * and the pattern, the staff member and the time of the sessions are the ones of the series. The conflicts are
   * the ones of the new sessions alone. Requires exactly one client, who is the client of the series, a staff
   * member with access to the back office, no `k_appointment` and no `id_edit_range` other than
   * {@link Wl_Appointment_Edit_EditRangeSid}.
   *
   * @get get
   * @type {string}
   */
  this.k_appointment_extend = "";

  /**
   * Location to show available appointment booking schedule.
   *
   * @get get,result
   * @type {string}
   */
  this.k_location = "";

  /**
   * Asset key. Empty for service booking.
   *
   * @get get
   * @type {string}
   */
  this.k_resource = "";

  /**
   * Service key. Empty for asset booking.
   *
   * @get get
   * @type {string}
   */
  this.k_service = "";

  /**
   * Staff member key.
   *
   * @deprecated Use {@link Wl_Appointment_Book_Conflict_Conflict56Model.uid_staff}.
   * @get get
   * @type {string}
   */
  this.k_staff = "";

  /**
   * The user key.
   *
   * This field is used if the client books for himself or for the relative.
   *
   * This field is incorrect to use for guest booking since in this case the client will be checked as a relative.
   *
   * In case of a group booking or a guest booking, the key of the client who is making the booking is set here.
   *
   * @get get
   * @type {string}
   */
  this.uid = "";

  /**
   * Staff member user key.
   *
   * @get get
   * @type {string}
   */
  this.uid_staff = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Appointment_Book_Conflict_Conflict78Model);

/**
 * @inheritDoc
 */
Wl_Appointment_Book_Conflict_Conflict78Model.prototype.config=function()
{
  return {"a_field":{"a_conflict":{"get":{"result":true}},"a_product":{"get":{"get":true}},"a_repeat":{"get":{"get":true}},"a_resource":{"get":{"get":true}},"a_uid":{"get":{"get":true}},"a_uid_staff_list":{"get":{"get":true}},"a_week":{"get":{"get":true}},"dl_edit_from":{"get":{"get":true}},"dl_edit_to":{"get":{"get":true}},"dt_date":{"get":{"get":true}},"i_duration":{"get":{"get":true}},"id_edit_range":{"get":{"get":true}},"is_walk_in":{"get":{"get":true}},"json_service_addon":{"get":{"get":true}},"k_appointment":{"get":{"get":true}},"k_appointment_extend":{"get":{"get":true}},"k_location":{"get":{"get":true,"result":true}},"k_resource":{"get":{"get":true}},"k_service":{"get":{"get":true}},"k_staff":{"get":{"get":true}},"uid":{"get":{"get":true}},"uid_staff":{"get":{"get":true}}}};
};

/**
 * Gets booking conflicts.
 *
 * Validates the requested date, duration, location, staff member, and either the selected
 * asset or service, then checks for scheduling conflicts (staff working hours, holidays,
 * asset availability) and, for services with an age restriction, for client age conflicts.
 * The result is written to {@link Wl_Appointment_Book_Conflict_Conflict56Model.a_conflict}.
 *
 * @function
 * @name Wl_Appointment_Book_Conflict_Conflict78Model.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
