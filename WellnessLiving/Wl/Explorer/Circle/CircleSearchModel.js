/**
 * Gives a `FitCircle` search of the signed-in member and its pod.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Explorer_Circle_CircleSearchModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Explorer_Circle_CircleSearchModel_a_pod_a_member
   * @property {boolean} is_warm_anchor Whether the member is the warm-anchor of the pod: an existing member of the studio.
   * @property {string} text_initials The initials of the member: the first letters of the first and of the last name. Empty if no name is known.
   * @property {string} text_name_first The first name of the member. Empty if it is not known.
   */

  /**
   * @typedef {{}} Wl_Explorer_Circle_CircleSearchModel_a_pod_a_seat
   * @property {string} dtu_hold When the hold of an offered seat ends, in UTC, in MySQL format.
   * @property {number} id_seat_status The status of the seat. One of {@link Wl_Explorer_Circle_CircleSeatStatusEnum}: offered or booked.
   * @property {boolean} is_warm_anchor Whether the member is the warm-anchor of the pod, who books with the own membership.
   * @property {string} k_circle_seat Key of the seat.
   */

  /**
   * @typedef {{}} Wl_Explorer_Circle_CircleSearchModel_a_pod_a_session
   * @property {string} dtu_session The start, in UTC, in MySQL format.
   * @property {number} f_distance_km The distance from the point of the search of the member to the location, in kilometers, to 0.1.
   * @property {number} i_duration The duration of the class, in minutes.
   * @property {string} k_business Key of the business of the class.
   * @property {string} k_class Key of the class.
   * @property {string} k_class_period Key of the schedule.
   * @property {string} k_location Key of the location.
   * @property {string} text_area The area of the location: the name of its city. Empty if the location has no city.
   * @property {string} text_class The name of the class.
   * @property {string} text_location The name of the studio: the name of the location.
   */

  /**
   * @typedef {{}} Wl_Explorer_Circle_CircleSearchModel_a_pod
   * @property {Wl_Explorer_Circle_CircleSearchModel_a_pod_a_member} a_member The other members of the pod who hold a seat, offered or booked, the earlier offer first. Each:
   * @property {Wl_Explorer_Circle_CircleSearchModel_a_pod_a_seat} a_seat The seat of the member:
   * @property {Wl_Explorer_Circle_CircleSearchModel_a_pod_a_session} a_session The class session of the pod:
   * @property {string} dtu_cancel The end of the cancellation window, in UTC, in MySQL format: a cancel after it is late. For a booked seat it is that of the booking; for an offered one, the one the booking would get now.
   * @property {number} id_pod_status The status of the pod. One of {@link Wl_Explorer_Circle_CirclePodStatusEnum}: matched or booked.
   * @property {?boolean} is_held_late Whether the system cancel of the booking held by "Match me again" would be late now. `null` if no booking is held.
   * @property {string} k_circle_pod Key of the pod.
   * @property {string} text_reason The reason line: why these members are together.
   */

  /**
   * The pod of the signed-in member: the pod that is matched or booked, in which the member holds a seat, offered or
   * booked. Of the other members of the pod only the first name, the initials and the warm-anchor flag are given.
   *
   * `null` if there is no such pod: without {@link Wl_Explorer_Circle_CircleSearchModel.k_circle_search} the member holds no such seat;
   * with it, the search of the key holds no such seat.
   *
   *
   *
   * The structure:
   *
   * @get result
   * @type {?Wl_Explorer_Circle_CircleSearchModel_a_pod}
   */
  this.a_pod = null;

  /**
   * @typedef {{}} Wl_Explorer_Circle_CircleSearchModel_a_search
   * @property {string} dtu_expire When an open search expires, in UTC, in MySQL format.
   * @property {number} id_search_status The status of the search. One of {@link Wl_Explorer_Circle_CircleSearchStatusEnum}.
   * @property {boolean} is_no_match Whether the search ended with no pod: the state "No match yet", with "Search again" ({@link Wl_Explorer_Circle_CircleSearchStatusEnum}).
   * @property {string} k_circle_search Key of the search.
   */

  /**
   * The search of the signed-in member: its status and whether it ended with no pod ("No match yet").
   *
   * Without {@link Wl_Explorer_Circle_CircleSearchModel.k_circle_search} it is the latest search of the member, `null` if the member
   * never started one; with it, the search of the key.
   *
   *
   *
   * The structure:
   *
   * @get result
   * @type {?Wl_Explorer_Circle_CircleSearchModel_a_search}
   */
  this.a_search = null;

  /**
   * Key of a search of the signed-in member.
   *
   * In GET, the search to read: `null` or empty for the latest search of the member. In POST, the key of the search
   * that is started.
   *
   * @get get
   * @post result
   * @type {?string}
   */
  this.k_circle_search = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Explorer_Circle_CircleSearchModel);

/**
 * @inheritDoc
 */
Wl_Explorer_Circle_CircleSearchModel.prototype.config=function()
{
  return {"a_field":{"a_pod":{"get":{"result":true}},"a_search":{"get":{"result":true}},"k_circle_search":{"get":{"get":true},"post":{"result":true}}}};
};

/**
 * Gives a `FitCircle` search of the signed-in member and its pod.
 *
 * Without {@link Wl_Explorer_Circle_CircleSearchModel.k_circle_search} it gives the latest search of the member and the pod in which
 * the member holds a seat; so the application also finds a search that the system started by itself, whose key it
 * never got. With the key, it gives that search and the pod of the seat that this search got.
 *
 * @function
 * @name Wl_Explorer_Circle_CircleSearchModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Starts a `FitCircle` search of the signed-in member.
 *
 * The search is made from the saved profile of `FitCircle` of the member, its matching is queued, and its key is
 * returned in {@link Wl_Explorer_Circle_CircleSearchModel.k_circle_search}. A POST from a booked pod is "Match me again": it holds the
 * booked class until the member books the class of the new pod, and that booking cancels the held one with the
 * normal cancellation window. `a_pod.is_held_late` of GET tells whether that cancel would be late now.
 *
 * @function
 * @name Wl_Explorer_Circle_CircleSearchModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
