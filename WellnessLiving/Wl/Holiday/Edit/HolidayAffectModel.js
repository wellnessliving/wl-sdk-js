/**
 * Returns the clients whose visits a closed day would cancel.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Holiday_Edit_HolidayAffectModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * The classes that the closed day cancels, a list of keys. Taken into account only when
   * {@link Wl_Holiday_Edit_HolidayAffectModel.is_all_class} is `false`.
   *
   * `null` means an empty list.
   *
   * @get get
   * @type {?string[]}
   */
  this.a_class = null;

  /**
   * @typedef {{}} Wl_Holiday_Edit_HolidayAffectModel_a_client_a_visit
   * @property {string} dtl_end The end of the visit, the date and the time in the time zone of its location. For example `2026-12-24 10:00:00`.
   * @property {string} dtl_start The start of the visit, the date and the time in the time zone of its location. For example `2026-12-24 09:00:00`.
   * @property {string} k_visit The key of the visit.
   * @property {string} text_title The title of the class, the event or the service of the visit.
   */

  /**
   * @typedef {{}} Wl_Holiday_Edit_HolidayAffectModel_a_client
   * @property {Wl_Holiday_Edit_HolidayAffectModel_a_client_a_visit} a_visit The visits of the client that the closed day would cancel, by their start. Each element is an array:
   * @property {number} i_affect The number of the visits of the client that the closed day would cancel.
   * @property {?string} text_mail The email address that the client is reached by. `null` if the client has no email address.
   * @property {string} text_name The name of the client.
   * @property {string} text_phone The phone number that the client is reached by. An empty string if the client has no phone number.
   * @property {string} uid The key of the client.
   */

  /**
   * The clients whose visits the closed day would cancel, a list. Each element is an array:
   *
   * @get result
   * @type {Wl_Holiday_Edit_HolidayAffectModel_a_client[]}
   */
  this.a_client = undefined;

  /**
   * The events that the closed day cancels, a list of keys. Taken into account only when
   * {@link Wl_Holiday_Edit_HolidayAffectModel.is_all_event} is `false`.
   *
   * `null` means an empty list.
   *
   * @get get
   * @type {?string[]}
   */
  this.a_event = null;

  /**
   * The locations that the closed day closes, a list of keys. Each location is closed on the dates of the closed day
   * in its own time zone.
   *
   * `null` or an empty list closes the whole business, unless {@link Wl_Holiday_Edit_HolidayAffectModel.k_location} is sent. Must not
   * be sent together with {@link Wl_Holiday_Edit_HolidayAffectModel.k_location}.
   *
   * @get get
   * @type {?string[]}
   */
  this.a_location = null;

  /**
   * The services that the closed day cancels, a list of keys. Taken into account only when
   * {@link Wl_Holiday_Edit_HolidayAffectModel.is_all_service} is `false`.
   *
   * `null` means an empty list.
   *
   * @get get
   * @type {?string[]}
   */
  this.a_service = null;

  /**
   * The last date of the closed day, in the time zone of each of its locations or, for the whole business, of the
   * business. For example `2026-12-31`. Required.
   *
   * @get get
   * @type {?string}
   */
  this.dl_end = null;

  /**
   * The first date of the closed day, in the time zone of each of its locations or, for the whole business, of the
   * business. For example `2026-12-24`. Required.
   *
   * @get get
   * @type {?string}
   */
  this.dl_start = null;

  /**
   * Whether the closed day cancels all the classes.
   *
   * `true` cancels all the classes, `false` only the ones of {@link Wl_Holiday_Edit_HolidayAffectModel.a_class}. `null` means
   * `false` when {@link Wl_Holiday_Edit_HolidayAffectModel.a_class} is sent, and `true` otherwise.
   *
   * @get get
   * @type {?boolean}
   */
  this.is_all_class = null;

  /**
   * Whether the closed day cancels all the events.
   *
   * `true` cancels all the events, `false` only the ones of {@link Wl_Holiday_Edit_HolidayAffectModel.a_event}. `null` means
   * `false` when {@link Wl_Holiday_Edit_HolidayAffectModel.a_event} is sent, and `true` otherwise.
   *
   * @get get
   * @type {?boolean}
   */
  this.is_all_event = null;

  /**
   * Whether the closed day cancels all the services.
   *
   * `true` cancels all the services, `false` only the ones of {@link Wl_Holiday_Edit_HolidayAffectModel.a_service}. `null` means
   * `false` when {@link Wl_Holiday_Edit_HolidayAffectModel.a_service} is sent, and `true` otherwise.
   *
   * @get get
   * @type {?boolean}
   */
  this.is_all_service = null;

  /**
   * The key of the business of the closed day.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the one location that the closed day closes: the same as {@link Wl_Holiday_Edit_HolidayAffectModel.a_location} of that
   * one location. `null` or an empty string for a closed day of the whole business, unless
   * {@link Wl_Holiday_Edit_HolidayAffectModel.a_location} is sent. Must not be sent together with
   * {@link Wl_Holiday_Edit_HolidayAffectModel.a_location}.
   *
   * @deprecated Use {@link Wl_Holiday_Edit_HolidayAffectModel.a_location} instead.
   * @get get
   * @type {?string}
   */
  this.k_location = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Holiday_Edit_HolidayAffectModel);

/**
 * @inheritDoc
 */
Wl_Holiday_Edit_HolidayAffectModel.prototype.config=function()
{
  return {"a_field":{"a_class":{"get":{"get":true}},"a_client":{"get":{"result":true}},"a_event":{"get":{"get":true}},"a_location":{"get":{"get":true}},"a_service":{"get":{"get":true}},"dl_end":{"get":{"get":true}},"dl_start":{"get":{"get":true}},"is_all_class":{"get":{"get":true}},"is_all_event":{"get":{"get":true}},"is_all_service":{"get":{"get":true}},"k_business":{"get":{"get":true}},"k_location":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Holiday_Edit_HolidayAffectModel.instanceGet
 * @param {string} k_business The key of the business of the closed day.
 * @returns {Wl_Holiday_Edit_HolidayAffectModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the clients whose visits a closed day would cancel.
 *
 * Lists the clients who have booked or wait-listed visits on the dates of the closed day, to the classes, the
 * events and the services that it cancels, in its locations or, for the whole business, in all the locations of
 * the business. Nothing is saved.
 *
 * @function
 * @name Wl_Holiday_Edit_HolidayAffectModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
