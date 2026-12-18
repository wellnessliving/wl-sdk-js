/**
 * Returns the attendance list for a class period or appointment session.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Login_Attendance_AttendanceListByTokenModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "dt_date_local,k_appointment,k_class_period,k_business";

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_info_a_icon
   * @property {string} s_color_background Color of background.
   * @property {string} s_color_foreground Color of letter.
   * @property {string} s_letter Icon letter.
   * @property {string} s_shape Symbol from font of shapes.
   * @property {string} s_title Title.
   * @property {string} sid_shape SID of the icon type shape. Constant from {@link Wl_Login_Type_ShapeSid}.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_info_a_vaccination_status
   * @property {string} sid_vaccination_status Vaccination status sid. Result from {@link Wl_Login_Member_VaccinationStatus_VaccinationStatusSid} method.
   * @property {string} text_vaccination_status Vaccination status.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_info_a_note
   * @property {string} html_note HTML text ready to be pasted in browser.
   * @property {boolean} is_flag `true` if this note has a flag; `false` otherwise.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_info
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_info_a_icon} a_icon List of icons with additional information about business member.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_info_a_note} a_note List of client's notes. Every element has keys:
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_info_a_vaccination_status} a_vaccination_status Information about users vaccination status.
   * @property {string} html_credit Amount the client owns to the business.
   * @property {string} html_note User`s login notes.
   * @property {number} i_visit_credit Count of unpaid visits if client has at least one.
   * @property {boolean} is_account_positive If the user has a positive balance on his account.
   * @property {boolean} is_birthday If a user has a birthday today.
   * @property {boolean} is_contract `true` if client has some contracts that he should agree.
   * @property {boolean} is_family_payer `true` if the user makes payments for a family member, `false` otherwise.
   * @property {boolean} is_first `true` if this is a first visit of the client.
   * @property {boolean} is_form `true` if the client has uncompleted one or more forms.
   * @property {boolean} is_task_active `true` if for user exists not completed tasks.
   * @property {boolean} is_task_urgent `true` if for user exists urgent tasks.
   * @property {boolean} is_waiver `true` if client has not agreed with online waiver.
   * @property {string} k_currency Currency of business `$k_business`.
   * @property {string} m_credit User's account balance.
   * @property {boolean} show_amount Display user balance or not.
   * @property {string} text_address User's address.
   * @property {string} text_age Users age. Appears only on the day of birth.
   * @property {string} text_firstname Users first name.
   * @property {string} text_mail User's email.
   * @property {string} text_phone User's cell phone.
   * @property {string} text_visit_credit Link to the page with client's attendance.
   * @property {string} url_attendance Link to the page with information about client's account balance.
   * @property {string} url_billing Link to user's billing page.
   * @property {string} url_contract Link to user's contract page
   * @property {string} url_form Link to user's forms page.
   * @property {string} url_overview Link to the client's overview page. Empty if for user not existing active or urgent tasks.
   * @property {string} url_profile Link to user's profile.
   * @property {string} url_waiver Link to user's waiver page.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_photo
   * @property {number} i_height The height of the photo.
   * @property {number} i_width The width of the photo.
   * @property {boolean} is_empty This will be `true` if a photo hasn't been set yet.
   * @property {string} s_url The URL of the photo.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_progress
   * @property {number} id_field Field ID. One of the {@link Wl_Member_Progress_Field_ProgressFieldSid}.
   * @property {number} id_measurement_unit Field measurement unit ID. One of the {@link Wl_Member_Progress_Field_MeasurementSid} constants.
   * @property {number} id_type Field type ID. One of the {@link Wl_Member_Progress_Field_TypeSid} constants.
   * @property {string} k_field Field key.
   * @property {string} text_name Translated field name.
   * @property {string} x_value Progress field log value.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_quiz
   * @property {number} id_status Response status ID. One of {@link Core_Quiz_Response_ResponseStatusSid} constants.
   * @property {boolean} is_hide Whether it's hidden. `true` quiz is hidden, `false` otherwise.
   * @property {boolean} is_require Whether it's required. `true` quiz is required, `false` otherwise.
   * @property {string} k_quiz Quiz key.
   * @property {string} k_quiz_login Quiz login key.
   * @property {string} k_quiz_response Quiz response key.
   * @property {string} text_title Quiz title.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_resource
   * @property {number} i_index Index of the resource among multiple assets. `0` if the resource was booked from the wait list.
   * @property {string} k_resource Resource key.
   * @property {string} text_alias Resource layout alias.
   * @property {string} text_title Resource title.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_wait_confirm
   * @property {string} s_day The formatted date string (for example, "Monday, Nov 08, 2021").
   * @property {string} s_time The formatted time string (for example, "10:00 AM").
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_wearable
   * @property {number} id_type Device type ID. One of {@link Wl_Profile_Sensor_SensorTypesSid} constants.
   * @property {boolean} is_remove `true` if the device has been removed.
   * @property {string} s_sensor Sensor identifier. Also used as the array key.
   * @property {string} text_name Device name.
   * @property {string} uid User key.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_sid_book_background
   * @property {string} failed A background task has stopped with an error and is not being processed.
   * @property {string} none No background task exists. Either all sessions were booked synchronously, or the background task has completed.
   * @property {string} pending A background task is queued, waiting to be processed, or is being processed now.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_info} a_info Information about member.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_photo} a_photo Information about the user's photo. The information returned has the following structure:
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_progress} a_progress Information about a user's current progress. By default, this information isn't sent.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_quiz} a_quiz Quiz information that concerns current visit.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_resource} a_resource A list of information for any associated resources for this visit. Each element:
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_wait_confirm} a_wait_confirm The date and time when the client transitioned from the wait list to the active list, in human-readable format. Empty array if the visit is not awaiting confirmation. Each element:
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_a_wearable} a_wearable A list of information pertaining to the client's wearables.
   * @property {boolean} can_makeup_cancel `true` if the visit can be cancelled early with a make-up pass: it is booked and qualifies for a pass under the Make-up Passes policy of the business. `false` otherwise; then the other make-up fields of a booked visit are `false` or empty.
   * @property {boolean} can_makeup_override `true` if the current user may choose whether to issue the make-up pass of an early cancel: the user has the privilege "Override make-up passes" or is an administrator. `false` if only the default of the policy is accepted, or if the visit does not qualify (`can_makeup_cancel` is `false`).
   * @property {boolean} can_profile If `true`, the current user can access this client profile.
   * @property {string} dt_book The date the session was booked, in UTC.
   * @property {string} dt_date The date of the session, in UTC.
   * @property {string} dt_expire The date the Purchase Option that was used will expire, in UTC.
   * @property {string} dt_register The date the client checked in for the visit, in UTC.
   * @property {string} dtu_wait_confirm The date and time in UTC when the last offer of a spot from the wait list (the confirmation email) was sent for the visit, for example `2026-12-10 14:30:00`. An empty string if none is stored: a booking from the wait list and a session that becomes full clear it.
   * @property {string} dtu_wait_promote The date and time in UTC when the visit moved from the wait list to the active list, for example `2026-12-10 14:30:00`. An empty string if the visit did not come from the wait list.
   * @property {string} html_age The client age.
   * @property {string} html_book_by The name of the person who booked this visit.
   * @property {string} html_gender_class The name of the icon to show under gender in the class attendance list.
   * @property {string} html_member The client's member ID, if set.
   * @property {string} html_tooltip_book_by When and where this visit was booked, along with who booked it.
   * @property {number} i The default place in the list to show this client. This is a deprecated copy of the `i_order` field.
   * @property {number} i_left The number of visits left on this Purchase Option. This will be `NULL` if there's no limit. Minutes where the attendance restriction of the Purchase Option that leaves the least counts time; see `id_limit_unit`.
   * @property {number} i_order The default place in the list to show this client.
   * @property {number} i_total The total visits available from this Purchase Option. The limit in minutes where the attendance restriction of the Purchase Option that leaves the least counts time; see `id_limit_unit`.
   * @property {number} i_visit_return Number of purchase option usages that was returned to user.
   * @property {number} id_gender The gender ID of the client. One of the {@link AGenderSid} constants.
   * @property {number} id_limit_unit The unit of `i_left` and `i_total` (WL-97026), one of {@link Wl_Promotion_Restriction_LimitUnitEnum} constants: {@link Wl_Promotion_Restriction_LimitUnitEnum} where they count visits; {@link Wl_Promotion_Restriction_LimitUnitEnum} or {@link Wl_Promotion_Restriction_LimitUnitEnum} where the attendance restriction of the Purchase Option counts time, the unit in which its limit is set, and {@link Wl_Promotion_Restriction_LimitUnitEnum} for a time pass (`is_duration_pass`); in both cases `i_left` and `i_total` are minutes. {@link Wl_Promotion_Restriction_LimitUnitEnum} for a visit not paid with a Purchase Option.
   * @property {number} id_pass_prospect If this visit was paid for by an external system, this ID will be set. Otherwise, it will be `0`. One of {@link Wl_Visit_PassProspectSid} constants.
   * @property {number} id_program The program ID of the Purchase Option. One of the {@link RsProgramSid} constants.
   * @property {number} id_visit The status of the visit. One of the {@link Wl_Visit_VisitSid} constants.
   * @property {boolean} is_attend This will be `true` if the client has attended the visit.
   * @property {boolean} is_deposit This will be `true` if the client has paid a deposit for the visit.
   * @property {boolean} is_duration_pass This will be `true` if the Purchase Option used is a duration pass.
   * @property {boolean} is_early This will be `true` if the client has canceled the visit early, incurring no penalty. This will be `false` if canceled late or if not canceled at all.
   * @property {boolean} is_free This will be `true` if the visit is free.
   * @property {boolean} is_guest `true` if this visit is paid with a guest pass. When `true`, `text_promotion` contains the formatted guest label instead of the Purchase Option title.
   * @property {boolean} is_hidden This will be `true` if details on this visit should be hidden from staff members.
   * @property {boolean} is_makeup_at_maximum `true` if the client already holds the maximum number of active make-up passes of the policy: by default an early cancel issues no pass then. `false` otherwise, also if the visit does not qualify.
   * @property {boolean} is_makeup_cancel `true` if the visit is an Early Cancel (Make-up): the client cancelled early, and the visit is used and is not returned to the Purchase Option. `id_visit` gives such a visit as {@link Wl_Visit_VisitSid}, so this field tells it from a regular early cancel. `false` for any other visit.
   * @property {boolean} is_makeup_limit `true` if the client has reached the purchase limit of the make-up pass, so no pass can be issued. `false` otherwise, also if the visit does not qualify.
   * @property {boolean} is_penalty This will be `true` if this visit was cancelled late and a penalty is applied.
   * @property {boolean} is_promotion_first This will be `true` if this was the first visit for the Purchase Option used.
   * @property {boolean} is_promotion_last This will be `true` if this was the latest visit for the Purchase Option used.
   * @property {boolean} is_unlimited This will be `true` if the Purchase Option used has no usage limits.
   * @property {boolean} is_visit This will be `true` if this visit is still considered valid. If visit was removed by the system or a staff member, this will be `false`.
   * @property {boolean} is_wait This will be `true` if the visit is on the waiting list.
   * @property {boolean} is_wait_confirm This will be `true` if the visit is awaiting confirmation.
   * @property {boolean} is_wait_confirm_expire `true` if an offer of a spot to this visit expired and the record of that spot is still stored, `false` otherwise.
   * @property {boolean} is_wait_priority This will be `true` if the visit has priority on the wait list.
   * @property {string} k_location The key of the location.
   * @property {string} k_login_promotion The key of the client's Purchase Option.
   * @property {string} k_login_promotion_spend The key of the Purchase Option whose visit was spent when the visit was cancelled early and a make-up pass was issued. Such a visit is returned with `id_visit` {@link Wl_Visit_VisitSid} and has no `k_login_promotion`. The Purchase Option may belong to another client (a shared pass). An empty string for any other visit, including an early cancel that issued no make-up pass (the client holds the maximum of the make-up passes or reached their purchase limit) and a visit whose status was changed after such a cancel.
   * @property {string} k_visit The key of the visit.
   * @property {?string} o_purchase_item The purchase used to pay for the session. Instance of {@link Wl_Profile_PurchaseList_PurchaseListElementModel}. `null` if the visit has no associated purchase or access is denied. Only present when `is_purchase_info_return` is `true`.
   * @property {string} s_expire The expiry information for the Purchase Option. This field is deprecated, use the text_ version instead.
   * @property {string} s_firstname The client's first name. This field is deprecated, use the text_ version instead.
   * @property {string} s_lastname The client's last name. This field is deprecated, use the text_ version instead.
   * @property {string} s_note Any notes tied to the client. This field is deprecated, use the text_ version instead.
   * @property {string} s_promotion The description of the type of Purchase Option. This field is deprecated, use the text_ version instead.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active_sid_book_background} sid_book_background The status of background booking for a multi-session block event. One of the following values:
   * @property {string} text_expire The expiry information for the Purchase Option.
   * @property {string} text_firstname The client first name.
   * @property {string} text_lastname The client last name.
   * @property {string} text_left The time left on the Purchase Option, or of its attendance restriction counting time, in hours and minutes, for example `2 h 25 min`. An empty string if the Purchase Option is not of type {@link RsProgramTypeSid} and its attendance restrictions do not count time, or if it has no time limit.
   * @property {string} text_makeup_pass The sentence of the Make-up pass section of an early cancel, for example "Jane will receive 1 Make-up Class Pass. It expires on Nov 5, 2026.", "Jane already has 2 active make-up passes, which is the maximum." or "Jane has reached the purchase limit for Make-up Class Pass, so no pass will be issued.". An empty string if the visit does not qualify (`can_makeup_cancel` is `false`).
   * @property {string} text_makeup_status The outcome of an Early Cancel (Make-up) (`is_makeup_cancel` is `true`): "Make-up Pass issued" or "No make-up pass issued". When the current user is paid for the session, a middle dot between spaces and "You are paid for this session" follow: the user is the staff member of the appointment or an instructor of the class session, and the own pay rate pays the make-up early cancellations; or the user is neither, has the {@link Wl_Privilege_PrivilegeSid} privilege, and the pay rate of the staff member of the appointment or of any instructor of the class session pays them. The pay part is never given by {@link Wl_Login_Attendance_AttendanceListByTokenModel}. An empty string for any other visit.
   * @property {string} text_note Any notes tied to the client.
   * @property {?string} text_phone The phone number the staff calls for a Phone Call booking, in the international E.164 format, for example `+15550101001`. `null` if the visit is not a Phone Call or has no number. The number is returned wherever the visit is returned, like the meeting link of a virtual appointment, also to a caller with a token or a guest application and without the {@link Wl_Privilege_PrivilegeSid} privilege.
   * @property {string} text_promotion The description of the type of Purchase Option. When `is_guest` is `true`, this contains a formatted label such as "Guest of [Member Name] - [Pass Name]" instead of the raw Purchase Option title.
   * @property {string} text_promotion_return Title of purchase option usages of that was returned to user.
   * @property {string} text_promotion_spend The title of the Purchase Option whose visit was spent when the visit was cancelled early and a make-up pass was issued, see `k_login_promotion_spend`. The plain title, without the guest label of `text_promotion`. An empty string when `k_login_promotion_spend` is empty.
   * @property {string} text_restrict_title The Purchase Option restriction description. It can be empty string when the Purchase Option has no restrictions.
   * @property {string} text_visit_status_class The class visit status.
   * @property {string} text_visit_status_icon The icon to use for the class visit status.
   * @property {string} text_wearable The wearable device ID.
   * @property {string} uid The client user key.
   * @property {string} uid_book The key of the user who made the booking. If differing from `uid`, the booking could have been made by a staff or family member.
   * @property {string} url-cancel The URL that can be used to cancel the visit.
   * @property {string} url-cancel-admin The URL that can be used by an admin to cancel the visit.
   * @property {string} url-login-view The URL that for the user's page.
   * @property {string} url-mail The URL to a page for sending an email to the client.
   * @property {string} url-profile The URL that for the client's profile.
   */

  /**
   * The list of clients in the active attendance list who haven't confirmed or canceled.
   * Each element is an array with the following fields:
   *
   * @get result
   * @type {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_active[]}
   */
  this.a_list_active = undefined;

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_info_a_icon
   * @property {string} s_color_background Color of background.
   * @property {string} s_color_foreground Color of letter.
   * @property {string} s_letter Icon letter.
   * @property {string} s_shape Symbol from font of shapes.
   * @property {string} s_title Title.
   * @property {string} sid_shape SID of the icon type shape. Constant from {@link Wl_Login_Type_ShapeSid}.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_info_a_vaccination_status
   * @property {string} sid_vaccination_status Vaccination status sid. Result from {@link Wl_Login_Member_VaccinationStatus_VaccinationStatusSid} method.
   * @property {string} text_vaccination_status Vaccination status.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_info_a_note
   * @property {string} html_note HTML text ready to be pasted in browser.
   * @property {boolean} is_flag `true` if this note has a flag; `false` otherwise.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_info
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_info_a_icon} a_icon List of icons with additional information about business member.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_info_a_note} a_note List of client's notes. Every element has keys:
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_info_a_vaccination_status} a_vaccination_status Information about users vaccination status.
   * @property {string} html_credit Amount the client owns to the business.
   * @property {string} html_note User`s login notes.
   * @property {number} i_visit_credit Count of unpaid visits if client has at least one.
   * @property {boolean} is_account_positive If the user has a positive balance on his account.
   * @property {boolean} is_birthday If a user has a birthday today.
   * @property {boolean} is_contract `true` if client has some contracts that he should agree.
   * @property {boolean} is_family_payer `true` if the user makes payments for a family member, `false` otherwise.
   * @property {boolean} is_first `true` if this is a first visit of the client.
   * @property {boolean} is_form `true` if the client has uncompleted one or more forms.
   * @property {boolean} is_task_active `true` if for user exists not completed tasks.
   * @property {boolean} is_task_urgent `true` if for user exists urgent tasks.
   * @property {boolean} is_waiver `true` if client has not agreed with online waiver.
   * @property {string} k_currency Currency of business `$k_business`.
   * @property {string} m_credit User's account balance.
   * @property {boolean} show_amount Display user balance or not.
   * @property {string} text_address User's address.
   * @property {string} text_age Users age. Appears only on the day of birth.
   * @property {string} text_firstname Users first name.
   * @property {string} text_mail User's email.
   * @property {string} text_phone User's cell phone.
   * @property {string} text_visit_credit Link to the page with client's attendance.
   * @property {string} url_attendance Link to the page with information about client's account balance.
   * @property {string} url_billing Link to user's billing page.
   * @property {string} url_contract Link to user's contract page
   * @property {string} url_form Link to user's forms page.
   * @property {string} url_overview Link to the client's overview page. Empty if for user not existing active or urgent tasks.
   * @property {string} url_profile Link to user's profile.
   * @property {string} url_waiver Link to user's waiver page.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_photo
   * @property {number} i_height The height of the photo.
   * @property {number} i_width The width of the photo.
   * @property {boolean} is_empty This will be `true` if a photo hasn't been set yet.
   * @property {string} s_url The URL of the photo.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_progress
   * @property {number} id_field Field ID. One of the {@link Wl_Member_Progress_Field_ProgressFieldSid}.
   * @property {number} id_measurement_unit Field measurement unit ID. One of the {@link Wl_Member_Progress_Field_MeasurementSid} constants.
   * @property {number} id_type Field type ID. One of the {@link Wl_Member_Progress_Field_TypeSid} constants.
   * @property {string} k_field Field key.
   * @property {string} text_name Translated field name.
   * @property {string} x_value Progress field log value.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_quiz
   * @property {number} id_status Response status ID. One of {@link Core_Quiz_Response_ResponseStatusSid} constants.
   * @property {boolean} is_hide Whether it's hidden. `true` quiz is hidden, `false` otherwise.
   * @property {boolean} is_require Whether it's required. `true` quiz is required, `false` otherwise.
   * @property {string} k_quiz Quiz key.
   * @property {string} k_quiz_login Quiz login key.
   * @property {string} k_quiz_response Quiz response key.
   * @property {string} text_title Quiz title.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_resource
   * @property {number} i_index Index of the resource among multiple assets. `0` if the resource was booked from the wait list.
   * @property {string} k_resource Resource key.
   * @property {string} text_alias Resource layout alias.
   * @property {string} text_title Resource title.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_wait_confirm
   * @property {string} s_day The formatted date string (for example, "Monday, Nov 08, 2021").
   * @property {string} s_time The formatted time string (for example, "10:00 AM").
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_wearable
   * @property {number} id_type Device type ID. One of {@link Wl_Profile_Sensor_SensorTypesSid} constants.
   * @property {boolean} is_remove `true` if the device has been removed.
   * @property {string} s_sensor Sensor identifier. Also used as the array key.
   * @property {string} text_name Device name.
   * @property {string} uid User key.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_sid_book_background
   * @property {string} failed A background task has stopped with an error and is not being processed.
   * @property {string} none No background task exists. Either all sessions were booked synchronously, or the background task has completed.
   * @property {string} pending A background task is queued, waiting to be processed, or is being processed now.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_info} a_info Information about member.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_photo} a_photo Information about the user's photo. The information returned has the following structure:
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_progress} a_progress Information about a user's current progress. By default, this information isn't sent.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_quiz} a_quiz Quiz information that concerns current visit.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_resource} a_resource A list of information for any associated resources for this visit. Each element:
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_wait_confirm} a_wait_confirm The date and time when the client transitioned from the wait list to the active list, in human-readable format. Empty array if the visit is not awaiting confirmation. Each element:
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_a_wearable} a_wearable A list of information pertaining to the client's wearables.
   * @property {boolean} can_makeup_cancel `true` if the visit can be cancelled early with a make-up pass: it is booked and qualifies for a pass under the Make-up Passes policy of the business. `false` otherwise; then the other make-up fields of a booked visit are `false` or empty.
   * @property {boolean} can_makeup_override `true` if the current user may choose whether to issue the make-up pass of an early cancel: the user has the privilege "Override make-up passes" or is an administrator. `false` if only the default of the policy is accepted, or if the visit does not qualify (`can_makeup_cancel` is `false`).
   * @property {boolean} can_profile If `true`, the current user can access this client profile.
   * @property {string} dt_book The date the session was booked, in UTC.
   * @property {string} dt_date The date of the session, in UTC.
   * @property {string} dt_expire The date the Purchase Option that was used will expire, in UTC.
   * @property {string} dt_register The date the client checked in for the visit, in UTC.
   * @property {string} dtu_wait_confirm The date and time in UTC when the last offer of a spot from the wait list (the confirmation email) was sent for the visit, for example `2026-12-10 14:30:00`. An empty string if none is stored: a booking from the wait list and a session that becomes full clear it.
   * @property {string} dtu_wait_promote The date and time in UTC when the visit moved from the wait list to the active list, for example `2026-12-10 14:30:00`. An empty string if the visit did not come from the wait list.
   * @property {string} html_age The client age.
   * @property {string} html_book_by The name of the person who booked this visit.
   * @property {string} html_gender_class The name of the icon to show under gender in the class attendance list.
   * @property {string} html_member The client's member ID, if set.
   * @property {string} html_tooltip_book_by When and where this visit was booked, along with who booked it.
   * @property {number} i The default place in the list to show this client. This is a deprecated copy of the `i_order` field.
   * @property {number} i_left The number of visits left on this Purchase Option. This will be `NULL` if there's no limit. Minutes where the attendance restriction of the Purchase Option that leaves the least counts time; see `id_limit_unit`.
   * @property {number} i_order The default place in the list to show this client.
   * @property {number} i_total The total visits available from this Purchase Option. The limit in minutes where the attendance restriction of the Purchase Option that leaves the least counts time; see `id_limit_unit`.
   * @property {number} i_visit_return Number of purchase option usages that was returned to user.
   * @property {number} id_gender The gender ID of the client. One of the {@link AGenderSid} constants.
   * @property {number} id_limit_unit The unit of `i_left` and `i_total` (WL-97026), one of {@link Wl_Promotion_Restriction_LimitUnitEnum} constants: {@link Wl_Promotion_Restriction_LimitUnitEnum} where they count visits; {@link Wl_Promotion_Restriction_LimitUnitEnum} or {@link Wl_Promotion_Restriction_LimitUnitEnum} where the attendance restriction of the Purchase Option counts time, the unit in which its limit is set, and {@link Wl_Promotion_Restriction_LimitUnitEnum} for a time pass (`is_duration_pass`); in both cases `i_left` and `i_total` are minutes. {@link Wl_Promotion_Restriction_LimitUnitEnum} for a visit not paid with a Purchase Option.
   * @property {number} id_pass_prospect If this visit was paid for by an external system, this ID will be set. Otherwise, it will be `0`. One of {@link Wl_Visit_PassProspectSid} constants.
   * @property {number} id_program The program ID of the Purchase Option. One of the {@link RsProgramSid} constants.
   * @property {number} id_visit The status of the visit. One of the {@link Wl_Visit_VisitSid} constants.
   * @property {boolean} is_attend This will be `true` if the client has attended the visit.
   * @property {boolean} is_deposit This will be `true` if the client has paid a deposit for the visit.
   * @property {boolean} is_duration_pass This will be `true` if the Purchase Option used is a duration pass.
   * @property {boolean} is_early This will be `true` if the client has canceled the visit early, incurring no penalty. This will be `false` if canceled late or if not canceled at all.
   * @property {boolean} is_free This will be `true` if the visit is free.
   * @property {boolean} is_guest `true` if this visit is paid with a guest pass. When `true`, `text_promotion` contains the formatted guest label instead of the Purchase Option title.
   * @property {boolean} is_hidden This will be `true` if details on this visit should be hidden from staff members.
   * @property {boolean} is_makeup_at_maximum `true` if the client already holds the maximum number of active make-up passes of the policy: by default an early cancel issues no pass then. `false` otherwise, also if the visit does not qualify.
   * @property {boolean} is_makeup_cancel `true` if the visit is an Early Cancel (Make-up): the client cancelled early, and the visit is used and is not returned to the Purchase Option. `id_visit` gives such a visit as {@link Wl_Visit_VisitSid}, so this field tells it from a regular early cancel. `false` for any other visit.
   * @property {boolean} is_makeup_limit `true` if the client has reached the purchase limit of the make-up pass, so no pass can be issued. `false` otherwise, also if the visit does not qualify.
   * @property {boolean} is_penalty This will be `true` if this visit was cancelled late and a penalty is applied.
   * @property {boolean} is_promotion_first This will be `true` if this was the first visit for the Purchase Option used.
   * @property {boolean} is_promotion_last This will be `true` if this was the latest visit for the Purchase Option used.
   * @property {boolean} is_unlimited This will be `true` if the Purchase Option used has no usage limits.
   * @property {boolean} is_visit This will be `true` if this visit is still considered valid. If visit was removed by the system or a staff member, this will be `false`.
   * @property {boolean} is_wait This will be `true` if the visit is on the waiting list.
   * @property {boolean} is_wait_confirm This will be `true` if the visit is awaiting confirmation.
   * @property {boolean} is_wait_confirm_expire `true` if an offer of a spot to this visit expired and the record of that spot is still stored, `false` otherwise.
   * @property {boolean} is_wait_priority This will be `true` if the visit has priority on the wait list.
   * @property {string} k_location The key of the location.
   * @property {string} k_login_promotion The key of the client's Purchase Option.
   * @property {string} k_login_promotion_spend The key of the Purchase Option whose visit was spent when the visit was cancelled early and a make-up pass was issued. Such a visit is returned with `id_visit` {@link Wl_Visit_VisitSid} and has no `k_login_promotion`. The Purchase Option may belong to another client (a shared pass). An empty string for any other visit, including an early cancel that issued no make-up pass (the client holds the maximum of the make-up passes or reached their purchase limit) and a visit whose status was changed after such a cancel.
   * @property {string} k_visit The key of the visit.
   * @property {?string} o_purchase_item The purchase used to pay for the session. Instance of {@link Wl_Profile_PurchaseList_PurchaseListElementModel}. `null` if the visit has no associated purchase or access is denied. Only present when `is_purchase_info_return` is `true`.
   * @property {string} s_expire The expiry information for the Purchase Option. This field is deprecated, use the text_ version instead.
   * @property {string} s_firstname The client's first name. This field is deprecated, use the text_ version instead.
   * @property {string} s_lastname The client's last name. This field is deprecated, use the text_ version instead.
   * @property {string} s_note Any notes tied to the client. This field is deprecated, use the text_ version instead.
   * @property {string} s_promotion The description of the type of Purchase Option. This field is deprecated, use the text_ version instead.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm_sid_book_background} sid_book_background The status of background booking for a multi-session block event. One of the following values:
   * @property {string} text_expire The expiry information for the Purchase Option.
   * @property {string} text_firstname The client first name.
   * @property {string} text_lastname The client last name.
   * @property {string} text_left The time left on the Purchase Option, or of its attendance restriction counting time, in hours and minutes, for example `2 h 25 min`. An empty string if the Purchase Option is not of type {@link RsProgramTypeSid} and its attendance restrictions do not count time, or if it has no time limit.
   * @property {string} text_makeup_pass The sentence of the Make-up pass section of an early cancel, for example "Jane will receive 1 Make-up Class Pass. It expires on Nov 5, 2026.", "Jane already has 2 active make-up passes, which is the maximum." or "Jane has reached the purchase limit for Make-up Class Pass, so no pass will be issued.". An empty string if the visit does not qualify (`can_makeup_cancel` is `false`).
   * @property {string} text_makeup_status The outcome of an Early Cancel (Make-up) (`is_makeup_cancel` is `true`): "Make-up Pass issued" or "No make-up pass issued". When the current user is paid for the session, a middle dot between spaces and "You are paid for this session" follow: the user is the staff member of the appointment or an instructor of the class session, and the own pay rate pays the make-up early cancellations; or the user is neither, has the {@link Wl_Privilege_PrivilegeSid} privilege, and the pay rate of the staff member of the appointment or of any instructor of the class session pays them. The pay part is never given by {@link Wl_Login_Attendance_AttendanceListByTokenModel}. An empty string for any other visit.
   * @property {string} text_note Any notes tied to the client.
   * @property {?string} text_phone The phone number the staff calls for a Phone Call booking, in the international E.164 format, for example `+15550101001`. `null` if the visit is not a Phone Call or has no number. The number is returned wherever the visit is returned, like the meeting link of a virtual appointment, also to a caller with a token or a guest application and without the {@link Wl_Privilege_PrivilegeSid} privilege.
   * @property {string} text_promotion The description of the type of Purchase Option. When `is_guest` is `true`, this contains a formatted label such as "Guest of [Member Name] - [Pass Name]" instead of the raw Purchase Option title.
   * @property {string} text_promotion_return Title of purchase option usages of that was returned to user.
   * @property {string} text_promotion_spend The title of the Purchase Option whose visit was spent when the visit was cancelled early and a make-up pass was issued, see `k_login_promotion_spend`. The plain title, without the guest label of `text_promotion`. An empty string when `k_login_promotion_spend` is empty.
   * @property {string} text_restrict_title The Purchase Option restriction description. It can be empty string when the Purchase Option has no restrictions.
   * @property {string} text_visit_status_class The class visit status.
   * @property {string} text_visit_status_icon The icon to use for the class visit status.
   * @property {string} text_wearable The wearable device ID.
   * @property {string} uid The client user key.
   * @property {string} uid_book The key of the user who made the booking. If differing from `uid`, the booking could have been made by a staff or family member.
   * @property {string} url-cancel The URL that can be used to cancel the visit.
   * @property {string} url-cancel-admin The URL that can be used by an admin to cancel the visit.
   * @property {string} url-login-view The URL that for the user's page.
   * @property {string} url-mail The URL to a page for sending an email to the client.
   * @property {string} url-profile The URL that for the client's profile.
   */

  /**
   * The list of clients who have confirmed their attendance.
   *
   * @get result
   * @type {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_confirm[]}
   */
  this.a_list_confirm = undefined;

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_info_a_icon
   * @property {string} s_color_background Color of background.
   * @property {string} s_color_foreground Color of letter.
   * @property {string} s_letter Icon letter.
   * @property {string} s_shape Symbol from font of shapes.
   * @property {string} s_title Title.
   * @property {string} sid_shape SID of the icon type shape. Constant from {@link Wl_Login_Type_ShapeSid}.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_info_a_vaccination_status
   * @property {string} sid_vaccination_status Vaccination status sid. Result from {@link Wl_Login_Member_VaccinationStatus_VaccinationStatusSid} method.
   * @property {string} text_vaccination_status Vaccination status.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_info_a_note
   * @property {string} html_note HTML text ready to be pasted in browser.
   * @property {boolean} is_flag `true` if this note has a flag; `false` otherwise.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_info
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_info_a_icon} a_icon List of icons with additional information about business member.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_info_a_note} a_note List of client's notes. Every element has keys:
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_info_a_vaccination_status} a_vaccination_status Information about users vaccination status.
   * @property {string} html_credit Amount the client owns to the business.
   * @property {string} html_note User`s login notes.
   * @property {number} i_visit_credit Count of unpaid visits if client has at least one.
   * @property {boolean} is_account_positive If the user has a positive balance on his account.
   * @property {boolean} is_birthday If a user has a birthday today.
   * @property {boolean} is_contract `true` if client has some contracts that he should agree.
   * @property {boolean} is_family_payer `true` if the user makes payments for a family member, `false` otherwise.
   * @property {boolean} is_first `true` if this is a first visit of the client.
   * @property {boolean} is_form `true` if the client has uncompleted one or more forms.
   * @property {boolean} is_task_active `true` if for user exists not completed tasks.
   * @property {boolean} is_task_urgent `true` if for user exists urgent tasks.
   * @property {boolean} is_waiver `true` if client has not agreed with online waiver.
   * @property {string} k_currency Currency of business `$k_business`.
   * @property {string} m_credit User's account balance.
   * @property {boolean} show_amount Display user balance or not.
   * @property {string} text_address User's address.
   * @property {string} text_age Users age. Appears only on the day of birth.
   * @property {string} text_firstname Users first name.
   * @property {string} text_mail User's email.
   * @property {string} text_phone User's cell phone.
   * @property {string} text_visit_credit Link to the page with client's attendance.
   * @property {string} url_attendance Link to the page with information about client's account balance.
   * @property {string} url_billing Link to user's billing page.
   * @property {string} url_contract Link to user's contract page
   * @property {string} url_form Link to user's forms page.
   * @property {string} url_overview Link to the client's overview page. Empty if for user not existing active or urgent tasks.
   * @property {string} url_profile Link to user's profile.
   * @property {string} url_waiver Link to user's waiver page.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_photo
   * @property {number} i_height The height of the photo.
   * @property {number} i_width The width of the photo.
   * @property {boolean} is_empty This will be `true` if a photo hasn't been set yet.
   * @property {string} s_url The URL of the photo.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_progress
   * @property {number} id_field Field ID. One of the {@link Wl_Member_Progress_Field_ProgressFieldSid}.
   * @property {number} id_measurement_unit Field measurement unit ID. One of the {@link Wl_Member_Progress_Field_MeasurementSid} constants.
   * @property {number} id_type Field type ID. One of the {@link Wl_Member_Progress_Field_TypeSid} constants.
   * @property {string} k_field Field key.
   * @property {string} text_name Translated field name.
   * @property {string} x_value Progress field log value.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_quiz
   * @property {number} id_status Response status ID. One of {@link Core_Quiz_Response_ResponseStatusSid} constants.
   * @property {boolean} is_hide Whether it's hidden. `true` quiz is hidden, `false` otherwise.
   * @property {boolean} is_require Whether it's required. `true` quiz is required, `false` otherwise.
   * @property {string} k_quiz Quiz key.
   * @property {string} k_quiz_login Quiz login key.
   * @property {string} k_quiz_response Quiz response key.
   * @property {string} text_title Quiz title.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_resource
   * @property {number} i_index Index of the resource among multiple assets. `0` if the resource was booked from the wait list.
   * @property {string} k_resource Resource key.
   * @property {string} text_alias Resource layout alias.
   * @property {string} text_title Resource title.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_wait_confirm
   * @property {string} s_day The formatted date string (for example, "Monday, Nov 08, 2021").
   * @property {string} s_time The formatted time string (for example, "10:00 AM").
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_wearable
   * @property {number} id_type Device type ID. One of {@link Wl_Profile_Sensor_SensorTypesSid} constants.
   * @property {boolean} is_remove `true` if the device has been removed.
   * @property {string} s_sensor Sensor identifier. Also used as the array key.
   * @property {string} text_name Device name.
   * @property {string} uid User key.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_sid_book_background
   * @property {string} failed A background task has stopped with an error and is not being processed.
   * @property {string} none No background task exists. Either all sessions were booked synchronously, or the background task has completed.
   * @property {string} pending A background task is queued, waiting to be processed, or is being processed now.
   */

  /**
   * @typedef {{}} Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_info} a_info Information about member.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_photo} a_photo Information about the user's photo. The information returned has the following structure:
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_progress} a_progress Information about a user's current progress. By default, this information isn't sent.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_quiz} a_quiz Quiz information that concerns current visit.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_resource} a_resource A list of information for any associated resources for this visit. Each element:
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_wait_confirm} a_wait_confirm The date and time when the client transitioned from the wait list to the active list, in human-readable format. Empty array if the visit is not awaiting confirmation. Each element:
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_a_wearable} a_wearable A list of information pertaining to the client's wearables.
   * @property {boolean} can_makeup_cancel `true` if the visit can be cancelled early with a make-up pass: it is booked and qualifies for a pass under the Make-up Passes policy of the business. `false` otherwise; then the other make-up fields of a booked visit are `false` or empty.
   * @property {boolean} can_makeup_override `true` if the current user may choose whether to issue the make-up pass of an early cancel: the user has the privilege "Override make-up passes" or is an administrator. `false` if only the default of the policy is accepted, or if the visit does not qualify (`can_makeup_cancel` is `false`).
   * @property {boolean} can_profile If `true`, the current user can access this client profile.
   * @property {string} dt_book The date the session was booked, in UTC.
   * @property {string} dt_date The date of the session, in UTC.
   * @property {string} dt_expire The date the Purchase Option that was used will expire, in UTC.
   * @property {string} dt_register The date the client checked in for the visit, in UTC.
   * @property {string} dtu_wait_confirm The date and time in UTC when the last offer of a spot from the wait list (the confirmation email) was sent for the visit, for example `2026-12-10 14:30:00`. An empty string if none is stored: a booking from the wait list and a session that becomes full clear it.
   * @property {string} dtu_wait_promote The date and time in UTC when the visit moved from the wait list to the active list, for example `2026-12-10 14:30:00`. An empty string if the visit did not come from the wait list.
   * @property {string} html_age The client age.
   * @property {string} html_book_by The name of the person who booked this visit.
   * @property {string} html_gender_class The name of the icon to show under gender in the class attendance list.
   * @property {string} html_member The client's member ID, if set.
   * @property {string} html_tooltip_book_by When and where this visit was booked, along with who booked it.
   * @property {number} i The default place in the list to show this client. This is a deprecated copy of the `i_order` field.
   * @property {number} i_left The number of visits left on this Purchase Option. This will be `NULL` if there's no limit. Minutes where the attendance restriction of the Purchase Option that leaves the least counts time; see `id_limit_unit`.
   * @property {number} i_order The default place in the list to show this client.
   * @property {number} i_total The total visits available from this Purchase Option. The limit in minutes where the attendance restriction of the Purchase Option that leaves the least counts time; see `id_limit_unit`.
   * @property {number} i_visit_return Number of purchase option usages that was returned to user.
   * @property {number} id_gender The gender ID of the client. One of the {@link AGenderSid} constants.
   * @property {number} id_limit_unit The unit of `i_left` and `i_total` (WL-97026), one of {@link Wl_Promotion_Restriction_LimitUnitEnum} constants: {@link Wl_Promotion_Restriction_LimitUnitEnum} where they count visits; {@link Wl_Promotion_Restriction_LimitUnitEnum} or {@link Wl_Promotion_Restriction_LimitUnitEnum} where the attendance restriction of the Purchase Option counts time, the unit in which its limit is set, and {@link Wl_Promotion_Restriction_LimitUnitEnum} for a time pass (`is_duration_pass`); in both cases `i_left` and `i_total` are minutes. {@link Wl_Promotion_Restriction_LimitUnitEnum} for a visit not paid with a Purchase Option.
   * @property {number} id_pass_prospect If this visit was paid for by an external system, this ID will be set. Otherwise, it will be `0`. One of {@link Wl_Visit_PassProspectSid} constants.
   * @property {number} id_program The program ID of the Purchase Option. One of the {@link RsProgramSid} constants.
   * @property {number} id_visit The status of the visit. One of the {@link Wl_Visit_VisitSid} constants.
   * @property {boolean} is_attend This will be `true` if the client has attended the visit.
   * @property {boolean} is_deposit This will be `true` if the client has paid a deposit for the visit.
   * @property {boolean} is_duration_pass This will be `true` if the Purchase Option used is a duration pass.
   * @property {boolean} is_early This will be `true` if the client has canceled the visit early, incurring no penalty. This will be `false` if canceled late or if not canceled at all.
   * @property {boolean} is_free This will be `true` if the visit is free.
   * @property {boolean} is_guest `true` if this visit is paid with a guest pass. When `true`, `text_promotion` contains the formatted guest label instead of the Purchase Option title.
   * @property {boolean} is_hidden This will be `true` if details on this visit should be hidden from staff members.
   * @property {boolean} is_makeup_at_maximum `true` if the client already holds the maximum number of active make-up passes of the policy: by default an early cancel issues no pass then. `false` otherwise, also if the visit does not qualify.
   * @property {boolean} is_makeup_cancel `true` if the visit is an Early Cancel (Make-up): the client cancelled early, and the visit is used and is not returned to the Purchase Option. `id_visit` gives such a visit as {@link Wl_Visit_VisitSid}, so this field tells it from a regular early cancel. `false` for any other visit.
   * @property {boolean} is_makeup_limit `true` if the client has reached the purchase limit of the make-up pass, so no pass can be issued. `false` otherwise, also if the visit does not qualify.
   * @property {boolean} is_penalty This will be `true` if this visit was cancelled late and a penalty is applied.
   * @property {boolean} is_promotion_first This will be `true` if this was the first visit for the Purchase Option used.
   * @property {boolean} is_promotion_last This will be `true` if this was the latest visit for the Purchase Option used.
   * @property {boolean} is_unlimited This will be `true` if the Purchase Option used has no usage limits.
   * @property {boolean} is_visit This will be `true` if this visit is still considered valid. If visit was removed by the system or a staff member, this will be `false`.
   * @property {boolean} is_wait This will be `true` if the visit is on the waiting list.
   * @property {boolean} is_wait_confirm This will be `true` if the visit is awaiting confirmation.
   * @property {boolean} is_wait_confirm_expire `true` if an offer of a spot to this visit expired and the record of that spot is still stored, `false` otherwise.
   * @property {boolean} is_wait_priority This will be `true` if the visit has priority on the wait list.
   * @property {string} k_location The key of the location.
   * @property {string} k_login_promotion The key of the client's Purchase Option.
   * @property {string} k_login_promotion_spend The key of the Purchase Option whose visit was spent when the visit was cancelled early and a make-up pass was issued. Such a visit is returned with `id_visit` {@link Wl_Visit_VisitSid} and has no `k_login_promotion`. The Purchase Option may belong to another client (a shared pass). An empty string for any other visit, including an early cancel that issued no make-up pass (the client holds the maximum of the make-up passes or reached their purchase limit) and a visit whose status was changed after such a cancel.
   * @property {string} k_visit The key of the visit.
   * @property {?string} o_purchase_item The purchase used to pay for the session. Instance of {@link Wl_Profile_PurchaseList_PurchaseListElementModel}. `null` if the visit has no associated purchase or access is denied. Only present when `is_purchase_info_return` is `true`.
   * @property {string} s_expire The expiry information for the Purchase Option. This field is deprecated, use the text_ version instead.
   * @property {string} s_firstname The client's first name. This field is deprecated, use the text_ version instead.
   * @property {string} s_lastname The client's last name. This field is deprecated, use the text_ version instead.
   * @property {string} s_note Any notes tied to the client. This field is deprecated, use the text_ version instead.
   * @property {string} s_promotion The description of the type of Purchase Option. This field is deprecated, use the text_ version instead.
   * @property {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait_sid_book_background} sid_book_background The status of background booking for a multi-session block event. One of the following values:
   * @property {string} text_expire The expiry information for the Purchase Option.
   * @property {string} text_firstname The client first name.
   * @property {string} text_lastname The client last name.
   * @property {string} text_left The time left on the Purchase Option, or of its attendance restriction counting time, in hours and minutes, for example `2 h 25 min`. An empty string if the Purchase Option is not of type {@link RsProgramTypeSid} and its attendance restrictions do not count time, or if it has no time limit.
   * @property {string} text_makeup_pass The sentence of the Make-up pass section of an early cancel, for example "Jane will receive 1 Make-up Class Pass. It expires on Nov 5, 2026.", "Jane already has 2 active make-up passes, which is the maximum." or "Jane has reached the purchase limit for Make-up Class Pass, so no pass will be issued.". An empty string if the visit does not qualify (`can_makeup_cancel` is `false`).
   * @property {string} text_makeup_status The outcome of an Early Cancel (Make-up) (`is_makeup_cancel` is `true`): "Make-up Pass issued" or "No make-up pass issued". When the current user is paid for the session, a middle dot between spaces and "You are paid for this session" follow: the user is the staff member of the appointment or an instructor of the class session, and the own pay rate pays the make-up early cancellations; or the user is neither, has the {@link Wl_Privilege_PrivilegeSid} privilege, and the pay rate of the staff member of the appointment or of any instructor of the class session pays them. The pay part is never given by {@link Wl_Login_Attendance_AttendanceListByTokenModel}. An empty string for any other visit.
   * @property {string} text_note Any notes tied to the client.
   * @property {?string} text_phone The phone number the staff calls for a Phone Call booking, in the international E.164 format, for example `+15550101001`. `null` if the visit is not a Phone Call or has no number. The number is returned wherever the visit is returned, like the meeting link of a virtual appointment, also to a caller with a token or a guest application and without the {@link Wl_Privilege_PrivilegeSid} privilege.
   * @property {string} text_promotion The description of the type of Purchase Option. When `is_guest` is `true`, this contains a formatted label such as "Guest of [Member Name] - [Pass Name]" instead of the raw Purchase Option title.
   * @property {string} text_promotion_return Title of purchase option usages of that was returned to user.
   * @property {string} text_promotion_spend The title of the Purchase Option whose visit was spent when the visit was cancelled early and a make-up pass was issued, see `k_login_promotion_spend`. The plain title, without the guest label of `text_promotion`. An empty string when `k_login_promotion_spend` is empty.
   * @property {string} text_restrict_title The Purchase Option restriction description. It can be empty string when the Purchase Option has no restrictions.
   * @property {string} text_visit_status_class The class visit status.
   * @property {string} text_visit_status_icon The icon to use for the class visit status.
   * @property {string} text_wearable The wearable device ID.
   * @property {string} uid The client user key.
   * @property {string} uid_book The key of the user who made the booking. If differing from `uid`, the booking could have been made by a staff or family member.
   * @property {string} url-cancel The URL that can be used to cancel the visit.
   * @property {string} url-cancel-admin The URL that can be used by an admin to cancel the visit.
   * @property {string} url-login-view The URL that for the user's page.
   * @property {string} url-mail The URL to a page for sending an email to the client.
   * @property {string} url-profile The URL that for the client's profile.
   */

  /**
   * The list of clients who are on the wait list.
   *
   * @get result
   * @type {Wl_Login_Attendance_AttendanceListByTokenModel_a_list_wait[]}
   */
  this.a_list_wait = undefined;

  /**
   * The local date of the class or event session.
   *
   * @get get
   * @type {string}
   */
  this.dt_date_local = "";

  /**
   * The maximum capacity of the class or event session.
   *
   * @get result
   * @type {number}
   */
  this.i_capacity = undefined;

  /**
   * Count client on the attendance.
   *
   * @get result
   * @type {number}
   */
  this.i_client = undefined;

  /**
   * The maximum number of clients on wait list of the class or event session.
   * `0` for appointments, use {@link Wl_Appointment_WaitList_AppointmentWaitListModel} instead.
   *
   * @get result
   * @type {number}
   */
  this.i_wait_list_limit = undefined;

  /**
   * If `true`, then return the purchase used to pay for session.
   * Otherwise, do not return any purchase information.
   *
   * @get get
   * @type {boolean}
   */
  this.is_purchase_info_return = false;

  /**
   * `true` to use class/event specific wait list limit, `false` to use the limit from default policies.
   * `false` for appointments. Use {@link Wl_Appointment_WaitList_AppointmentWaitListModel} instead.
   *
   * @get result
   * @type {boolean}
   */
  this.is_wait_list_limit = undefined;

  /**
   * The appointment key. Not used if requesting information for a class or event session.
   *
   * @get get
   * @type {string}
   */
  this.k_appointment = "";

  /**
   * The business key.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The class period key. Not used if requesting information for an appointment.
   *
   * @get get
   * @type {string}
   */
  this.k_class_period = "";

  /**
   * The Location key.
   *
   * @get result
   * @type {string}
   */
  this.k_location = undefined;

  /**
   * The security token.
   *
   * @get get
   * @type {string}
   */
  this.text_token = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Login_Attendance_AttendanceListByTokenModel);

