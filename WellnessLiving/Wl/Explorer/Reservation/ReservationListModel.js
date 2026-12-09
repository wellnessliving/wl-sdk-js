/**
 * Retrieves the reservations that the client made through Explorer.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Explorer_Reservation_ReservationListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Explorer_Reservation_ReservationListModel_a_reservation
   * @property {string} dtu_date Date and time of the session in UTC.
   * @property {?number} i_rate Overall rating from 1 to 5 that the client gave to this visit in a review. `null` for an upcoming reservation and for a visit without a rating.
   * @property {?number} i_spot_filled Number of clients in the active list of the class. `null` for an appointment.
   * @property {number} id_source Source of the reservation, a value of {@link Wl_Explorer_Reservation_ReservationSourceEnum}.
   * @property {number} id_visit Status of the visit, a value of {@link Wl_Visit_VisitSid}.
   * @property {boolean} is_past `true` if the session has ended, `false` if it is upcoming.
   * @property {string} k_business Business where the reservation is made.
   * @property {string} k_visit Visit key.
   * @property {?string} text_business Name of the business. `null` if the business has no title.
   * @property {?string} text_title Title of the class or of the service. `null` if it is not known.
   */

  /**
   * Reservations of the client, sorted by the date of the session and then by the key of the visit. Every element has
   * the next keys:
   *
   * @get result
   * @type {Wl_Explorer_Reservation_ReservationListModel_a_reservation[]}
   */
  this.a_reservation = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Explorer_Reservation_ReservationListModel);

/**
 * @inheritDoc
 */
Wl_Explorer_Reservation_ReservationListModel.prototype.config=function()
{
  return {"a_field":{"a_reservation":{"get":{"result":true}}}};
};

/**
 * Retrieves the reservations that the client made through Explorer.
 *
 * Returns the upcoming and the past reservations of the signed-in client in all the businesses, ordered by the date of
 * the session, with the source of each one. Used to populate the list of the reservations in the application of
 * Explorer.
 *
 * @function
 * @name Wl_Explorer_Reservation_ReservationListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
