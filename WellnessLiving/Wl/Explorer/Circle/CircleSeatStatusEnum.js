/**
 * A status of a seat of a pod of `FitCircle`.
 *
 * A released seat becomes a new row for the next member; the old row stays as the history, which the count of the
 * repeat members reads.
 *
 * Last used ID: 6.
 */
function Wl_Explorer_Circle_CircleSeatStatusEnum()
{
  // Empty constructor.
}

/**
 * The member booked the class of the pod.
 *
 * Moves:
 * - into {@link \Wl\Explorer\Circle\CircleSeatStatusEnum::LEFT}, when the booking is cancelled
 *   .
 *
 * @type {number}
 */
Wl_Explorer_Circle_CircleSeatStatusEnum.BOOKED = 2;

/**
 * The member declined the seat, or used the re-roll.
 *
 * Moves: none, the status is final.
 *
 * @type {number}
 */
Wl_Explorer_Circle_CircleSeatStatusEnum.DECLINED = 3;

/**
 * The hold of the seat ran out before the member booked.
 *
 * Moves: none, the status is final.
 *
 * @type {number}
 */
Wl_Explorer_Circle_CircleSeatStatusEnum.EXPIRED = 4;

/**
 * The booking failed: the class was full, or the member reached the cap of the classes of `FitCircle` at the
 * location .
 *
 * Moves: none, the status is final.
 *
 * @type {number}
 */
Wl_Explorer_Circle_CircleSeatStatusEnum.FAILED = 5;

/**
 * The member cancelled the booking and left the pod.
 *
 * Moves: none, the status is final.
 *
 * @type {number}
 */
Wl_Explorer_Circle_CircleSeatStatusEnum.LEFT = 6;

/**
 * The seat is offered to the member, who may book it while the hold lasts.
 *
 * Moves:
 * - into {@link \Wl\Explorer\Circle\CircleSeatStatusEnum::BOOKED}, when the member books the class
 *   ;
 * - into {@link \Wl\Explorer\Circle\CircleSeatStatusEnum::DECLINED}, when the member declines the seat or uses the re-roll
 *   ;
 * - into {@link \Wl\Explorer\Circle\CircleSeatStatusEnum::EXPIRED}, when the hold runs out , the
 *   pod closes , or the user is merged into another one
 *   ;
 * - into {@link \Wl\Explorer\Circle\CircleSeatStatusEnum::FAILED}, when the booking fails .
 *
 * @type {number}
 */
Wl_Explorer_Circle_CircleSeatStatusEnum.OFFERED = 1;
