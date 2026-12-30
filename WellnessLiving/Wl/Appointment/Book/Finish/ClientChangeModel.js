/**
 * Changes the client of an appointment in one atomic transaction.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Appointment_Book_Finish_ClientChangeModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * A list of answers for the questions of the booking.
   *
   * 1st dimension - provider index (only `0` is used). 2nd dimension - keys refer to hashes of the questions.
   * Values refer to answers for the questions.
   *
   * @post post
   * @type {string[][]}
   */
  this.a_answer = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_ClientChangeModel_a_appointment
   * @property {string[]} a_uid_staff_list The staff members who conduct the appointment, in their order, the main one first. Every element is the user key of a staff member.  One element for an appointment of one staff member, the same as its `uid_staff`. Empty for an asset booking.
   * @property {string} dt_date The date and time of the visit of the appointment, in MySQL format in UTC.
   * @property {boolean} is_wait `true` if the visit of the client is on the wait list of the appointment ({@link Wl_Visit_VisitSid}), `false` otherwise. Also `false` for a visit that is removed before the answer is made.
   * @property {string} k_appointment The appointment key.
   * @property {?string} k_appointment_repeat The recurring series of the appointment.  `null` if the appointment is not booked recurringly.
   * @property {string} k_location The location of the appointment.
   * @property {?string} k_service The appointment type, or `null` for an asset booking.
   * @property {string} k_visit The visit of the client.
   * @property {string} uid The client of the visit.
   */

  /**
   * The booked appointments of the new client. Every element is described by
   * {@link Wl_Appointment_Book_Finish_FinishMultipleModel.a_appointment}.
   *
   * @post result
   * @type {Wl_Appointment_Book_Finish_ClientChangeModel_a_appointment[]}
   */
  this.a_appointment = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_ClientChangeModel_a_book_data_a_provider_a_conflict
   * @property {string[]} a_uid_staff_list The staff members who conduct the session of this date together, in their order, the main one first.
   * @property {string} dt_date_local New appointment date/time in MySQL in locale timezone.
   * @property {number} i_duration New asset booking duration.
   * @property {number} i_index New asset index.
   * @property {number} id_conflict Solution type. One of {@link RsAppointmentEditConflictSid} constants.
   * @property {string} k_resource New asset.
   * @property {?string} k_staff New staff member.  `null` in a case of asset booking. When `uid_staff` is given too, both must belong to the same staff member: otherwise the request is refused with the `conflict-staff-mismatch` error.
   * @property {?string} uid_staff New staff member.  `null` in a case of asset booking.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_ClientChangeModel_a_book_data_a_provider_a_product
   * @property {number} i_count The add-on buy count.
   * @property {number} i_count_use The add-on use count. If not set, then use count is equals to buy count.
   * @property {string} k_shop_product_option The add-on key.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_ClientChangeModel_a_book_data_a_provider_a_repeat
   * @property {number[]} a_week The days of the week when the appointment repeats. One of the constants of the {@link ADateWeekSid} class. This will be empty if the appointment doesn't repeat weekly.
   * @property {string} dl_end The date when the appointment's repeat cycle stops. This will be empty if the repeat cycle doesn't stop at a certain date.
   * @property {number} i_occurrence The number of occurrences after which the appointment's repeat cycle stops. This will be empty if the repeat cycle doesn't stop after a certain number of occurrences.
   * @property {number} i_period The frequency at which the appointment repeats.
   * @property {number} id_period The measurement unit of `i_period`. One of the {@link ADurationSid} constants.
   * @property {boolean} is_month `true` if the appointment repeats monthly on the same date. `false` if the appointment repeats monthly on the same day of the week. `null` if the appointment doesn't repeat monthly.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_ClientChangeModel_a_book_data_a_provider_a_resource
   * @property {number} i_index The asset index on the layout. This is only specified if the asset category has a layout.
   * @property {string} k_resource The asset.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_ClientChangeModel_a_book_data_a_provider
   * @property {Wl_Appointment_Book_Finish_ClientChangeModel_a_book_data_a_provider_a_conflict} a_conflict Information about booking conflicts. Keys are bookings dates/times in MySQL format in UTC. Values are arrays with next keys:
   * @property {Wl_Appointment_Book_Finish_ClientChangeModel_a_book_data_a_provider_a_product} a_product Add-ons to the appointment. Specified for appointment bookings only. The old format used array keys.  While the new format has each element as an array:
   * @property {Wl_Appointment_Book_Finish_ClientChangeModel_a_book_data_a_provider_a_repeat} a_repeat Information for the recurring booking:
   * @property {Wl_Appointment_Book_Finish_ClientChangeModel_a_book_data_a_provider_a_resource} a_resource The list of assets for the appointment booking. Keys refer to asset categories. Values are arrays with the next keys:
   * @property {string[]} a_uid_staff_list The staff members who conduct the appointment together, in their order, the main one first.
   * @property {number[]} a_week New days of the week for a weekly `FORWARD` reschedule, constants of {@link ADateWeekSid}. Omitted or empty to keep the current weekdays. Ignored for other scopes.
   * @property {string} dl_edit_from The start of the date range of a recurring reschedule, in MySQL format in the location's time zone. Specify this only when `id_edit_range` is {@link Wl_Appointment_Edit_EditRangeSid}: only the visits of the recurring series on or after this date are rescheduled.
   * @property {string} dl_edit_to The end of the date range of a recurring reschedule, in MySQL format in the location's time zone. Specify this only when `id_edit_range` is {@link Wl_Appointment_Edit_EditRangeSid}: only the visits of the recurring series on or before this date are rescheduled.
   * @property {string} dt_date The date/time for the booking in MySQL format in the location's time zone.
   * @property {number} i_duration The duration for the asset booking in minutes. Specify this for separate asset bookings only.
   * @property {number} i_index The asset index on the layout. Specify this for separate asset bookings only and for cases when the asset category only has the layout.
   * @property {number} i_provider_parent Set it if the entry is an appointment add-on of another appointment. It is the index of the entry of the appointment in this list, counted from `0`. The appointment must be before the add-on in the list and must not be an add-on itself. The add-ons of an appointment follow it in the list, in the order of the add-ons of the appointment, and have the same client and the same staff member, and the start time of every add-on is the end of the entry before it. The add-ons do not work for a recurring booking, an asset, the back-to-back booking and the wait list. Specify this for appointment add-ons only.
   * @property {number} id_edit_range The scope of a recurring reschedule. One of the {@link Wl_Appointment_Edit_EditRangeSid} constants: `ONCE` (default) reschedules this visit only; `FORWARD` reschedules this visit and all the following visits of the recurring series (new weekly days are supplied in `a_week`); `RANGE` reschedules only the visits inside the `dl_edit_from` / `dl_edit_to` range. Applied in backend mode only, while rescheduling (the top-level `k_appointment` is set). A wider-than-`ONCE` scope requires exactly one provider. Its `dt_date` keeps the opened session's original local date; only the time changes. The repeat frequency and end remain unchanged.
   * @property {number} id_gender_staff The gender of the staff member conducting the appointment. One of the {@link AGenderSid} constants. Specify this for appointment bookings only.
   * @property {number} id_purchase_item Type of the purchase item. One of the {@link RsPurchaseItemSid} constants.
   * @property {boolean} is_pay_now `true` if the staff member books and then pays for the booking in the store right after it (Quick Buy). Then a staff member without the privilege to book clients unpaid for a recurring booking gets the sessions of a series of less than 25 sessions that stay unpaid as requests, which are removed after an hour unless they are paid. `false` for a plain booking: then a staff member without the privilege to book clients unpaid for a recurring booking is refused a recurring series that would leave any session that is not free unpaid: with the `recurring-promotion-nx` error for a series of less than 25 sessions, and with the `recurring-visit-count` error for a series of 25 sessions or more, even when the Purchase Option would cover it in full, unless every session is free. For a series of 25 sessions or more only the first session, which is booked at once, can become such a request.  What happens when the field is not sent depends on the mode. In the Elevate staff app ({@link Wl_Mode_ModeSid}) it is the same as `true`. In the back office web mode ({@link Wl_Mode_ModeSid}) the privilege is not checked at all, and both `true` and `false` work as in the Elevate staff app only when the field is sent. In the other modes the field does not change the booking.
   * @property {boolean} is_unpaid_force If `true`, the appointment is booked as unpaid. Otherwise, this will be `false` to select an available Purchase Option.
   * @property {boolean} is_wait_list_unpaid If `true`, appointment waits unpaid.
   * @property {string} json_conflict The same information about booking conflicts as `a_conflict`, encoded as one JSON object: keys are booking dates/times in MySQL format in UTC, values are the objects with the keys described in `a_conflict`. When it is not empty, it replaces `a_conflict` of this provider. An empty string, an empty JSON object and an empty JSON array leave `a_conflict` in effect. A value that is not a JSON object or array is refused with the `json-invalid` error. The errors in the entries are reported as for the entries of `a_conflict` itself. Use it for a long recurring series: every entry of `a_conflict` costs several POST variables, and the number of the POST variables of one request is limited.
   * @property {string} k_appointment_extend The extend of a recurring series: a session of the series, whose end is moved to later.  The new sessions join the same series. `dt_date` is the first new session, in the time zone of the location, and `a_repeat` has only the new end: `id_end` with `i_occurrence`, the new total of the sessions of the series, for a series of a number of sessions (at most 255), or with `dl_end`, the new last day, for a series of a date. Only the end is sent: the day, the time and the staff member of the new sessions are the ones of the series, and `i_period`, `id_period`, `a_week` and `is_month`, if sent, must be the ones of the series. The series must end by a number of sessions or by a date, and must not be cancelled. Payment, Pay with and notifications are the ones of any recurring booking.  Works only in the staff modes, for a new booking of one client who is the client of the series, with exactly one provider: not together with the top-level `k_appointment` or `id_edit_range`. Such a request is refused with the error `extend-access`. The request is refused with the error `extend-series-invalid` (the series is not found, is cancelled or never ends), `extend-client` (the client is not the client of the series), `extend-pattern-changed` (the pattern, the day or the time is not the one of the series), `extend-count-small` (the new total is not more than the series has), `extend-count-limit` (the total is more than 255), `extend-date-invalid` (the date is not after the end of the series, leaves a gap, or the new last day is before the first new session), `extend-date-past` (the first new session is in the past), `end-invalid` (both `i_occurrence` and `dl_end` are sent, or the end is not the one the series has), `extend-series-differs` (the new sessions are not of the service, the staff member and the location of the series), `extend-series-changed` (the series was changed while the sessions were booked), `extend-series-busy` (the series is being booked now), `extend-input-invalid` (a number or the days of the week are not valid) or `business-mismatch` (the session is of another business). The same key, with the same values, is the input of the conflict check {@link Wl_Appointment_Book_Conflict_Conflict78Model.k_appointment_extend}. Omitted or empty if the booking does not extend a series.
   * @property {string} k_appointment_over The answer "Book anyway" to a session that another client has already booked: the appointment of that session that the conflict check returned.  The client is booked as an active visit past the capacity of the session, even when the wait list of the appointment type is on. When the appointment type promotes its wait list by the fastest response or with the confirmation of the client in the order of priority, every offer of a free spot that a client of the wait list has not confirmed yet is withdrawn: the client stays on the wait list and gets no notification. The staff member needs both the privilege to book unavailable staff members and the privilege to book over the capacity, otherwise the booking is refused with the error `over-access`. The booking is refused with the error `session-changed` when the appointment is no longer an appointment of the session with an active visit: it was cancelled or moved, or it has another staff member, appointment type, location or start time. Works only in the staff modes, for a new booking of one appointment: not with `a_repeat`, `k_resource`, `i_provider_parent`, a service bundle, a back-to-back booking or a reschedule (the top-level `k_appointment`), and not together with `k_appointment_wait`. Such a request is refused with the error `session-answer-unsupported`, and a request with both keys with the error `session-answer-double`. A value that is not a key is refused with the error `session-answer-invalid`. Omitted or empty if the staff member does not book the client past the capacity.
   * @property {string} k_appointment_wait The answer "Add to wait list" to a session that another client has already booked: the appointment of that session that the conflict check returned.  The client is added to the wait list of the session whatever the number of the booked clients is, even when the session still has a free spot. A client of the wait list who is offered a free spot and has not confirmed it yet keeps the offer. The booking is refused with the error: `session-changed` when the appointment is no longer an appointment of the session with an active visit; `wait-off` when the appointment type has no wait list; `wait-client` when the client is already on the wait list of the session; `wait-booked` when the client is already booked for the session; `wait-full` when the wait list of the session has reached its limit, the clients who are offered a free spot included. The client checks are skipped for a walk-in. Works in the same cases as `k_appointment_over`, with the same errors `session-answer-unsupported`, `session-answer-double` and `session-answer-invalid`. Omitted or empty if the staff member does not add the client to the wait list on purpose.
   * @property {string} k_login_prize The user's prize.
   * @property {string} k_login_promotion The user's Purchase Option. Specify this if you want to use a specific Purchase Option to pay for the booking. For a recurring booking, the Purchase Option must cover the first session; it pays the sessions it covers, and the other sessions are booked unpaid.
   * @property {string} k_resource The asset booking. Specify this for separate asset bookings only.
   * @property {string} k_service The appointment booking. Specify this for appointment bookings only.
   * @property {string} k_session_pass The user's pass (for example, a membership or a package). Specify this if you want to set the pass to use to pay for the booking. On a recurring booking (`a_repeat`), the pass pays only the first session of the series, and the other sessions are booked unpaid.
   * @property {string} k_staff The staff member conducting the appointment. Specify this for appointment bookings only. deprecated Use `uid_staff`. Available for legacy allow-list only.
   * @property {string} k_staff_date The staff member conducting the appointment. The difference between this and `k_staff` is that this value must be set only in cases when you want to add customer to an appointment that already exists. Specify this for appointment bookings only.
   * @property {string} k_timezone The time zone in which the client selected the date and time of the appointment, the key of a time zone. It is read only where the time zone of the profile is enabled in the business. If it is not set, `'0'` or an empty string, the time zone is not selected: the date is in the time zone of the profile of the client in the frontend of the SPA, if that time zone is enabled in the business. It is local time of the location in the other modes, where the time zone of the profile is disabled, and where the client has no time zone.
   * @property {string} text_phone The number to call the client at, for a Phone Call appointment. Any format is accepted. Ignored if the service is not a Phone Call. Required if the user who books is not staff and neither this user nor the client has a valid cell phone in the profile. Staff members may leave it empty. Empty string if not provided. A number that is not valid is refused with the `phone-invalid` error, and `i_provider_error` then gives the position of this entry in the list.
   * @property {string} uid User key.  Specify only in a case of booking for a lof of different users.
   * @property {string} uid_staff The staff member conducting the appointment. Specify this for appointment bookings only.
   * @property {string} uid_staff_date The staff member conducting the appointment. The difference between this and `uid_staff` is that this value must be set only in cases when you want to add customer to an appointment that already exists. Specify this for appointment bookings only.
   * @property {string} url_virtual The meeting link for a non-integrated virtual service. Specify this for appointment bookings only when the service uses a non-integrated virtual provider. When provided, saved as both join and host link for the appointment.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_ClientChangeModel_a_book_data
   * @property {Wl_Appointment_Book_Finish_ClientChangeModel_a_book_data_a_provider} a_provider A list of providers and their booking details. Every element has next keys:
   * @property {number} id_class_tab The booking service type. One of the {@link Wl_Classes_Tab_TabSid} constants.
   */

  /**
   * All data required to book the new appointment for the replacement client.
   *
   * It has the form of {@link Wl_Appointment_Book_Finish_FinishMultipleModel.a_book_data} with one element in `a_provider`: the slot (the
   * location, the service or the asset, the duration, the staff member, the date and time, the assets, the add-ons,
   * the virtual link), the Purchase Option, the answers to the conflicts, and `id_class_tab`. A series of the new
   * booking is not allowed.
   *
   * @post post
   * @type {Wl_Appointment_Book_Finish_ClientChangeModel_a_book_data}
   */
  this.a_book_data = undefined;

  /**
   * The activity keys of bookings that have been made.
   *
   * @post result
   * @type {string[]}
   */
  this.a_login_activity_visit = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_ClientChangeModel_a_notification
   * @property {boolean} is_attach `true` to attach calendar file, `false` to not attach calendar file.
   * @property {boolean} is_campaign Whether mail should track as a part of campaign. `true` if yes, `false` if no.
   * @property {boolean} is_mail `true` to send mail; `false` to not send.
   * @property {boolean} is_push `true` to send push notification; `false` to not send.
   * @property {boolean} is_sms `true` to send SMS; `false` to not send.
   * @property {string} text_business_name Business name.
   * @property {string} text_business_reply Reply email address.
   * @property {string} text_campaign Campaign name.
   * @property {string} text_content_mail Email content.
   * @property {string} text_push Push notification content.
   * @property {string} text_sms SMS content.
   * @property {string} text_subject Email subject.
   */

  /**
   * Information for sending an appointment notification to the new client.
   *
   * @post post
   * @type {Wl_Appointment_Book_Finish_ClientChangeModel_a_notification}
   */
  this.a_notification = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_ClientChangeModel_a_notification_cancel
   * @property {boolean} is_attach `true` to attach calendar file, `false` to not attach calendar file.
   * @property {boolean} is_campaign Whether mail should track as a part of campaign. `true` if yes, `false` if no.
   * @property {string} text_business_name Business name.
   * @property {string} text_business_reply Reply email address.
   * @property {string} text_campaign Campaign name.
   * @property {string} text_content_mail Email content.
   * @property {string} text_push Push notification content.
   * @property {string} text_sms SMS content.
   * @property {string} text_subject Email subject.
   */

  /**
   * Edited content of the cancellation notification for the original client.
   * Used only when the visit is cancelled. A denial of a request sends the standard denial mail and ignores this field.
   *
   * @post post
   * @type {Wl_Appointment_Book_Finish_ClientChangeModel_a_notification_cancel}
   */
  this.a_notification_cancel = undefined;

  /**
   * The sum paid without tax for each provider, as {@link Wl_Appointment_Book_Finish_FinishMultipleModel.a_paid}. Only `0` is used.
   *
   * @post post
   * @type {string[]}
   */
  this.a_paid = undefined;

  /**
   * The list of quiz response keys, as {@link Wl_Appointment_Book_Finish_FinishMultipleModel.a_quiz_response}.
   *
   * @post post
   * @type {string[]}
   */
  this.a_quiz_response = undefined;

  /**
   * The visit keys of the newly booked appointments.
   *
   * @post result
   * @type {string[]}
   */
  this.a_visit = undefined;

  /**
   * Keys of booked visits.
   *
   * Structured into a two-dimensional array.
   * 1st dimension - providers; 2nd dimension - visit keys inside a provider.
   *
   * @post result
   * @type {string[][]}
   */
  this.a_visit_provider = undefined;

  /**
   * The mode type. One of the {@link Wl_Mode_ModeSid} constants.
   *
   * @post post
   * @see Wl_Mode_ModeSid
   * @type {number}
   */
  this.id_mode = 0;

  /**
   * The status of the original visit that the staff member saw. One of the {@link Wl_Visit_VisitSid} constants.
   *
   * When the visit has another status when the request is processed, the request is refused.
   *
   * @post post
   * @see Wl_Visit_VisitSid
   * @type {number}
   */
  this.id_visit = 0;

  /**
   * `true` if the staff member confirmed the denial of an unanswered booking request (the original visit is
   * ended as the denial of a request in the back office does it, the denial mail is always sent).
   * `false` if the staff member confirmed the early cancel of the visit.
   *
   * @post post
   * @type {boolean}
   */
  this.is_deny = false;

  /**
   * `true` to send cancellation mail to the original client.
   * `false` to suppress cancellation mail.
   *
   * @post post
   * @type {boolean}
   */
  this.is_inform_mail = true;

  /**
   * `true` to send cancellation push notification to the original client.
   * `false` to suppress push notification.
   *
   * @post post
   * @type {boolean}
   */
  this.is_inform_push = true;

  /**
   * `true` to send cancellation SMS to the original client.
   * `false` to suppress SMS notification.
   *
   * @post post
   * @type {boolean}
   */
  this.is_inform_sms = true;

  /**
   * `true` if the new client is a walk-in: a client without a profile, who has no key. {@link Wl_Appointment_Book_Finish_ClientChangeModel.uid_new}
   * must be empty then. `false` if the new client is the user {@link Wl_Appointment_Book_Finish_ClientChangeModel.uid_new}.
   *
   * @post get
   * @type {boolean}
   */
  this.is_walk_in = false;

  /**
   * The appointment key of the original appointment whose client is being changed.
   *
   * @post get
   * @type {string}
   */
  this.k_appointment = "";

  /**
   * The business key.
   *
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The location of the new booking. It may differ from the location of the original appointment: the staff member
   * may change any part of the slot before confirming. It must be a location that the staff member has access to,
   * unless the staff member has the privilege `rs.appointment.period`.
   *
   * @post get
   * @type {string}
   */
  this.k_location = "";

  /**
   * The visit key of the original visit being ended.
   *
   * @post get
   * @type {string}
   */
  this.k_visit = "";

  /**
   * Unique identifier of the wizard.
   *
   * @post post
   * @type {string}
   */
  this.s_id = "";

  /**
   * The reason of the cancellation. Ignored when the request is denied.
   *
   * @post post
   * @type {string}
   */
  this.text_reason = "";

  /**
   * The user key of the new client to book. Empty for a walk-in.
   *
   * @post get
   * @type {string}
   */
  this.uid_new = "";

  /**
   * The user key of the original client whose visit is being ended.
   * For walk-in appointments, this should be empty.
   *
   * @post get
   * @type {string}
   */
  this.uid_original = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Appointment_Book_Finish_ClientChangeModel);

