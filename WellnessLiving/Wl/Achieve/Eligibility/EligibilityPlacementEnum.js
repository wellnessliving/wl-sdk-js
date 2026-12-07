/**
 * Where a health-offer eligibility answer will be used (WL-95593).
 *
 * The placement changes which suppression rules apply: the slide-out-closed period applies to the slide-out only
 * (Part E, requirement 1), promotional-push consent applies to a promotional send only (Part E, requirement 2), and
 * the home-page card is persistent with no exposure limit.
 */
function Wl_Achieve_Eligibility_EligibilityPlacementEnum()
{
  // Empty constructor.
}

/**
 * The persistent card under the client's bookings on the Achieve home page.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityPlacementEnum.HOME_CARD = 1;

/**
 * A promotional send (a push notification), with no business the client is currently viewing.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityPlacementEnum.PROMOTIONAL_SEND = 2;

/**
 * The slide-out shown over the booking confirmation after a booking.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityPlacementEnum.SLIDE_OUT = 3;
