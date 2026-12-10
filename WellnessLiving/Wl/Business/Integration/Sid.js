/**
 * A business integration SID class.
 *
 * Last used ID: 5.
 */
function Wl_Business_Integration_Sid()
{
  // Empty constructor.
}

/**
 * CENTRED integration.
 *
 * @type {number}
 */
Wl_Business_Integration_Sid.CENTRED = 5;

/**
 * Class pass integration.
 *
 * If value of this constant is changed you must change the triggers:
 *   - `\Wl\ClassPass\BusinessNumberBusinessDeleteTrigger.sql`
 *   - `\Wl\ClassPass\BusinessNumberBusinessInsertTrigger.sql`
 *   - `\Wl\ClassPass\BusinessNumberBusinessUpdateTrigger.sql`
 *   - `\Wl\ClassPass\BusinessNumberBusinessIntegrationDeleteTrigger.sql`
 *   - `\Wl\ClassPass\BusinessNumberBusinessIntegrationInsertTrigger.sql`
 *   - `\Wl\ClassPass\BusinessNumberBusinessIntegrationUpdateTrigger.sql`
 *
 * @type {number}
 */
Wl_Business_Integration_Sid.CLASS_PASS = 1;

/**
 * Reserve with google.
 *
 * @type {number}
 */
Wl_Business_Integration_Sid.GOOGLE_RESERVE = 3;

/**
 * Gym pass integration.
 *
 * @type {number}
 */
Wl_Business_Integration_Sid.GYM_PASS = 4;

/**
 * Mind Body, YFPassport and Fight2Fitness integration.
 *
 * @type {number}
 */
Wl_Business_Integration_Sid.WELLNESSLIVING = 2;