/**
 * @inheritDoc
 */
Wl_Appointment_Book_Finish_ClientChangeModel.prototype.config=function()
{
  return {"a_field":{"a_answer":{"post":{"post":true}},"a_appointment":{"post":{"result":true}},"a_book_data":{"post":{"post":true}},"a_login_activity_visit":{"post":{"result":true}},"a_notification":{"post":{"post":true}},"a_notification_cancel":{"post":{"post":true}},"a_paid":{"post":{"post":true}},"a_quiz_response":{"post":{"post":true}},"a_visit":{"post":{"result":true}},"a_visit_provider":{"post":{"result":true}},"id_mode":{"post":{"post":true}},"id_visit":{"post":{"post":true}},"is_deny":{"post":{"post":true}},"is_inform_mail":{"post":{"post":true}},"is_inform_push":{"post":{"post":true}},"is_inform_sms":{"post":{"post":true}},"is_walk_in":{"post":{"get":true}},"k_appointment":{"post":{"get":true}},"k_business":{"post":{"get":true}},"k_location":{"post":{"get":true}},"k_visit":{"post":{"get":true}},"s_id":{"post":{"post":true}},"text_reason":{"post":{"post":true}},"uid_new":{"post":{"get":true}},"uid_original":{"post":{"get":true}}}};
};

/**
 * Changes the client of an appointment in one atomic transaction.
 *
 * Ends the original client's visit (an early cancel without a fee, or the denial of the request), then books
 * the new client. If the booking fails, the whole transaction is rolled back: neither the ending of the visit
 * nor the booking is committed.
 *
 * Returns the newly booked appointment data in {@link Wl_Appointment_Book_Finish_ClientChangeModel.a_appointment},
 * {@link Wl_Appointment_Book_Finish_ClientChangeModel.a_login_activity_visit}, {@link Wl_Appointment_Book_Finish_ClientChangeModel.a_visit}
 * and {@link Wl_Appointment_Book_Finish_ClientChangeModel.a_visit_provider}.
 *
 * @function
 * @name Wl_Appointment_Book_Finish_ClientChangeModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
