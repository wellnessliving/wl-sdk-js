/**
 * Retrieves an information about staff members for the current service.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Appointment_Book_Staff_StaffList78Model()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_location,k_service,dt_date,is_unavailable,id_role,k_appointment_ignore,k_timezone,uid,i_client,json_service_addon";

  /**
   * @typedef {{}} Wl_Appointment_Book_Staff_StaffList78Model_a_staff
   * @property {?string} dt_next The first time from {@link Wl_Appointment_Book_Staff_ListModel.dt_date} to the end of the booking window when the staff member can be   booked without the wait list. Local date and time in the time zone of {@link Wl_Appointment_Book_Staff_ListModel.dt_date}, in MySQL   format, for example `2026-11-12 13:00:00`. `null` when the staff member is available at {@link Wl_Appointment_Book_Staff_ListModel.dt_date}, or has no such time in the booking   window. <p>Returned only when {@link Wl_Appointment_Book_Staff_ListModel.is_dt_next} is `true` and {@link Wl_Appointment_Book_Staff_ListModel.dt_date} is passed.</p>
   * @property {?number} i_free_spot How many clients can still be booked with the staff member at the requested time. <p>If {@link Wl_Appointment_Book_Staff_ListModel.dt_date} is not passed, this value is `null`.</p> <p>If {@link Wl_Appointment_Book_Staff_ListModel.dt_date} is passed, this is calculated for the specific staff member at that time.</p>
   * @property {number} id_gender Staff member's gender. One of {@link AGenderSid} constants.
   * @property {boolean} is_available Whether staff member is available for booking. Note, if staff member reached daily limits, this field will be different for client and staff booking flows. If client books, such staff member is not available and this field is `false`. If staff member books, such staff member is available. <p>When {@link Wl_Appointment_Book_Staff_ListModel.is_dt_next} is `true`, this field is `true` exactly when the first time found for   `dt_next` is {@link Wl_Appointment_Book_Staff_ListModel.dt_date} itself, whoever books.</p>
   * @property {boolean} is_daily_limit Whether staff member reached daily limits on number or total duration of the appointments for one day. <p>When {@link Wl_Appointment_Book_Staff_ListModel.is_dt_next} is `true`, the add-ons of {@link Wl_Appointment_Book_Staff_ListModel.s_product} count in the   duration.</p>
   * @property {boolean} is_wait_list Whether staff member available only for wait list booking. <p>When {@link Wl_Appointment_Book_Staff_ListModel.is_dt_next} is `true`, the add-ons of {@link Wl_Appointment_Book_Staff_ListModel.s_product} count in the   duration.</p>
   * @property {string} k_staff **DEPRECATED** Legacy staff key.  Returned only for allow-listed apps.
   * @property {string} s_position Position of the staff member in the business.
   * @property {string} s_staff Name of the staff member, in the form that the business shows to clients (the setting of the business, one   of {@link Wl_Schedule_Design_StaffNameSid} constants). <p>When {@link Wl_Appointment_Book_Staff_ListModel.id_role} is {@link Wl_Login_LoginRoleSid} and the current user has the access to the   back office of the business, the full first and last name of the staff member, for example   `Alice Smith`.</p>
   * @property {string} uid UID of the staff member.
   * @property {string} xml_biography Biography of the staff member.
   */

  /**
   * A list of staff members with information about them.
   *
   * @get result
   * @type {Wl_Appointment_Book_Staff_StaffList78Model_a_staff[]}
   */
  this.a_staff = undefined;

  /**
   * Can staff booked unavailable staff.
   *
   * @get result
   * @type {boolean}
   */
  this.can_book_unavailable_staff = undefined;

  /**
   * The date/time of the appointment selected by user, in the location's time zone.
   *
   * @get get
   * @type {string}
   */
  this.dt_date = "";

  /**
   * Determines whether to select the staff member's gender for the appointment.
   *
   * @get result
   * @type {boolean}
   */
  this.has_gender = undefined;

  /**
   * Determines whether to select staff member(s) for the appointment.
   *
   * @get result
   * @type {boolean}
   */
  this.has_staff = undefined;

  /**
   * Count of clients on the appointment.
   *
   * Default value is 1.
   *
   * @get get
   * @type {number}
   */
  this.i_client = 1;

  /**
   * Custom appointment duration in minutes.
   *
   * `null` if not set.
   *
   * @get get
   * @type {?number}
   */
  this.i_duration_custom = null;

  /**
   * The number of the staff members who conduct one appointment of the service together.
   *
   * `1` for an appointment of one staff member, and while the business cannot book several staff members on one
   * appointment yet. For 2 or more, the client picks a staff member for every place of the appointment, or leaves a
   * place to any free staff member: the list {@link Wl_Appointment_Book_Staff_StaffList78Model.a_staff} gives the availability of every staff
   * member alone at {@link Wl_Appointment_Book_Staff_StaffList78Model.dt_date}, the same for every place, and the picker of a place leaves out
   * the staff members already picked for the other places. The picked staff members are sent to the next steps in
   * the order of the places, as `a_uid_staff_list` of
   * {@link Wl_Appointment_Book_Schedule_DayTime79Model.a_uid_staff_list} and of the finish.
   *
   * @get result
   * @type {number}
   */
  this.i_staff_appointment = 1;

  /**
   * User role by whom this api called.
   * For different roles different results might be generated.
   * {@link Wl_Login_LoginRoleSid} also gives the full names of the staff in `s_staff` of {@link Wl_Appointment_Book_Staff_ListModel.a_staff} to
   * a user who has the access to the back office of the business.
   *
   * @get get
   * @see Wl_Login_LoginRoleSid
   * @type {number}
   */
  this.id_role = 2;

  /**
   * Whether to find the next time when every staff member can be booked.
   *
   * `true` together with a non-empty {@link Wl_Appointment_Book_Staff_ListModel.dt_date} turns the search on. Then the list holds every staff
   * member who can conduct the service at the location, whatever {@link Wl_Appointment_Book_Staff_ListModel.is_unavailable} says, no staff
   * member is left out for being unavailable, and every element of {@link Wl_Appointment_Book_Staff_ListModel.a_staff} gets `dt_next`.
   * `false` to return the list without this search. Without {@link Wl_Appointment_Book_Staff_ListModel.dt_date} this field changes nothing.
   *
   * @get get
   * @type {boolean}
   */
  this.is_dt_next = false;

  /**
   * Determines if the staff list has male and female members.
   *
   * @get result
   * @type {boolean}
   */
  this.is_gender_different = undefined;

  /**
   * `true` - returns service categories that have no staff members available to conduct them.
   * `false` - returns only service categories that have staff members available to conduct them.
   *
   * @get get
   * @type {boolean}
   */
  this.is_unavailable = false;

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
   * Key of appointment which must be ignored when searches available staff.
   *
   * The appointment that is rescheduled. A staff member who sees the own appointments only gets the list of the
   * staff member alone, except for an appointment of several staff members where the staff member is one of them
   * (WL-27036): then every staff member can be picked for every row of the Reschedule drawer.
   *
   * @get get
   * @type {string}
   */
  this.k_appointment_ignore = "";

  /**
   * The key of the location.
   *
   * @get get
   * @type {string}
   */
  this.k_location = "";

  /**
   * The key of a service for which to show information.
   *
   * @get get
   * @type {string}
   */
  this.k_service = "";

  /**
   * User's timezone.
   *
   * `null` until initialized or to use location timezone. An empty string and `0` mean the same.
   *
   * @get get
   * @type {?string}
   */
  this.k_timezone = null;

  /**
   * Add-ons of the service, as a JSON array of the keys of the add-on options, for example `["15","27"]`.
   *
   * Read only when {@link Wl_Appointment_Book_Staff_ListModel.is_dt_next} is `true` and {@link Wl_Appointment_Book_Staff_ListModel.dt_date} is passed: then the duration
   * of these add-ons counts in `dt_next`, `is_available`, `is_daily_limit` and `is_wait_list` of
   * {@link Wl_Appointment_Book_Staff_ListModel.a_staff}. An empty string means no add-ons. At most 1000 characters.
   *
   * @get get
   * @type {string}
   */
  this.s_product = "";

  /**
   * The user key for whom the service is booking.
   *
   * `null` when not set.
   *
   * @get get
   * @type {?string}
   */
  this.uid = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Appointment_Book_Staff_StaffList78Model);

