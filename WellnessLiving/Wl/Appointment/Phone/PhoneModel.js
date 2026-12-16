/**
 * Returns the number of the visit or the default number for a future booking.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Appointment_Phone_PhoneModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_visit,uid";

  /**
   * Keys of the visits whose number the change covered, in the order of their date. The visit itself is the first.
   *
   * With {@link Wl_Appointment_Edit_EditRangeSid}, the visit alone. With {@link Wl_Appointment_Edit_EditRangeSid}, the visit and the following
   * visits of its recurring series that the change covered, also those that already had the new number.
   *
   * @put result
   * @type {number[]}
   */
  this.a_visit_change = undefined;

  /**
   * The local date of the last visit that a change of the number for this and all following sessions would change,
   * in MySQL format.
   *
   * An empty string if `is_forward_endless` is `true`, or if the current user may not change the number now.
   *
   * @get result
   * @type {string}
   */
  this.dl_forward_last = undefined;

  /**
   * How many visits a change of the number for this and all following sessions would change, the visit itself
   * included.
   *
   * The following visits are the visits of the same client in the same recurring series that have a later date than
   * the visit and have not started, are not cancelled, are Phone Calls and whose number the current user may change.
   * `1` if the visit is not in a recurring series or is a walk-in visit. `0` if the current user may not change the
   * number of the visit now, or if the visit is not a Phone Call.
   *
   * @get result
   * @type {number}
   */
  this.i_forward = undefined;

  /**
   * How many visits of `i_forward` have a number different from the number of the visit.
   *
   * A visit without a number differs from a visit with one; two visits without a number do not differ.
   *
   * @get result
   * @type {number}
   */
  this.i_forward_different = undefined;

  /**
   * How many visits the change of the number covered, the visit itself included.
   *
   * @put result
   * @type {number}
   */
  this.i_visit_change = undefined;

  /**
   * The scope of the change of the number of a recurring Phone Call.
   *
   * {@link Wl_Appointment_Edit_EditRangeSid} (the default) changes the number of the visit alone.
   * {@link Wl_Appointment_Edit_EditRangeSid} changes the number of the visit and of the following visits of its recurring
   * series, see `i_forward` of the GET request. Other values are not accepted.
   *
   * @put post
   * @see Wl_Appointment_Edit_EditRangeSid
   * @type {number}
   */
  this.id_edit_range = 0;

  /**
   * `true` if the visit is in a recurring series that has no end and still adds sessions.
   *
   * Then the change of the number for this and all following sessions also reaches the sessions that the series
   * adds later. `false` for a walk-in visit, for a series that has no end but is cancelled (it adds no sessions),
   * or if the current user may not change the number now.
   *
   * @get result
   * @type {boolean}
   */
  this.is_forward_endless = undefined;

  /**
   * Business key.
   *
   * @get get
   * @put get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Visit key.
   *
   * Empty in a GET request means the default number for a future booking.
   *
   * @get get
   * @put get
   * @type {string}
   */
  this.k_visit = "";

  /**
   * The phone number.
   *
   * In a PUT request, the number in any format. In results, the number in the standard form.
   * `null` if there is no number or the booking is not a Phone Call.
   *
   * @get result
   * @put post,result
   * @type {?string}
   */
  this.text_phone = null;

  /**
   * Key of the client of a future booking. Used only when `k_visit` is empty.
   *
   * @get get
   * @type {string}
   */
  this.uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Appointment_Phone_PhoneModel);

/**
 * @inheritDoc
 */
Wl_Appointment_Phone_PhoneModel.prototype.config=function()
{
  return {"a_field":{"a_visit_change":{"put":{"result":true}},"dl_forward_last":{"get":{"result":true}},"i_forward":{"get":{"result":true}},"i_forward_different":{"get":{"result":true}},"i_visit_change":{"put":{"result":true}},"id_edit_range":{"put":{"post":true}},"is_forward_endless":{"get":{"result":true}},"k_business":{"get":{"get":true},"put":{"get":true}},"k_visit":{"get":{"get":true},"put":{"get":true}},"text_phone":{"get":{"result":true},"put":{"post":true,"result":true}},"uid":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Appointment_Phone_PhoneModel.instanceGet
 * @param {string} k_business Business key.
 * @param {string} k_visit Visit key. Empty in a GET request means the default number for a future booking.
 * @param {string} uid Key of the client of a future booking. Used only when `k_visit` is empty.
 * @returns {Wl_Appointment_Phone_PhoneModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the number of the visit or the default number for a future booking.
 *
 * The number of a visit is returned wherever the appointment is returned, like the meeting link of a virtual
 * appointment: to the client of the visit, to the user who booked it, to a WellnessLiving admin with the privilege
 * `rs.appointment.edit` and to active staff of the business.
 * The default number for a future booking is available to a user with the {@link Wl_Privilege_PrivilegeSid}
 * privilege for the client. The number is returned in the international E.164 format.
 *
 * For a visit, also returns what a change of the number for this and all following sessions
 * ({@link Wl_Appointment_Edit_EditRangeSid} in the PUT request) would change: `i_forward`, `dl_forward_last`,
 * `is_forward_endless` and `i_forward_different`. They are built from the same selection of the visits as the PUT
 * request, so `i_forward` is the number of the visits that such a PUT request changes. They are empty (`0`, `''`,
 * `false`) if the current user may see the number, but may not change it now.
 *
 * @function
 * @name Wl_Appointment_Phone_PhoneModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Changes the number of the visit.
 *
 * The number may be changed by the client of the visit and by the user who booked it, also if they are staff of the
 * business (active or former), by a WellnessLiving admin with the privilege `rs.appointment.edit`, and by any other
 * active staff member only for their own appointment and with the privilege to schedule future appointments.
 * The number of a cancelled visit may not be changed. After the appointment has started, only a WellnessLiving
 * admin and staff who may change the number as staff may change it; the client and the user who booked may not.
 * The pencil to change the number in the client profile is shown by the same rule.
 * Returns the saved number in the international E.164 format.
 *
 * With `id_edit_range` {@link Wl_Appointment_Edit_EditRangeSid}, the number of a recurring Phone Call is changed for the
 * visit and for the following visits of its series: the visits of the same client in the same series that have a
 * later date and have not started, are not cancelled, are Phone Calls and whose number the current user may
 * change. The visits that fail the rule are skipped, not refused. All the visits get the number in one
 * transaction, or none of them does. One activity feed entry of the client tells the change of all of them; no
 * entry is written if no number changed. `i_visit_change` and `a_visit_change` tell the visits that the change
 * covered, also those that already had the number.
 *
 * @function
 * @name Wl_Appointment_Phone_PhoneModel.put
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.put()
 */
