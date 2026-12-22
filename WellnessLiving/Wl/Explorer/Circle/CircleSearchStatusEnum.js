/**
 * A status of a search of `FitCircle`: a record "this member wants a pod".
 *
 * Last used ID: 4.
 */
function Wl_Explorer_Circle_CircleSearchStatusEnum()
{
  // Empty constructor.
}

/**
 * The search ran out: its time passed , or no fitting class is
 * left. The member gets "No match yet".
 *
 * Moves: none, the status is final.
 *
 * @type {number}
 */
Wl_Explorer_Circle_CircleSearchStatusEnum.EXPIRED = 3;

/**
 * The member was put into a pod.
 *
 * Moves: none, the status is final: a member who leaves the pod gets a new search
 * .
 *
 * @type {number}
 */
Wl_Explorer_Circle_CircleSearchStatusEnum.MATCHED = 2;

/**
 * The search waits for a pod.
 *
 * Moves:
 * - into {@link \Wl\Explorer\Circle\CircleSearchStatusEnum::EXPIRED}, when it runs out ;
 * - into {@link \Wl\Explorer\Circle\CircleSearchStatusEnum::MATCHED}, when the matching or the backfill puts the member into a pod
 *   ;
 * - into {@link \Wl\Explorer\Circle\CircleSearchStatusEnum::STOPPED}, when the member stops it
 *   , or the user is merged into another one
 *   .
 *
 * @type {number}
 */
Wl_Explorer_Circle_CircleSearchStatusEnum.OPEN = 1;

/**
 * The member stopped the search.
 *
 * Moves: none, the status is final.
 *
 * @type {number}
 */
Wl_Explorer_Circle_CircleSearchStatusEnum.STOPPED = 4;