/**
 * @inheritDoc
 */
Wl_Appointment_Book_Staff_StaffList78Model.prototype.config=function()
{
  return {"a_field":{"a_staff":{"get":{"result":true}},"can_book_unavailable_staff":{"get":{"result":true}},"dt_date":{"get":{"get":true}},"has_gender":{"get":{"result":true}},"has_staff":{"get":{"result":true}},"i_client":{"get":{"get":true}},"i_duration_custom":{"get":{"get":true}},"i_staff_appointment":{"get":{"result":true}},"id_role":{"get":{"get":true}},"is_dt_next":{"get":{"get":true}},"is_gender_different":{"get":{"result":true}},"is_unavailable":{"get":{"get":true}},"json_service_addon":{"get":{"get":true}},"k_appointment_ignore":{"get":{"get":true}},"k_location":{"get":{"get":true}},"k_service":{"get":{"get":true}},"k_timezone":{"get":{"get":true}},"s_product":{"get":{"get":true}},"uid":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Appointment_Book_Staff_StaffList78Model.instanceGet
 * @param {string} k_location The key of the location.
 * @param {string} k_service The key of a service for which to show information.
 * @param {string} dt_date The date/time of the appointment selected by user, in the location's time zone.
 * @param {boolean} is_unavailable `true` - returns service categories that have no staff members available to conduct them. `false` - returns only service categories that have staff members available to conduct them.
 * @param {number} id_role User role by whom this api called. For different roles different results might be generated. {@link Wl_Login_LoginRoleSid} also gives the full names of the staff in `s_staff` of {@link Wl_Appointment_Book_Staff_ListModel.a_staff} to a user who has the access to the back office of the business.
 * @param {string} k_appointment_ignore Key of appointment which must be ignored when searches available staff. The appointment that is rescheduled. A staff member who sees the own appointments only gets the list of the staff member alone, except for an appointment of several staff members where the staff member is one of them (WL-27036): then every staff member can be picked for every row of the Reschedule drawer.
 * @param {?string} k_timezone User's timezone. `null` until initialized or to use location timezone. An empty string and `0` mean the same.
 * @param {?string} uid The user key for whom the service is booking. `null` when not set.
 * @param {number} i_client Count of clients on the appointment. Default value is 1.
 * @param {string} json_service_addon Keys of the selected add-ons of the appointment, in JSON. For example `["12","34"]`. An empty string or an empty list if the appointment is booked without add-ons. The add-ons are services that are linked to the appointment as its add-ons. They run after the appointment, and the staff member of the appointment conducts them.
 * @returns {Wl_Appointment_Book_Staff_StaffList78Model}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Retrieves an information about staff members for the current service.
 *
 * Returns the list of staff members who can perform the specified service at the given location
 * on the specified date and time. Each entry includes the staff member's name, image, gender,
 * and availability. An 'any staff' option is included when the service allows random staff assignment.
 *
 * When {@link Wl_Appointment_Book_Staff_ListModel.is_dt_next} is `true` and {@link Wl_Appointment_Book_Staff_ListModel.dt_date} is passed, the list holds the staff
 * members who can perform the service at the location, whatever {@link Wl_Appointment_Book_Staff_ListModel.is_unavailable} says, and no
 * staff member is left out for being unavailable. Each entry then gets `dt_next`, the next time when the staff
 * member can be booked, found with the add-ons of {@link Wl_Appointment_Book_Staff_ListModel.s_product}. That search ignores
 * {@link Wl_Appointment_Book_Staff_ListModel.i_duration_custom} and {@link Wl_Appointment_Book_Staff_ListModel.k_appointment_ignore}.
 *
 * @function
 * @name Wl_Appointment_Book_Staff_StaffList78Model.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
