/**
 * Update or create staff.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Staff_StaffElement79Model()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,uid_staff";

  /**
   * The keys of the locations of the business whose classes are in the class attendance report email.
   *
   *
   * Not used when the report covers all locations ({@link Wl_Staff_StaffElementModel.is_attendance_location_all}) or only
   * the own classes of the staff member ({@link Wl_Staff_StaffElementModel.is_attendance_own}). Otherwise at least one
   * location is required while the report is sent.
   *
   * `null` means to not change the current value of the field. A new staff member has no locations then.
   *
   * @post post
   * @type {?string[]}
   */
  this.a_attendance_location = null;

  /**
   * The list of locations where the staff member works.
   *
   * `null` means to not change the current value of the field.
   *
   * Unlike {@link Wl_Staff_StaffElementModel}, a new staff member added by a user who is limited to their own locations needs
   * at least one location where that user works in this list: the request is refused otherwise. In a business with
   * one location, and for a user who may work in every location, who works in no location, or who may not edit
   * locations, the list is not checked.
   *
   * @post post
   * @type {?string[]}
   */
  this.a_location = null;

  /**
   * @typedef {{}} Wl_Staff_StaffElement79Model_a_service_remove_a_staff_period
   * @property {?string} dl_end The last date of the period, for example `2026-12-31`. `null` if the period has no end date.
   * @property {?string} dl_start The first date of the period, for example `2026-01-01`. `null` if the period has no start date.
   * @property {string} dt_end_time The end time of the period on its day, for example `18:00:00`.
   * @property {string} dt_start_time The start time of the period on its day, for example `09:00:00`.
   * @property {number} i_day The day of the week of the period: `1` is Monday, `7` is Sunday.
   * @property {?string} k_location The key of the location of the period. `null` if the period has no location.
   * @property {string} k_staff_period The key of the period of the working hours.
   */

  /**
   * @typedef {{}} Wl_Staff_StaffElement79Model_a_service_remove
   * @property {Wl_Staff_StaffElement79Model_a_service_remove_a_staff_period} a_staff_period The periods of the working hours of the staff member from which the appointment type was removed. Empty if no period of the working hours named the appointment type. Every element is one period, as it is stored:
   * @property {string} k_service The key of the appointment type.
   * @property {?string} k_staff_pay The key of the pay rate that the staff member had for the appointment type. `null` if the staff member had no pay rate for it.
   */

  /**
   * The appointment types that this call removed from the staff member in the business, because
   * {@link Wl_Staff_StaffElementModel.is_appointment} was `false`.
   *
   * Empty if {@link Wl_Staff_StaffElementModel.is_appointment} was not `false`, or if the staff member had no appointment
   * types in the business. Every element is one removed appointment type:
   *
   * @post result
   * @type {Wl_Staff_StaffElement79Model_a_service_remove[]}
   */
  this.a_service_remove = undefined;

  /**
   * Employment end date.
   *
   * `null` means to not change the current value of the field.
   *
   * @post post
   * @type {?string}
   */
  this.dl_end = null;

  /**
   * Employment start date.
   *
   * `null` means to not change the current value of the field.
   *
   * @post post
   * @type {?string}
   */
  this.dl_start = null;

  /**
   * Gender of staff member. One of {@link AGenderSid} constants.
   *
   * `null` means to not change the current value of the field or set gender by default for new staff.
   *
   * @post post
   * @see AGenderSid
   * @type {?number}
   */
  this.id_gender = null;

  /**
   * ID of the default system role. One of {@link RsPrivilegeRoleSid}.
   *
   * `null` means to not change the current value of the field.
   *
   * @post post
   * @see RsPrivilegeRoleSid
   * @type {?number}
   */
  this.id_role = null;

  /**
   * Whether the staff member is active in the business.
   *
   * `false` deactivates the staff member in the business, the same way as the profile page of the staff member does:
   * this is how a staff member is removed from the business. The end date of the employment becomes today, unless
   * {@link Wl_Staff_StaffElementModel.dl_end} or the saved end date names a date. Unless the staff member is active in another
   * business, the staff member is also removed from the videos of the business. The deactivation is refused while the
   * staff member has upcoming events, classes, bookings of the classes or appointments in the business.
   *
   * `true` activates an inactive staff member again. The end date of the employment is cleared, whatever
   * {@link Wl_Staff_StaffElementModel.dl_end} is. The activation is refused when the plan of the business allows no more
   * staff members.
   *
   * A change of the state is refused while the staff members of the business are imported. A refused change saves
   * nothing of the request. A new staff member is always active, so `false` is refused when a staff member is
   * created. A value equal to the current state changes nothing.
   *
   * `null` means to not change the current value of the field.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_active = null;

  /**
   * Whether the staff member conducts appointments.
   *
   * `false` also removes the appointment types of the staff member in the business: their pay rates for these
   * appointment types, and these appointment types in the working hours of the staff member. The removed
   * appointment types are returned in {@link Wl_Staff_StaffElementModel.a_service_remove}.
   *
   * If `null`, the current value of the field shouldn't be changed. A new staff member does not conduct
   * appointments then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_appointment = null;

  /**
   * Whether the class attendance report email covers the classes of all locations of the business.
   *
   * `false` limits the report to {@link Wl_Staff_StaffElementModel.a_attendance_location}.
   *
   * `null` means to not change the current value of the field. A new staff member has `true` then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_attendance_location_all = null;

  /**
   * Whether the class attendance report email is sent to the staff member in the business.
   *
   * `true` requires the time {@link Wl_Staff_StaffElementModel.tl_attendance}, sent now or stored before. `false` removes
   * the report of the business; the other fields of the report are not stored then.
   *
   * `null` means to not change the current value of the field. A new staff member gets no report then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_attendance_mail = null;

  /**
   * Whether the class attendance report email is about the classes of the next day. `false` if it is about the
   * classes of the day when it is sent.
   *
   * `null` means to not change the current value of the field. A new staff member has `false` then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_attendance_next = null;

  /**
   * Whether the class attendance report email covers only the classes that the staff member conducts.
   *
   * `null` means to not change the current value of the field. A new staff member has `false` then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_attendance_own = null;

  /**
   * Whether the staff member gets an email when a client books a session.
   *
   * The setting is the same in all businesses of the staff member. A staff member who works in another business
   * too may be changed only by this staff member or by an administrator of `WellnessLiving`.
   *
   * `null` means to not change the current value of the field. A new staff member has `false` then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_book_mail = null;

  /**
   * Whether the booking email is sent only for the sessions that the staff member conducts.
   *
   * The setting is the same in all businesses of the staff member. A staff member who works in another business
   * too may be changed only by this staff member or by an administrator of `WellnessLiving`.
   *
   * `null` means to not change the current value of the field. A new staff member has `false` then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_book_own = null;

  /**
   * Whether the staff member gets an email when a client cancels a session.
   *
   * The setting is the same in all businesses of the staff member. A staff member who works in another business
   * too may be changed only by this staff member or by an administrator of `WellnessLiving`.
   *
   * `null` means to not change the current value of the field. A new staff member has `false` then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_cancel_mail = null;

  /**
   * Whether the cancellation email is sent only for the sessions that the staff member conducts.
   *
   * The setting is the same in all businesses of the staff member. A staff member who works in another business
   * too may be changed only by this staff member or by an administrator of `WellnessLiving`.
   *
   * `null` means to not change the current value of the field. A new staff member has `false` then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_cancel_own = null;

  /**
   * Whether the staff member conducts classes.
   *
   * `false` is refused while the staff member has upcoming classes in the business.
   *
   * If `null`, the current value of the field shouldn't be changed. A new staff member does not conduct classes
   * then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_class = null;

  /**
   * Whether the staff is currently employed.
   *
   * `null` means to not change the current value of the field.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_employ = null;

  /**
   * Whether the staff member conducts events.
   *
   * `false` is refused while the staff member has upcoming events in the business.
   *
   * If `null`, the current value of the field shouldn't be changed. A new staff member does not conduct events
   * then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_event = null;

  /**
   * Determines whether the staff member be shown on the directory site of the business.
   *
   * If `null`, the current value of the field shouldn't be changed.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_microsite = null;

  /**
   * Whether the staff member has own settings of the notification emails.
   *
   * The setting is the same in all businesses of the staff member. A staff member who works in another business
   * too may be changed only by this staff member or by an administrator of `WellnessLiving`.
   *
   * `null` means to not change the current value of the field. A new staff member has `false` then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_notification_custom = null;

  /**
   * Whether password set is disabled. `true` - if the email is associated to a client profile which has a password set,
   * `false` - otherwise.
   *
   * @post post
   * @type {boolean}
   */
  this.is_password_set_disable = false;

  /**
   * Whether the staff member gets an email when a client leaves a review.
   *
   * The setting is the same in all businesses of the staff member. A staff member who works in another business
   * too may be changed only by this staff member or by an administrator of `WellnessLiving`.
   *
   * `null` means to not change the current value of the field. A new staff member has `false` then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_review_mail = null;

  /**
   * Whether the staff member gets an email about a sale.
   *
   * The setting is the same in all businesses of the staff member. A staff member who works in another business
   * too may be changed only by this staff member or by an administrator of `WellnessLiving`.
   *
   * `null` means to not change the current value of the field. A new staff member has `false` then.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_sale_mail = null;

  /**
   * Whether the staff member can to sign in.
   *
   * @post post
   * @type {boolean}
   */
  this.is_uid = true;

  /**
   * The key of the business in which the staff member is being created or edited.
   * This field is required.
   *
   * @post post
   * @type {string}
   */
  this.k_business = "";

  /**
   * Business role key.
   *
   * `null` if not set.
   *
   * @post post
   * @type {?string}
   */
  this.k_business_role = null;

  /**
   * City key.
   *
   * `null` means to not change the current value of the field.
   *
   * @post post
   * @type {?string}
   */
  this.k_city = null;

  /**
   * Home location key.
   *
   * `null` if not set.
   *
   * @post post
   * @type {?string}
   */
  this.k_location = null;

  /**
   * The key of the staff member resolved and used internally by this API.
   *
   * This property is populated from {@link Wl_Staff_StaffElementModel.uid_staff} in `post()` and
   * returned in API result for compatibility.
   *
   * Deprecated: returned only for a limited list of applications to keep backward compatibility, the others get
   * `null`. Use {@link Wl_Staff_StaffElementModel.uid_staff} instead.
   *
   * Passing `k_staff` in request payload is not supported and causes an error.
   *
   * @post get,result
   * @type {?string}
   */
  this.k_staff = null;

  /**
   * Address.
   *
   * `null` means to not change the current value of the field.
   *
   * @post post
   * @type {?string}
   */
  this.text_address = null;

  /**
   * Staff biography.
   *
   * `null` means to not change the current value of the field.
   *
   * @post post
   * @type {?string}
   */
  this.text_biography = null;

  /**
   * Custom city title.
   *
   * `null` means to not change the current value of the field or `k_city` is specified.
   *
   * @post post
   * @type {?string}
   */
  this.text_city = null;

  /**
   * The staff member's email address.
   * This field is required when creating a new staff member.
   *
   * If `null`, the current value of the field shouldn't be changed.
   *
   * @post post
   * @type {?string}
   */
  this.text_email = null;

  /**
   * The staff member's first name.
   * This field is required when creating a new staff member.
   *
   * If `null`, the current value of the field shouldn't be changed.
   *
   * @post post
   * @type {?string}
   */
  this.text_first_name = null;

  /**
   * The staff member's last name.
   *
   * If `null`, the current value of the field shouldn't be changed.
   *
   * @post post
   * @type {?string}
   */
  this.text_last_name = null;

  /**
   * The password.
   *
   * A sent password must be equal to {@link Wl_Staff_StaffElementModel.text_password_confirm} and follow the password rules
   * (the length and the required characters).
   *
   * `null` if neither this field nor {@link Wl_Staff_StaffElementModel.text_password_confirm} is sent. When a staff member
   * is created with a new email, the staff member is created without a password: a staff member who can sign in
   * ({@link Wl_Staff_StaffElementModel.is_uid}) sets the password later through the password reset. Otherwise the current
   * password isn't changed.
   *
   * @post post
   * @type {?string}
   */
  this.text_password = null;

  /**
   * Confirmation of the password.
   *
   * Must be equal to {@link Wl_Staff_StaffElementModel.text_password}.
   *
   * `null` if neither this field nor {@link Wl_Staff_StaffElementModel.text_password} is sent. When a staff member is
   * created with a new email, the staff member is created without a password: a staff member who can sign in
   * ({@link Wl_Staff_StaffElementModel.is_uid}) sets the password later through the password reset. Otherwise the current
   * password isn't changed.
   *
   * @post post
   * @type {?string}
   */
  this.text_password_confirm = null;

  /**
   * Home phone.
   *
   * `null` means to not change the current value of the field.
   *
   * @post post
   * @type {?string}
   */
  this.text_phone_home = null;

  /**
   * Cell phone.
   *
   * `null` means to not change the current value of the field of an existing staff member.
   *
   * Unlike {@link Wl_Staff_StaffElementModel}, it is required when a staff member is added (no
   * {@link Wl_Staff_StaffElement79Model.uid_staff}): the request is refused otherwise.
   *
   * @post post
   * @type {?string}
   */
  this.text_phone_mobile = null;

  /**
   * The staff member's job title.
   *
   * If `null`, the current value of the field shouldn't be changed.
   *
   * @post post
   * @type {?string}
   */
  this.text_position = null;

  /**
   * The staff member's job title.
   *
   * If `null`, the current value of the field shouldn't be changed.
   *
   * @post post
   * @type {?string}
   */
  this.text_postal = null;

  /**
   * The time of the day when the class attendance report email is sent, local in the business, in the form
   * `HH:MM:SS`, for example `18:30:00`.
   *
   * A time from `12:00:00` sends the next report on the day of the save, an earlier time on the next day.
   *
   * `null` means to not change the current value of the field.
   *
   * @post post
   * @type {?string}
   */
  this.tl_attendance = null;

  /**
   * User key of a staff member.
   *
   *
   * In the request: the staff member to update. `null` to create a new staff member.
   * In the result: the user key of the saved staff member. It is returned after every successful save, for a
   * new staff member too.
   *
   * The value of the request is normalized into {@link Wl_Staff_StaffElementModel.k_staff} in
   * `post()`.
   *
   * @post post,result
   * @type {?string}
   */
  this.uid_staff = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Staff_StaffElement79Model);

