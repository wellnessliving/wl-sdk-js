/**
 * Cancel policy for cancel memberships.
 *
 * Last used ID: 3
 */
function Wl_Promotion_CancelPolicySid()
{
  // Empty constructor.
}

/**
 * Clients can use remaining visits after membership cancellation.
 *
 * @type {number}
 */
Wl_Promotion_CancelPolicySid.USE_CLIENT = 1;

/**
 * Clients cannot use remaining visits after membership cancellation.
 *
 * @type {number}
 */
Wl_Promotion_CancelPolicySid.USE_NONE = 2;

/**
 * Staff member can choose whether a client can use remaining visits after membership cancellation.
 *
 * @type {number}
 */
Wl_Promotion_CancelPolicySid.USE_STAFF = 3;
