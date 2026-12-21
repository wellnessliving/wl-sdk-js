/**
 * Retrieves items of schedule for the client.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Schedule_Page_PageListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "uid,k_business,is_past";

  /**
   * @typedef {{}} Wl_Schedule_Page_PageListModel_a_visit
   * @property {string} dtu_date Date and time of the visit in UTC.
   * @property {number} id_visit Visit status ID. One of {@link Wl_Visit_VisitSid} constants. {@link Wl_Visit_VisitSid} is returned only when {@link Wl_Schedule_Page_PageListModel.is_cancel_makeup} is `true`.
   * @property {boolean} is_phone_call `true` if the visit was booked as a Phone Call. This is the type of the service at the time of booking, so it stays `true` after the service is switched to another type. `false` otherwise (in-person, virtual, class visits).
   * @property {string} k_appointment_bundle Key of the booking of the service bundle the appointment of the visit belongs to. Empty string if the visit is not an appointment of a bundle, or the booking of the bundle was broken. Visits with the same key belong to one bundle.
   * @property {string} k_business Key of the business in which this visit was made.
   * @property {string} k_visit Key of a book/visit.
   * @property {?string} text_phone Phone number the staff calls for a Phone Call visit, in the international E.164 format, for example `+15550101001`. `null` if the visit is not a Phone Call or has no number. The number is returned wherever the visit is returned, like the meeting link of a virtual appointment.
   */

  /**
   * Elements of user's schedule. Every element has next keys:
   *
   * @get result
   * @type {Wl_Schedule_Page_PageListModel_a_visit[]}
   */
  this.a_visit = undefined;

  /**
   * If the date is set, a list of services before this date will be returned.
   * The date and time is in UTC and in MySQL format.
   * If left as `null`, then a list of services that aren't limited to the end date will be returned.
   *
   * @get get
   * @type {?string}
   */
  this.dtu_end = null;

  /**
   * If the date is set, a list of services after this date will be returned.
   * The date and time is in UTC and in MySQL format.
   * If left as `null`, then a list of services that aren't limited to the start date will be returned.
   *
   * @get get
   * @type {?string}
   */
  this.dtu_start = null;

  /**
   * `true` to add the visits in Early Cancel (Make-up) to the list: to the upcoming visits while the session has not
   * ended, to the previous visits after it has ended. Their `id_visit` is
   * {@link Wl_Visit_VisitSid}.
   *
   * `false` to leave these visits out. Then `id_visit` is never {@link Wl_Visit_VisitSid}.
   *
   * @get get
   * @type {boolean}
   */
  this.is_cancel_makeup = false;

  /**
   * If `true`, then all the client previous visits will be retrieved.
   * If `false` or left as `null`, then all the client upcoming visits will be retrieved.
   *
   * @get get
   * @type {boolean}
   */
  this.is_past = false;

  /**
   * The business key.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The user key.
   *
   * @get get
   * @type {?string}
   */
  this.uid = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Schedule_Page_PageListModel);

/**
 * @inheritDoc
 */
Wl_Schedule_Page_PageListModel.prototype.config=function()
{
  return {"a_field":{"a_visit":{"get":{"result":true}},"dtu_end":{"get":{"get":true}},"dtu_start":{"get":{"get":true}},"is_cancel_makeup":{"get":{"get":true}},"is_past":{"get":{"get":true}},"k_business":{"get":{"get":true}},"uid":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Schedule_Page_PageListModel.instanceGet
 * @param {?string} uid The user key.
 * @param {string} k_business The business key.
 * @param {boolean} is_past If `true`, then all the client previous visits will be retrieved. If `false` or left as `null`, then all the client upcoming visits will be retrieved.
 * @returns {Wl_Schedule_Page_PageListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Retrieves items of schedule for the client.
 *
 * Returns the client's upcoming or past visits for a given business, ordered by date. Supports
 * optional date range boundaries to retrieve visits within a specific window. Used to populate
 * the schedule history and upcoming bookings pages in the client portal.
 *
 * @function
 * @name Wl_Schedule_Page_PageListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