/**
 * @inheritDoc
 */
Wl_Staff_StaffElement79Model.prototype.config=function()
{
  return {"a_field":{"a_attendance_location":{"post":{"post":true}},"a_location":{"post":{"post":true}},"a_service_remove":{"post":{"result":true}},"dl_end":{"post":{"post":true}},"dl_start":{"post":{"post":true}},"id_gender":{"post":{"post":true}},"id_role":{"post":{"post":true}},"is_active":{"post":{"post":true}},"is_appointment":{"post":{"post":true}},"is_attendance_location_all":{"post":{"post":true}},"is_attendance_mail":{"post":{"post":true}},"is_attendance_next":{"post":{"post":true}},"is_attendance_own":{"post":{"post":true}},"is_book_mail":{"post":{"post":true}},"is_book_own":{"post":{"post":true}},"is_cancel_mail":{"post":{"post":true}},"is_cancel_own":{"post":{"post":true}},"is_class":{"post":{"post":true}},"is_employ":{"post":{"post":true}},"is_event":{"post":{"post":true}},"is_microsite":{"post":{"post":true}},"is_notification_custom":{"post":{"post":true}},"is_password_set_disable":{"post":{"post":true}},"is_review_mail":{"post":{"post":true}},"is_sale_mail":{"post":{"post":true}},"is_uid":{"post":{"post":true}},"k_business":{"post":{"post":true}},"k_business_role":{"post":{"post":true}},"k_city":{"post":{"post":true}},"k_location":{"post":{"post":true}},"k_staff":{"post":{"get":true,"result":true}},"text_address":{"post":{"post":true}},"text_biography":{"post":{"post":true}},"text_city":{"post":{"post":true}},"text_email":{"post":{"post":true}},"text_first_name":{"post":{"post":true}},"text_last_name":{"post":{"post":true}},"text_password":{"post":{"post":true}},"text_password_confirm":{"post":{"post":true}},"text_phone_home":{"post":{"post":true}},"text_phone_mobile":{"post":{"post":true}},"text_position":{"post":{"post":true}},"text_postal":{"post":{"post":true}},"tl_attendance":{"post":{"post":true}},"uid_staff":{"post":{"post":true,"result":true}}}};
};

/**
 * @function
 * @name Wl_Staff_StaffElement79Model.instanceGet
 * @param {string} k_business The key of the business in which the staff member is being created or edited. This field is required.
 * @param {?string} uid_staff User key of a staff member. In the request: the staff member to update. `null` to create a new staff member. In the result: the user key of the saved staff member. It is returned after every successful save, for a new staff member too. The value of the request is normalized into {@link Wl_Staff_StaffElementModel.k_staff} in `post()`.
 * @returns {Wl_Staff_StaffElement79Model}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Update or create staff.
 *
 * Creates a new staff member or updates an existing one in the business. When creating,
 * a new user account is provisioned if no matching email exists. When updating, the target
 * staff member must already belong to the business. Role, location, contact details,
 * employment dates, and custom profile fields can all be set in a single call.
 *
 * @function
 * @name Wl_Staff_StaffElement79Model.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
