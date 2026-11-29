/**
 * List of possible systems for promote.
 */
function Wl_Business_Promote_PromoteEnum()
{
  // Empty constructor.
}

/**
 * Promote to the program `FitCircle` of Explorer.
 *
 * This promotion allows a location to offer its classes to small groups of clients who book together on Explorer.
 * It can be on only while {@link \Wl\Business\Promote\PromoteEnum::EXPLORER} is on for the location.
 *
 * @type {number}
 */
Wl_Business_Promote_PromoteEnum.FIT_CIRCLE = 8;

/**
 * Promote to the program `FitPassport Discovery Pass` of Explorer.
 *
 * This promotion allows a location to offer a free class to new clients who come through Explorer.
 * It can be on only while {@link \Wl\Business\Promote\PromoteEnum::EXPLORER} is on for the location.
 *
 * @type {number}
 */
Wl_Business_Promote_PromoteEnum.FIT_PASSPORT = 7;
