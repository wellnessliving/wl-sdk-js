/**
 * Wait List promotion setting.
 */
function Wl_Business_Policy_BusinessPolicyWaitListPromotionEnum()
{
  // Empty constructor.
}

/**
 * Clients are promoted automatically in the order they joined the wait list.
 *
 * @type {number}
 */
Wl_Business_Policy_BusinessPolicyWaitListPromotionEnum.AUTOMATIC_PROMOTION = 1;

/**
 * All clients are notified at once. The first to confirm is promoted.
 * A pending offer does not reserve the spot: any client can book an open spot directly.
 *
 * @type {number}
 */
Wl_Business_Policy_BusinessPolicyWaitListPromotionEnum.FASTEST_RESPONSE = 2;

/**
 * Clients are notified in the order they joined the wait list and must confirm.
 *
 * @type {number}
 */
Wl_Business_Policy_BusinessPolicyWaitListPromotionEnum.PRIORITY_CONFIRMATION = 3;
