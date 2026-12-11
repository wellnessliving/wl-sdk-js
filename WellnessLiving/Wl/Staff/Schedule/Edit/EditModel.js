/**
 * Deletes the working hours for a range of dates.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Staff_Schedule_Edit_EditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * The new list of the services that the staff member provides in the working hours.
   *
   * A non-empty list replaces the services of every selected period. `null` or an empty list to keep the services,
   * except when {@link Wl_Staff_Schedule_Edit_EditModel.is_service_all} is set.
   *
   * @put post
   * @type {?string[]}
   */
  this.a_service = null;

  /**
   * The working hours to change or delete. All of them must be of one staff member and of one location.
   *
   * @delete post
   * @put post
   * @type {string[]}
   */
  this.a_staff_period = undefined;

  /**
   * The working hours that hold the range after the change: the part before the range and the part after it,
   * when such parts are created, and, for a change, the changed working hours themselves. Deleted working hours are
   * not returned.
   *
   * @delete result
   * @put result
   * @type {string[]}
   */
  this.a_staff_period_save = undefined;

  /**
   * The last day of the range, in the local time of the location of the working hours, in the `YYYY-MM-DD` format.
   *
   * `null` or an empty string to apply the change up to the end of each of the working hours.
   *
   * @delete post
   * @put post
   * @type {?string}
   */
  this.dl_end = null;

  /**
   * The first day of the range, in the local time of the location of the working hours, in the `YYYY-MM-DD` format.
   *
   * `null` or an empty string for today.
   *
   * @delete post
   * @put post
   * @type {?string}
   */
  this.dl_start = null;

  /**
   * The new end time of the working hours, in the `HH:MM:SS` format.
   *
   * `null` to keep the end time.
   *
   * @put post
   * @type {?string}
   */
  this.dt_end_time = null;

  /**
   * The new start time of the working hours, in the `HH:MM:SS` format.
   *
   * `null` to keep the start time.
   *
   * @put post
   * @type {?string}
   */
  this.dt_start_time = null;

  /**
   * The text of the email to the clients, in HTML. At most 1048576 bytes.
   *
   * `null` to take the text of the email template of the business.
   *
   * @delete post
   * @put post
   * @type {?string}
   */
  this.html_mail = null;

  /**
   * Whether the appointments that the new working hours leave out are cancelled.
   *
   * `false` to keep them.
   *
   * @put post
   * @type {boolean}
   */
  this.is_appointment_cancel = false;

  /**
   * Whether the clients of the impacted appointments are told by email.
   *
   * @delete post
   * @put post
   * @type {boolean}
   */
  this.is_inform_mail = false;

  /**
   * Whether the clients of the impacted appointments are told by SMS.
   *
   * @delete post
   * @put post
   * @type {boolean}
   */
  this.is_inform_sms = false;

  /**
   * Whether the staff member provides all the services in the working hours.
   *
   * `true` for all the services; then {@link Wl_Staff_Schedule_Edit_EditModel.a_service} must be empty. `false` together with a list of
   * {@link Wl_Staff_Schedule_Edit_EditModel.a_service} for the services of that list. `null` to keep the services.
   *
   * @put post
   * @type {?boolean}
   */
  this.is_service_all = null;

  /**
   * The business of the working hours.
   *
   * @delete post
   * @put post
   * @type {string}
   */
  this.k_business = "";

  /**
   * The new location of the working hours.
   *
   * `null` to keep the location.
   *
   * @put post
   * @type {?string}
   */
  this.k_location = null;

  /**
   * The subject of the email to the clients. At most 65535 bytes.
   *
   * `null` to take the subject of the email template of the business.
   *
   * @delete post
   * @put post
   * @type {?string}
   */
  this.text_mail_subject = null;

  /**
   * The new note of the working hours. At most 1024 characters.
   *
   * `null` to keep the note, an empty string to remove it.
   *
   * @put post
   * @type {?string}
   */
  this.text_note = null;

  /**
   * The text of the SMS to the clients. At most 65000 bytes.
   *
   * `null` to take the text of the SMS template of the business.
   *
   * @delete post
   * @put post
   * @type {?string}
   */
  this.text_sms = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Staff_Schedule_Edit_EditModel);

/**
 * @inheritDoc
 */
Wl_Staff_Schedule_Edit_EditModel.prototype.config=function()
{
  return {"a_field":{"a_service":{"put":{"post":true}},"a_staff_period":{"delete":{"post":true},"put":{"post":true}},"a_staff_period_save":{"delete":{"result":true},"put":{"result":true}},"dl_end":{"delete":{"post":true},"put":{"post":true}},"dl_start":{"delete":{"post":true},"put":{"post":true}},"dt_end_time":{"put":{"post":true}},"dt_start_time":{"put":{"post":true}},"html_mail":{"delete":{"post":true},"put":{"post":true}},"is_appointment_cancel":{"put":{"post":true}},"is_inform_mail":{"delete":{"post":true},"put":{"post":true}},"is_inform_sms":{"delete":{"post":true},"put":{"post":true}},"is_service_all":{"put":{"post":true}},"k_business":{"delete":{"post":true},"put":{"post":true}},"k_location":{"put":{"post":true}},"text_mail_subject":{"delete":{"post":true},"put":{"post":true}},"text_note":{"put":{"post":true}},"text_sms":{"delete":{"post":true},"put":{"post":true}}}};
};

/**
 * Deletes the working hours for a range of dates.
 *
 * Deletes the part of the selected working hours that falls into the range; the part before the range and the
 * part after it stay. The appointments of the staff member in the deleted part are cancelled, and the clients are
 * told about it when `is_inform_mail` or `is_inform_sms` is set.
 *
 * @function
 * @name Wl_Staff_Schedule_Edit_EditModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Changes the working hours for a range of dates.
 *
 * Applies the changes to the part of the selected working hours that falls into the range; the part before the
 * range and the part after it keep the old values. Only the fields that are sent are changed. The appointments
 * that the new working hours leave out are cancelled when `is_appointment_cancel` is set, and kept otherwise; the
 * clients are told about it when `is_inform_mail` or `is_inform_sms` is set.
 *
 * @function
 * @name Wl_Staff_Schedule_Edit_EditModel.put
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.put()
 */
