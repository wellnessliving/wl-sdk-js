/**
 * Gets the information of a staff member in a business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Staff_StaffElementInfoModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,uid_staff";

  /**
   * The keys of the locations whose classes are in the class attendance report email.
   *
   *
   * Empty if the report is not sent, or if it is sent for all locations
   * ({@link Wl_Staff_StaffElementInfoModel.is_attendance_location_all}) or only for the own classes of the staff member
   * ({@link Wl_Staff_StaffElementInfoModel.is_attendance_own}).
   *
   * @get result
   * @type {string[]}
   */
  this.a_attendance_location = undefined;

  /**
   * The sorted keys of the locations of the business where the staff member works. Removed locations are left out.
   *
   * @get result
   * @type {string[]}
   */
  this.a_location = undefined;

  /**
   * The employment end date, local in the business, for example `2026-12-31`.
   *
   * `null` if the staff member is employed.
   *
   * @get result
   * @type {?string}
   */
  this.dl_end = null;

  /**
   * The employment start date, local in the business, for example `2026-01-01`.
   *
   * `null` if the start date is not set.
   *
   * @get result
   * @type {?string}
   */
  this.dl_start = null;

  /**
   * The gender of the staff member. One of {@link AGenderSid} constants.
   *
   * `null` if the gender is not set.
   *
   * @get result
   * @see AGenderSid
   * @type {number}
   */
  this.id_gender = undefined;

  /**
   * The system role of the staff member in the business. One of {@link RsPrivilegeRoleSid} constants.
   *
   * `null` if the staff member has no role, or has a role of the business made from no system role.
   *
   * @get result
   * @see RsPrivilegeRoleSid
   * @type {?number}
   */
  this.id_role = null;

  /**
   * Whether the staff member conducts appointments in the business.
   *
   * @get result
   * @type {boolean}
   */
  this.is_appointment = undefined;

  /**
   * Whether the class attendance report email covers the classes of all locations of the business.
   *
   * `true` if the report is not sent.
   *
   * @get result
   * @type {boolean}
   */
  this.is_attendance_location_all = true;

  /**
   * Whether the class attendance report email is sent to the staff member in the business.
   *
   * @get result
   * @type {boolean}
   */
  this.is_attendance_mail = undefined;

  /**
   * Whether the class attendance report email is about the classes of the next day. `false` if it is about the
   * classes of the day when it is sent.
   *
   * @get result
   * @type {boolean}
   */
  this.is_attendance_next = undefined;

  /**
   * Whether the class attendance report email covers only the classes that the staff member conducts.
   *
   * @get result
   * @type {boolean}
   */
  this.is_attendance_own = undefined;

  /**
   * Whether the staff member gets an email when a client books a session.
   *
   * The setting is the same in all businesses of the staff member.
   *
   * @get result
   * @type {boolean}
   */
  this.is_book_mail = undefined;

  /**
   * Whether the booking email is sent only for the sessions that the staff member conducts.
   *
   * The setting is the same in all businesses of the staff member.
   *
   * @get result
   * @type {boolean}
   */
  this.is_book_own = undefined;

  /**
   * Whether the staff member gets an email when a client cancels a session.
   *
   * The setting is the same in all businesses of the staff member.
   *
   * @get result
   * @type {boolean}
   */
  this.is_cancel_mail = undefined;

  /**
   * Whether the cancellation email is sent only for the sessions that the staff member conducts.
   *
   * The setting is the same in all businesses of the staff member.
   *
   * @get result
   * @type {boolean}
   */
  this.is_cancel_own = undefined;

  /**
   * Whether the staff member conducts classes in the business.
   *
   * @get result
   * @type {boolean}
   */
  this.is_class = undefined;

  /**
   * Whether the staff member is currently employed: the employment end date is not set.
   *
   * @get result
   * @type {boolean}
   */
  this.is_employ = undefined;

  /**
   * Whether the staff member conducts events in the business.
   *
   * @get result
   * @type {boolean}
   */
  this.is_event = undefined;

  /**
   * Whether the staff member is shown on the directory site of the business.
   *
   * @get result
   * @type {boolean}
   */
  this.is_microsite = undefined;

  /**
   * Whether the staff member has own settings of the notification emails.
   *
   * The setting is the same in all businesses of the staff member.
   *
   * @get result
   * @type {boolean}
   */
  this.is_notification_custom = undefined;

  /**
   * Whether the staff member gets an email when a client leaves a review.
   *
   * The setting is the same in all businesses of the staff member.
   *
   * @get result
   * @type {boolean}
   */
  this.is_review_mail = undefined;

  /**
   * Whether the staff member gets an email about a sale.
   *
   * The setting is the same in all businesses of the staff member.
   *
   * @get result
   * @type {boolean}
   */
  this.is_sale_mail = undefined;

  /**
   * Whether the staff member can sign in.
   *
   * @get result
   * @type {boolean}
   */
  this.is_uid = undefined;

  /**
   * The key of the business.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the role of the business that the staff member has.
   *
   *
   * `null` if the staff member has no role of the business.
   *
   * @get result
   * @type {?string}
   */
  this.k_business_role = null;

  /**
   * The key of the city.
   *
   *
   * `null` if the city is not set.
   *
   * @get result
   * @type {?string}
   */
  this.k_city = null;

  /**
   * The key of the home location.
   *
   *
   * `null` if the home location is not set.
   *
   * @get result
   * @type {?string}
   */
  this.k_location = null;

  /**
   * The address.
   *
   * @get result
   * @type {string}
   */
  this.text_address = undefined;

  /**
   * The biography.
   *
   * @get result
   * @type {string}
   */
  this.text_biography = undefined;

  /**
   * The title of a city that is not in the list of the cities.
   *
   * `null` if {@link Wl_Staff_StaffElementInfoModel.k_city} is set or the title is empty.
   *
   * @get result
   * @type {?string}
   */
  this.text_city = null;

  /**
   * The email of the staff member.
   *
   * `null` if the staff member has no email.
   *
   * @get result
   * @type {?string}
   */
  this.text_email = null;

  /**
   * The first name.
   *
   * @get result
   * @type {string}
   */
  this.text_first_name = undefined;

  /**
   * The last name.
   *
   * @get result
   * @type {string}
   */
  this.text_last_name = undefined;

  /**
   * The home phone.
   *
   * @get result
   * @type {string}
   */
  this.text_phone_home = undefined;

  /**
   * The cell phone.
   *
   * @get result
   * @type {string}
   */
  this.text_phone_mobile = undefined;

  /**
   * The job title.
   *
   * @get result
   * @type {string}
   */
  this.text_position = undefined;

  /**
   * The postal code.
   *
   * @get result
   * @type {string}
   */
  this.text_postal = undefined;

  /**
   * The time of the day when the class attendance report email is sent, local in the business, in the form
   * `HH:MM:SS`, for example `18:30:00`.
   *
   * `null` if the report is not sent.
   *
   * @get result
   * @type {?string}
   */
  this.tl_attendance = null;

  /**
   * The user key of the staff member.
   *
   * @get get
   * @type {string}
   */
  this.uid_staff = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Staff_StaffElementInfoModel);

