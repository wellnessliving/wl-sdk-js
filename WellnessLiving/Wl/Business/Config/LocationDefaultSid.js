/**
 * Actual only for staff's account view when staff members must select a location at checkout
 * .
 * Location to be selected in the online store by default.
 * It is used in Setup -> Store configuration -> Store Settings.
 *
 * Last used id: 3.
 */
function Wl_Business_Config_LocationDefaultSid()
{
  // Empty constructor.
}

/**
 * No location is selected by default.
 *
 * @type {number}
 */
Wl_Business_Config_LocationDefaultSid.BLANK = 1;

/**
 * The client's home location is selected by default.
 *
 * @type {number}
 */
Wl_Business_Config_LocationDefaultSid.CLIENT = 3;

/**
 * The staff's home location is selected by default.
 *
 * @type {number}
 */
Wl_Business_Config_LocationDefaultSid.STAFF = 2;
