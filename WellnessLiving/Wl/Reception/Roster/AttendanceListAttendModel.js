/**
 * Books a class for the client and marks the visit as attended via the Attendance Kiosk.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Reception_Roster_AttendanceListAttendModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * The UTC datetime for the class in MySQL format.
   *
   * @post get
   * @type {string}
   */
  this.dtu_date = "";

  /**
   * The business key.
   *
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The class period key.
   *
   * @post get
   * @type {string}
   */
  this.k_class_period = "";

  /**
   * The visit key.
   *
   * @post result
   * @type {string}
   */
  this.k_visit = undefined;

  /**
   * The secret for authenticating the attendance kiosk.
   *
   * @post get
   * @type {string}
   */
  this.s_secret = "";

  /**
   * The status message displayed on a successful check-in.
   *
   * @post result
   * @type {string}
   */
  this.text_message = undefined;

  /**
   * The client's user key.
   *
   * @post get
   * @type {string}
   */
  this.uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Reception_Roster_AttendanceListAttendModel);

/**
 * @inheritDoc
 */
Wl_Reception_Roster_AttendanceListAttendModel.prototype.config=function()
{
  return {"a_field":{"dtu_date":{"post":{"get":true}},"k_business":{"post":{"get":true}},"k_class_period":{"post":{"get":true}},"k_visit":{"post":{"result":true}},"s_secret":{"post":{"get":true}},"text_message":{"post":{"result":true}},"uid":{"post":{"get":true}}}};
};

/**
 * Books a class for the client and marks the visit as attended via the Attendance Kiosk.
 *
 * Validates the Attendance Kiosk secret, books the specified class period for the client, and immediately marks
 * the resulting visit as attended. The class period must be one that the staff member who set up the Attendance
 * Kiosk may view.
 *
 * @function
 * @name Wl_Reception_Roster_AttendanceListAttendModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
