/**
 * A status of a pod of `FitCircle`: a small group of members for one class session
 * .
 *
 * Last used ID: 4.
 */
function Wl_Explorer_Circle_CirclePodStatusEnum()
{
  // Empty constructor.
}

/**
 * The group runs: the least number of members for a pod  or more booked the
 * class. Set at the booking that reaches that number before the close of the online booking, or by the close
 * itself, and kept after the close whoever leaves, so a pod that runs may have fewer booked seats then. The free
 * seats are still offered up to the greatest number of members for a pod .
 *
 * Moves:
 * - into {@link \Wl\Explorer\Circle\CirclePodStatusEnum::MATCHED}, when a cancel before the close of the online booking leaves fewer
 *   booked seats than the least number of members for a pod ;
 * - into {@link \Wl\Explorer\Circle\CirclePodStatusEnum::COMPLETED}, when the class has taken place
 *   .
 *
 * @type {number}
 */
Wl_Explorer_Circle_CirclePodStatusEnum.BOOKED = 2;

/**
 * Fewer than the least number of members for a pod  booked when the online
 * booking of the class closed.
 *
 * Moves: none, the status is final.
 *
 * @type {number}
 */
Wl_Explorer_Circle_CirclePodStatusEnum.CANCELLED = 4;

/**
 * The class took place.
 *
 * Moves: none, the status is final.
 *
 * @type {number}
 */
Wl_Explorer_Circle_CirclePodStatusEnum.COMPLETED = 3;

/**
 * The pod is made and its seats are offered.
 *
 * Moves:
 * - into {@link \Wl\Explorer\Circle\CirclePodStatusEnum::BOOKED}, at the booking that reaches the least number of members for a pod
 *    before the close of the online booking
 *   , or at the close with that many booked seats
 *   ;
 * - into {@link \Wl\Explorer\Circle\CirclePodStatusEnum::CANCELLED}, at the close with fewer booked seats
 *   .
 *
 * @type {number}
 */
Wl_Explorer_Circle_CirclePodStatusEnum.MATCHED = 1;
