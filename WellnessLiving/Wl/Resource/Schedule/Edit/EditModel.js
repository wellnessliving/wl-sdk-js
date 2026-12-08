/**
 * Deletes the period of the asset.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Resource_Schedule_Edit_EditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Resource_Schedule_Edit_EditModel_a_booking
   * @property {string} dt_start_local Start of the appointment, in the time zone of its location, in MySQL format.
   * @property {boolean} is_book `true` if the client is booked, `false` if the client already attended.
   * @property {string} k_appointment Key of the appointment.
   * @property {string} text_mail Email of the client. Empty if the current user may not see the details of the clients.
   * @property {string} text_name Full name of the client.
   * @property {string} text_phone Cell phone of the client. Empty if the current user may not see the details of the clients.
   * @property {string} uid Key of the client.
   */

  /**
   * The clients booked to the appointments of the asset that the change impacts.
   *
   * For a call that cancels the bookings (DELETE, or PUT with {@link Wl_Resource_Schedule_Edit_EditModel.is_remove} set), these bookings are
   * cancelled when the change is saved. For PUT without {@link Wl_Resource_Schedule_Edit_EditModel.is_remove}, the bookings stay as they are.
   *
   * Each element is one client of one appointment:
   *
   * @delete result
   * @put result
   * @type {Wl_Resource_Schedule_Edit_EditModel_a_booking[]}
   */
  this.a_booking = undefined;

  /**
   * @typedef {{}} Wl_Resource_Schedule_Edit_EditModel_a_resource_period
   * @property {?string} dt_end_date Last date of the period, in MySQL format. `null` if the period has no end date.
   * @property {string} dt_end_time End time of the period, in MySQL format.
   * @property {string} dt_start_date First date of the period, in MySQL format.
   * @property {string} dt_start_time Start time of the period, in MySQL format.
   * @property {number} i_day Day of the week of the period. One of {@link ADateWeekSid} constants.
   * @property {boolean} is_work `true` if the asset is available in this period, `false` if it is unavailable.
   * @property {string} k_location Key of the location of the period.
   * @property {string} k_resource Key of the asset of the period.
   * @property {string} k_resource_period Key of the period.
   * @property {string} text_note Note of the period.
   */

  /**
   * The periods of the asset that the change inserted or updated, as they are after the change.
   *
   * Empty if nothing was saved, see {@link Wl_Resource_Schedule_Edit_EditModel.is_save}.
   *
   * Each element is one period:
   *
   * @delete result
   * @put result
   * @type {Wl_Resource_Schedule_Edit_EditModel_a_resource_period[]}
   */
  this.a_resource_period = undefined;

  /**
   * Keys of the periods of the asset that the change deleted.
   *
   * Empty if nothing was saved, see {@link Wl_Resource_Schedule_Edit_EditModel.is_save}.
   *
   * @delete result
   * @put result
   * @type {string[]}
   */
  this.a_resource_period_remove = undefined;

  /**
   * New last date of the period, in MySQL format.
   *
   * Ignored if {@link Wl_Resource_Schedule_Edit_EditModel.is_eternal} is `true`.
   * `null` to keep the last date as it is. An empty string is refused: send {@link Wl_Resource_Schedule_Edit_EditModel.is_eternal} as `true`
   * to remove the last date.
   *
   * @put post
   * @type {?string}
   */
  this.dt_end_date = null;

  /**
   * New end time of the period, in MySQL format.
   *
   * `null` to keep the end time as it is.
   *
   * @put post
   * @type {?string}
   */
  this.dt_end_time = null;

  /**
   * Last date of the range of dates to which the change applies, in MySQL format.
   *
   * The part of the period after this date stays as it is.
   * Must be sent together with {@link Wl_Resource_Schedule_Edit_EditModel.dt_range_start}. Empty to apply the change to the whole period.
   *
   * @delete get
   * @put get
   * @type {string}
   */
  this.dt_range_end = "";

  /**
   * First date of the range of dates to which the change applies, in MySQL format.
   *
   * The part of the period before this date stays as it is.
   * Must be sent together with {@link Wl_Resource_Schedule_Edit_EditModel.dt_range_end}. Empty to apply the change to the whole period.
   *
   * @delete get
   * @put get
   * @type {string}
   */
  this.dt_range_start = "";

  /**
   * New first date of the period, in MySQL format.
   *
   * `null` to keep the first date as it is.
   *
   * @put post
   * @type {?string}
   */
  this.dt_start_date = null;

  /**
   * New start time of the period, in MySQL format.
   *
   * `null` to keep the start time as it is.
   *
   * @put post
   * @type {?string}
   */
  this.dt_start_time = null;

  /**
   * Whether the bookings that the change cancels may be cancelled.
   *
   * `true` to save the change and cancel the bookings.
   * `false` to save nothing if the change cancels bookings, and to return them in {@link Wl_Resource_Schedule_Edit_EditModel.a_booking}.
   *
   * @delete get
   * @put get
   * @type {boolean}
   */
  this.is_confirm = false;

  /**
   * Whether the period has no end date.
   *
   * `true` to remove the end date of the period.
   * `false` to give the period an end date: {@link Wl_Resource_Schedule_Edit_EditModel.dt_end_date}, or the current end date of the period.
   * `null` to keep the end date as it is, or to set {@link Wl_Resource_Schedule_Edit_EditModel.dt_end_date} if it is sent.
   *
   * @put post
   * @type {?boolean}
   */
  this.is_eternal = null;

  /**
   * Whether the clients whose bookings the change cancels or changes are informed by email.
   *
   * `true` to send an email, `false` not to send it.
   *
   * @delete get
   * @put get
   * @type {boolean}
   */
  this.is_inform_mail = false;

  /**
   * Whether the clients whose bookings the change cancels or changes are informed by SMS.
   *
   * `true` to send an SMS, `false` not to send it.
   *
   * @delete get
   * @put get
   * @type {boolean}
   */
  this.is_inform_sms = false;

  /**
   * Whether the bookings that the change impacts are cancelled.
   *
   * `true` to cancel the bookings, see also {@link Wl_Resource_Schedule_Edit_EditModel.is_confirm}.
   * `false` to keep the bookings as they are.
   *
   * @put post
   * @type {boolean}
   */
  this.is_remove = false;

  /**
   * Whether the change was saved.
   *
   * `true` if the change was saved.
   * `false` if nothing was saved, because the change cancels the bookings listed in {@link Wl_Resource_Schedule_Edit_EditModel.a_booking}
   * and {@link Wl_Resource_Schedule_Edit_EditModel.is_confirm} is not set.
   *
   * @delete result
   * @put result
   * @type {boolean}
   */
  this.is_save = undefined;

  /**
   * Key of the business of the asset.
   *
   * @delete get
   * @put get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the asset to which the period is moved.
   *
   * The asset must be active, belong to the business {@link Wl_Resource_Schedule_Edit_EditModel.k_business} and to the location of the
   * period. `null` to keep the asset as it is.
   *
   * @put post
   * @type {?string}
   */
  this.k_resource = null;

  /**
   * Key of the period to edit or delete.
   *
   * @delete get
   * @put get
   * @type {string}
   */
  this.k_resource_period = "";

  /**
   * New note of the period.
   *
   * `null` to keep the note as it is. An empty string removes the note.
   *
   * @put post
   * @type {?string}
   */
  this.text_note = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Resource_Schedule_Edit_EditModel);

