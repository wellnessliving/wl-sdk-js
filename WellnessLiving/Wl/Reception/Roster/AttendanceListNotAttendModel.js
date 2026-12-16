/**
 * Marks the visit as not attended via the Attendance Kiosk.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Reception_Roster_AttendanceListNotAttendModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * Whether to return the checked-in visit to the booked status and never cancel the booking.
   *
   * `true` to return the visit to the booked status, whether or not the session has started. The booking is not
   * cancelled, even if it has been made a moment ago. Only a checked-in visit can be processed this way.
   *
   * `false` (the default): a booking that has been made less than 5 minutes ago is cancelled, otherwise the visit
   * returns to the booked status.
   *
   * @post post
   * @type {boolean}
   */
  this.is_cancel_skip = false;

  /**
   * The business key.
   *
   * @post post
   * @type {string}
   */
  this.k_business = "";

  /**
   * The visit key.
   *
   * @post post
   * @type {string}
   */
  this.k_visit = "";

  /**
   * The secret for authenticating the attendance kiosk.
   *
   * @post post
   * @type {string}
   */
  this.s_secret = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Reception_Roster_AttendanceListNotAttendModel);

/**
 * @inheritDoc
 */
Wl_Reception_Roster_AttendanceListNotAttendModel.prototype.config=function()
{
  return {"a_field":{"is_cancel_skip":{"post":{"post":true}},"k_business":{"post":{"post":true}},"k_visit":{"post":{"post":true}},"s_secret":{"post":{"post":true}}}};
};

/**
 * Marks the visit as not attended via the Attendance Kiosk.
 *
 * Validates the Attendance Kiosk secret and updates the specified visit record to reflect that the client did
 * not attend the session. The session must be one that the staff member who set up the Attendance Kiosk may view.
 *
 * If `is_cancel_skip` is `true`, the checked-in visit returns to the booked status and the booking is never
 * cancelled, whether or not the session has started .
 *
 * If `is_cancel_skip` is `false`, a booking that has been made less than 5 minutes ago is cancelled, and otherwise
 * the visit returns to the booked status .
 *
 * @function
 * @name Wl_Reception_Roster_AttendanceListNotAttendModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
