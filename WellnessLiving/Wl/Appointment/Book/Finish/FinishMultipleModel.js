/**
 * Completes the appointment booking for one or more providers, optionally creating a new client.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Appointment_Book_Finish_FinishMultipleModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * A list of answers for the questions from {@link Wl_Appointment_Book_Question_QuestionModel.a_question}.
   *
   * 1st dimension - provider index.
   * 2nd dimension - keys refer to hashes of the questions. Values refer to answers for the questions.
   *
   * @post post
   * @type {string[][]}
   */
  this.a_answer = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_FinishMultipleModel_a_appointment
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
   * The booked appointments. Every element has the keys:
   *
   * An element may hold other keys, which depend on the way of the booking and are not a part of the contract.
   *
   * @post result
   * @type {Wl_Appointment_Book_Finish_FinishMultipleModel_a_appointment[]}
   */
  this.a_appointment = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_FinishMultipleModel_a_book_data_a_provider_a_conflict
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
   * @typedef {{}} Wl_Appointment_Book_Finish_FinishMultipleModel_a_book_data_a_provider_a_product
   * @property {number} i_count The add-on buy count.
   * @property {number} i_count_use The add-on use count. If not set, then use count is equals to buy count.
   * @property {string} k_shop_product_option The add-on key.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_FinishMultipleModel_a_book_data_a_provider_a_repeat
   * @property {number[]} a_week The days of the week when the appointment repeats. One of the constants of the {@link ADateWeekSid} class. This will be empty if the appointment doesn't repeat weekly.
   * @property {string} dl_end The date when the appointment's repeat cycle stops. This will be empty if the repeat cycle doesn't stop at a certain date.
   * @property {number} i_occurrence The number of occurrences after which the appointment's repeat cycle stops. This will be empty if the repeat cycle doesn't stop after a certain number of occurrences.
   * @property {number} i_period The frequency at which the appointment repeats.
   * @property {number} id_period The measurement unit of `i_period`. One of the {@link ADurationSid} constants.
   * @property {boolean} is_month `true` if the appointment repeats monthly on the same date. `false` if the appointment repeats monthly on the same day of the week. `null` if the appointment doesn't repeat monthly.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_FinishMultipleModel_a_book_data_a_provider_a_resource
   * @property {number} i_index The asset index on the layout. This is only specified if the asset category has a layout.
   * @property {string} k_resource The asset.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_FinishMultipleModel_a_book_data_a_provider
   * @property {Wl_Appointment_Book_Finish_FinishMultipleModel_a_book_data_a_provider_a_conflict} a_conflict Information about booking conflicts. Keys are bookings dates/times in MySQL format in UTC. Values are arrays with next keys:
   * @property {Wl_Appointment_Book_Finish_FinishMultipleModel_a_book_data_a_provider_a_product} a_product Add-ons to the appointment. Specified for appointment bookings only. The old format used array keys.  While the new format has each element as an array:
   * @property {Wl_Appointment_Book_Finish_FinishMultipleModel_a_book_data_a_provider_a_repeat} a_repeat Information for the recurring booking:
   * @property {Wl_Appointment_Book_Finish_FinishMultipleModel_a_book_data_a_provider_a_resource} a_resource The list of assets for the appointment booking. Keys refer to asset categories. Values are arrays with the next keys:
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
   * @typedef {{}} Wl_Appointment_Book_Finish_FinishMultipleModel_a_book_data
   * @property {Wl_Appointment_Book_Finish_FinishMultipleModel_a_book_data_a_provider} a_provider A list of providers and their booking details. Every element has next keys:
   * @property {number} id_class_tab The booking service type. One of the {@link Wl_Classes_Tab_TabSid} constants.
   */

  /**
   * All data required to book an appointment.
   *
   * @post post
   * @type {Wl_Appointment_Book_Finish_FinishMultipleModel_a_book_data}
   */
  this.a_book_data = undefined;

  /**
   * The activity IDs of bookings that have been made.
   *
   * @post result
   * @type {string[]}
   */
  this.a_login_activity_visit = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_FinishMultipleModel_a_notification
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
   * Information for sending an appointment notification.
   *
   * The staff application sends every key of this list; a request of a client sends the channels of the
   * notification - `is_mail`, `is_push` and `is_sms` - and every other key is refused with the error
   * `notification-backend-only`, because the text of a notification, the file of the calendar and the tracking of
   * a campaign are set in the staff application only.
   *
   * @post post
   * @type {Wl_Appointment_Book_Finish_FinishMultipleModel_a_notification}
   */
  this.a_notification = undefined;

  /**
   * The sum paid without tax for each provider.
   *
   * * Keys refer to provider indexes.
   * * Values are the paid amounts without tax.
   *
   * Only used for the following types of purchases:
   * * {@link RsPurchaseItemSid}
   * * {@link RsPurchaseItemSid}
   * * {@link RsPurchaseItemSid}
   * * {@link RsPurchaseItemSid}
   *
   * This is a multi-provider equivalent of {@link Wl_Appointment_Book_Finish_FinishModel.m_pay}.
   *
   * @deprecated Paid amount is calculated and verified automatically from booking data.
 The field is left for compatibility with old code and to control the new algorithm.
   * @post post
   * @type {number[]}
   */
  this.a_paid = undefined;

  /**
   * The payment type ID for each provider.
   *
   * * Keys refer to provider indexes.
   * * Values are one of the {@link RsAppointmentPaySid} constants.
   *
   * This is a multi-provider equivalent of {@link Wl_Appointment_Book_Finish_FinishModel.id_pay}.
   *
   * @deprecated Payment type is calculated and verified automatically from booking data.
 The field is left for compatibility with old code and to control the new algorithm.
   * @post get
   * @type {number[]}
   */
  this.a_pay = undefined;

  /**
   * Payment is not processed by this API.
   *
   * Use the following APIs for payment:
   * * {@link Wl_Appointment_Book_Payment_PaymentModel}
   * * {@link Wl_Appointment_Book_Payment_PaymentPostModel}
   * * {@link Wl_Appointment_Book_Payment_PaymentMultipleModel}
   *
   * @deprecated Not used. See documentation.
   * @post post
   * @type {*[]}
   */
  this.a_pay_form = undefined;

  /**
   * Payment is not processed by this API.
   *
   * Use the following APIs for payment:
   * * {@link Wl_Appointment_Book_Payment_PaymentModel}
   * * {@link Wl_Appointment_Book_Payment_PaymentPostModel}
   * * {@link Wl_Appointment_Book_Payment_PaymentMultipleModel}
   *
   * @deprecated Not used. See documentation.
   * @post post
   * @type {*[]}
   */
  this.a_payment_data = undefined;

  /**
   * The keys of purchased items.
   *
   * The first level of the array is the list of providers from the batch.
   * The second level of the array is the list of purchased items for this booking.
   *
   * If a purchased item was transferred, the transferred purchase item key is returned instead of the original one.
   *
   * @post post
   * @type {string[][]}
   */
  this.a_purchase_item = undefined;

  /**
   * The list of quiz response keys.
   * Key is quiz key.
   * Value is quiz response key.
   *
   * @post post
   * @type {string[]}
   */
  this.a_quiz_response = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_FinishMultipleModel_a_recurring_clash
   * @property {string} text_client The full name of the client.
   * @property {string} text_message The warning to show to the staff member. It holds the name of the client.
   */

  /**
   * The clients of the booking who already have a recurring appointment at the time of a new series without an end. The
   * staff member is asked whether to book anyway.
   *
   * Filled only if {@link Wl_Appointment_Book_Finish_FinishMultipleModel.is_clash_check} is `true`. If it is not empty, nothing is booked and no client is created. To book
   * anyway, the same request is sent without this flag.
   * Every element has the keys:
   *
   * @post result
   * @type {Wl_Appointment_Book_Finish_FinishMultipleModel_a_recurring_clash[]}
   */
  this.a_recurring_clash = undefined;

  /**
   * List of user keys to book appointments.
   * There may be empty values in this list, which means that this is a walk-in.
   *
   * @post get
   * @type {string[]}
   */
  this.a_uid = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Finish_FinishMultipleModel_a_user
   * @property {string|string[]} a_note The note or list of notes to add to the new user's profile.
   * @property {string} text_mail The new user's email address.
   * @property {string} text_name_first The new user's first name.
   * @property {string} text_name_last The new user's last name.
   * @property {string} text_phone The new user's mobile phone number.
   */

  /**
   * Data to create new users.
   * Specify this if `$uid` is empty.
   * The data must contain the next keys:
   *
   * @post get
   * @type {Wl_Appointment_Book_Finish_FinishMultipleModel_a_user}
   */
  this.a_user = undefined;

  /**
   * The visit IDs.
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
   * The position of the entry of `a_provider` of `a_book_data` whose phone number `text_phone` is refused with the
   * `phone-invalid` error, counted from `0` as `i_provider_parent` counts.
   *
   * When several numbers are not valid, only the entry refused first is named. The number of every entry is checked
   * by Twilio Lookup before the format of the number of any entry is checked, so an entry whose number Twilio refuses
   * is named before an earlier entry whose number has a wrong format.
   * `null` on success and for any other error.
   *
   * @post result,error
   * @type {?number}
   */
  this.i_provider_error = null;

  /**
   * The mode type. One of the {@link Wl_Mode_ModeSid} constants.
   *
   * @post post
   * @see Wl_Mode_ModeSid
   * @type {number}
   */
  this.id_mode = 0;

  /**
   * Determines whether multiple appointments have been booked in back-to-back mode.
   *
   * @post post
   * @type {boolean}
   */
  this.is_back_to_back = false;

  /**
   * `true` to check a new series without an end against the other recurring appointments of its client before anything
   * is booked. If they overlap, nothing is booked, and {@link Wl_Appointment_Book_Finish_FinishMultipleModel.a_recurring_clash} holds the warnings.
   * `false` to book without the check.
   *
   * Works only in the staff modes: in another mode the request is refused with the error `clash-check-access`.
   *
   * @post post
   * @type {boolean}
   */
  this.is_clash_check = false;

  /**
   * This will be `true` when trying to make a test booking and rollback should be applied.
   * Otherwise, this will be `false`.
   *
   * If the flag is set to `true`, credit card requirement will be ignored during this check.
   *
   * @post post
   * @type {boolean}
   */
  this.is_try = false;

  /**
   * If `true`, the client is a walk-in. Otherwise, this will be `false`.
   *
   * @post get
   * @type {boolean}
   */
  this.is_walk_in = false;

  /**
   * The appointment key.
   * Specify this to reschedule a certain appointment.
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
   * Location to show available appointment booking schedule.
   *
   * @post get
   * @type {string}
   */
  this.k_location = "";

  /**
   * The date that was not booked, which this booking books again: a key of the list "Dates not booked".
   *
   * When the booking is made, the row is resolved with the new appointment, whatever its date, time or staff member.
   * A booking of one appointment resolves only a row of a date: the row that became the stop of its series meanwhile stays
   * as it is. A recurring booking (`a_repeat`) is a new series and resolves the row of a stop as well; the extend of a series
   * (`k_appointment_extend`) is not a new series and resolves only a row of a date.
   * A row that is not waiting for action, or is not a row of the business, stays as it is, and the booking is made
   * all the same.
   * Works only in the staff modes: in another mode the request is refused with the error `skip-access`.
   * Not used for a test booking (`is_try`).
   * Omitted or empty if the booking does not book a date again.
   *
   * @post post
   * @type {string}
   */
  this.k_skip = "";

  /**
   * Unique identifier of the wizard.
   *
   * @post post
   * @type {string}
   */
  this.s_id = "";

  /**
   * The user key.
   *
   * This field is used if the client books for himself or for the relative.
   *
   * This field is incorrect to use for guest booking since in this case the client will be checked as a relative.
   *
   * In case of a group booking or a guest booking, the key of the client who is making the booking is set here.
   *
   * @post get
   * @type {string}
   */
  this.uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Appointment_Book_Finish_FinishMultipleModel);

