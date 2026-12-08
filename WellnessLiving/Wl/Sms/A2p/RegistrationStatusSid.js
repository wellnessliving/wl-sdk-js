/**
 * Registration status for Twilio A2P10DLC registration.
 *
 * Last used id: 8.
 */
function Wl_Sms_A2p_RegistrationStatusSid()
{
  // Empty constructor.
}

/**
 * A2P10DLC registration is required for this business on a certain date.
 * Happens for businesses in the US that were clients before the A2P10DLC registration was released.
 *
 * @type {number}
 */
Wl_Sms_A2p_RegistrationStatusSid.DATE_LOOMING = 3;

/**
 * A2P10DLC registration is required for this business on a certain date, and that date has passed.
 *
 * @type {number}
 */
Wl_Sms_A2p_RegistrationStatusSid.DATE_OVERDUE = 4;

/**
 * A2P10DLC registration is not required for this business.
 * Usually means the business is outside the US.
 *
 * @type {number}
 */
Wl_Sms_A2p_RegistrationStatusSid.NOT_REQUIRED = 1;

/**
 * A2P10DLC registration has been submitted and is pending approval.
 *
 * @type {number}
 */
Wl_Sms_A2p_RegistrationStatusSid.PENDING = 5;

/**
 * A2P10DLC registration has been submitted and approved.
 *
 * @type {number}
 */
Wl_Sms_A2p_RegistrationStatusSid.REGISTERED = 6;

/**
 * A2P10DLC registration was rejected and needs to be resubmitted.
 *
 * @type {number}
 */
Wl_Sms_A2p_RegistrationStatusSid.REJECTED = 7;

/**
 * A2P10DLC registration is required for this business.
 * Happens for businesses in the US that became clients after the A2P10DLC registration was released.
 *
 * @type {number}
 */
Wl_Sms_A2p_RegistrationStatusSid.REQUIRED = 2;

/**
 * A2P10DLC registration was suspended and needs to be rectified with Twilio support.
 *
 * @type {number}
 */
Wl_Sms_A2p_RegistrationStatusSid.SUSPENDED = 8;