/**
 * @inheritDoc
 */
Wl_Staff_StaffElementInfoModel.prototype.config=function()
{
  return {"a_field":{"a_attendance_location":{"get":{"result":true}},"a_location":{"get":{"result":true}},"dl_end":{"get":{"result":true}},"dl_start":{"get":{"result":true}},"id_gender":{"get":{"result":true}},"id_role":{"get":{"result":true}},"is_appointment":{"get":{"result":true}},"is_attendance_location_all":{"get":{"result":true}},"is_attendance_mail":{"get":{"result":true}},"is_attendance_next":{"get":{"result":true}},"is_attendance_own":{"get":{"result":true}},"is_book_mail":{"get":{"result":true}},"is_book_own":{"get":{"result":true}},"is_cancel_mail":{"get":{"result":true}},"is_cancel_own":{"get":{"result":true}},"is_class":{"get":{"result":true}},"is_employ":{"get":{"result":true}},"is_event":{"get":{"result":true}},"is_microsite":{"get":{"result":true}},"is_notification_custom":{"get":{"result":true}},"is_review_mail":{"get":{"result":true}},"is_sale_mail":{"get":{"result":true}},"is_uid":{"get":{"result":true}},"k_business":{"get":{"get":true}},"k_business_role":{"get":{"result":true}},"k_city":{"get":{"result":true}},"k_location":{"get":{"result":true}},"text_address":{"get":{"result":true}},"text_biography":{"get":{"result":true}},"text_city":{"get":{"result":true}},"text_email":{"get":{"result":true}},"text_first_name":{"get":{"result":true}},"text_last_name":{"get":{"result":true}},"text_phone_home":{"get":{"result":true}},"text_phone_mobile":{"get":{"result":true}},"text_position":{"get":{"result":true}},"text_postal":{"get":{"result":true}},"tl_attendance":{"get":{"result":true}},"uid_staff":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Staff_StaffElementInfoModel.instanceGet
 * @param {string} k_business The key of the business.
 * @param {string} uid_staff The user key of the staff member.
 * @returns {Wl_Staff_StaffElementInfoModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Gets the information of a staff member in a business.
 *
 * The caller must be allowed to edit the staff member in the business. The business must be active and not
 * removed, and the user must be a staff member of the business.
 *
 * @function
 * @name Wl_Staff_StaffElementInfoModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