/**
 * @inheritDoc
 */
Wl_Resource_Schedule_Edit_EditModel.prototype.config=function()
{
  return {"a_field":{"a_booking":{"delete":{"result":true},"put":{"result":true}},"a_resource_period":{"delete":{"result":true},"put":{"result":true}},"a_resource_period_remove":{"delete":{"result":true},"put":{"result":true}},"dt_end_date":{"put":{"post":true}},"dt_end_time":{"put":{"post":true}},"dt_range_end":{"delete":{"get":true},"put":{"get":true}},"dt_range_start":{"delete":{"get":true},"put":{"get":true}},"dt_start_date":{"put":{"post":true}},"dt_start_time":{"put":{"post":true}},"is_confirm":{"delete":{"get":true},"put":{"get":true}},"is_eternal":{"put":{"post":true}},"is_inform_mail":{"delete":{"get":true},"put":{"get":true}},"is_inform_sms":{"delete":{"get":true},"put":{"get":true}},"is_remove":{"put":{"post":true}},"is_save":{"delete":{"result":true},"put":{"result":true}},"k_business":{"delete":{"get":true},"put":{"get":true}},"k_resource":{"put":{"post":true}},"k_resource_period":{"delete":{"get":true},"put":{"get":true}},"text_note":{"put":{"post":true}}}};
};

/**
 * Deletes the period of the asset.
 *
 * Deletes the period {@link Wl_Resource_Schedule_Edit_EditModel.k_resource_period} of an asset, or only the part of it within the range
 * {@link Wl_Resource_Schedule_Edit_EditModel.dt_range_start} - {@link Wl_Resource_Schedule_Edit_EditModel.dt_range_end}: the parts before and after the range stay.
 * The bookings of the asset within the deleted time are cancelled. If there are such bookings and
 * {@link Wl_Resource_Schedule_Edit_EditModel.is_confirm} is not set, nothing is deleted, and the bookings are returned in
 * {@link Wl_Resource_Schedule_Edit_EditModel.a_booking}, so that the user can confirm the call.
 *
 * @function
 * @name Wl_Resource_Schedule_Edit_EditModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Edits the period of the asset.
 *
 * Changes the dates, the times, the note or the asset of the period {@link Wl_Resource_Schedule_Edit_EditModel.k_resource_period}; only
 * the fields that are sent are changed. A change of the times, the note or the asset applies to the whole period,
 * or only to the range {@link Wl_Resource_Schedule_Edit_EditModel.dt_range_start} - {@link Wl_Resource_Schedule_Edit_EditModel.dt_range_end}: the parts of the period
 * before and after the range stay as they are. If {@link Wl_Resource_Schedule_Edit_EditModel.is_remove} is set, the bookings that the change
 * impacts are cancelled; if there are such bookings and {@link Wl_Resource_Schedule_Edit_EditModel.is_confirm} is not set, nothing is
 * saved, and the bookings are returned in {@link Wl_Resource_Schedule_Edit_EditModel.a_booking}, so that the user can confirm the call.
 *
 * @function
 * @name Wl_Resource_Schedule_Edit_EditModel.put
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.put()
 */