/**
 * @inheritDoc
 */
Wl_Appointment_Book_Finish_FinishMultipleModel.prototype.config=function()
{
  return {"a_field":{"a_answer":{"post":{"post":true}},"a_appointment":{"post":{"result":true}},"a_book_data":{"post":{"post":true}},"a_login_activity_visit":{"post":{"result":true}},"a_notification":{"post":{"post":true}},"a_paid":{"post":{"post":true}},"a_pay":{"post":{"get":true}},"a_pay_form":{"post":{"post":true}},"a_payment_data":{"post":{"post":true}},"a_purchase_item":{"post":{"post":true}},"a_quiz_response":{"post":{"post":true}},"a_recurring_clash":{"post":{"result":true}},"a_uid":{"post":{"get":true}},"a_user":{"post":{"get":true}},"a_visit":{"post":{"result":true}},"a_visit_provider":{"post":{"result":true}},"i_provider_error":{"post":{"result":true,"error":true}},"id_mode":{"post":{"post":true}},"is_back_to_back":{"post":{"post":true}},"is_clash_check":{"post":{"post":true}},"is_try":{"post":{"post":true}},"is_walk_in":{"post":{"get":true}},"k_appointment":{"post":{"get":true}},"k_business":{"post":{"get":true}},"k_location":{"post":{"get":true}},"k_skip":{"post":{"post":true}},"s_id":{"post":{"post":true}},"uid":{"post":{"get":true}}}};
};

/**
 * Completes the appointment booking for one or more providers, optionally creating a new client.
 *
 * Accepts booking details for one or more providers in {@link Wl_Appointment_Book_Finish_FinishMultipleModel.a_book_data},
 * processes payment using the selected Purchase Option, creates appointment records, and sends
 * booking confirmation notifications. A new client account can be created by supplying user
 * details in {@link Wl_Appointment_Book_Finish_FinishMultipleModel.a_user} when no UID is provided.
 * When the phone number of an entry is refused with the `phone-invalid` error, by the check of its format or by
 * the check of Twilio Lookup, {@link Wl_Appointment_Book_Finish_FinishMultipleModel.i_provider_error} gives the position of that entry with
 * the error.
 * With {@link Wl_Appointment_Book_Finish_FinishMultipleModel.is_clash_check} a new series without an end that overlaps another recurring
 * appointment of its client is not booked, and {@link Wl_Appointment_Book_Finish_FinishMultipleModel.a_recurring_clash} holds the warnings.
 *
 * @function
 * @name Wl_Appointment_Book_Finish_FinishMultipleModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