/**
 * @inheritDoc
 */
Wl_Login_Attendance_AttendanceListByTokenModel.prototype.config=function()
{
  return {"a_field":{"a_list_active":{"get":{"result":true}},"a_list_confirm":{"get":{"result":true}},"a_list_wait":{"get":{"result":true}},"dt_date_local":{"get":{"get":true}},"i_capacity":{"get":{"result":true}},"i_client":{"get":{"result":true}},"i_wait_list_limit":{"get":{"result":true}},"is_purchase_info_return":{"get":{"get":true}},"is_wait_list_limit":{"get":{"result":true}},"k_appointment":{"get":{"get":true}},"k_business":{"get":{"get":true}},"k_class_period":{"get":{"get":true}},"k_location":{"get":{"result":true}},"text_token":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Login_Attendance_AttendanceListByTokenModel.instanceGet
 * @param {string} dt_date_local The local date of the class or event session.
 * @param {string} k_appointment The appointment key. Not used if requesting information for a class or event session.
 * @param {string} k_class_period The class period key. Not used if requesting information for an appointment.
 * @param {string} k_business The business key.
 * @returns {Wl_Login_Attendance_AttendanceListByTokenModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the attendance list for a class period or appointment session.
 *
 * Accepts either a class period key with a local date or an appointment key, validates access and date, and returns
 * the active list, wait list, and confirmed list of attending clients, along with session capacity, wait list limit,
 * and per-client details such as purchase option, visit status, wearables, and quiz responses.
 *
 * @function
 * @name Wl_Login_Attendance_AttendanceListByTokenModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
