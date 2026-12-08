/**
 * Brand Registration status for A2P10DLC registration.
 *
 * Last used id: 10.
 */
function Core_Sms_A2p_BrandRegistrationStatusSid()
{
  // Empty constructor.
}

/**
 * Brand registration was deleted.
 *
 * @type {number}
 */
Core_Sms_A2p_BrandRegistrationStatusSid.DELETED = 8;

/**
 * Brand registration has not yet been submitted.
 *
 * @type {number}
 */
Core_Sms_A2p_BrandRegistrationStatusSid.NOT_SUBMITTED = 1;

/**
 * Brand registration has been submitted and is pending approval.
 *
 * @type {number}
 */
Core_Sms_A2p_BrandRegistrationStatusSid.PENDING = 2;

/**
 * Brand registration is approved, but is now pending OTP verification.
 * This status only occurs for starter campaigns.
 *
 * @type {number}
 */
Core_Sms_A2p_BrandRegistrationStatusSid.PENDING_OTP_VERIFICATION = 9;

/**
 * Brand registration has been submitted and approved.
 *
 * @type {number}
 */
Core_Sms_A2p_BrandRegistrationStatusSid.REGISTERED = 4;

/**
 * Brand registration has been rejected - problem with customer profile.
 *
 * @type {number}
 */
Core_Sms_A2p_BrandRegistrationStatusSid.REJECTED_CUSTOMER_PROFILE = 5;

/**
 * Brand registration has been rejected - problem with trust product.
 *
 * @type {number}
 */
Core_Sms_A2p_BrandRegistrationStatusSid.REJECTED_TRUST_PRODUCT = 7;

/**
 * Brand registration is under manual third-party review.
 *
 * @type {number}
 */
Core_Sms_A2p_BrandRegistrationStatusSid.REVIEW = 3;

/**
 * Brand is suspended.
 *
 * @type {number}
 */
Core_Sms_A2p_BrandRegistrationStatusSid.SUSPENDED = 10;

/**
 * Status is unknown.
 *
 * @type {number}
 */
Core_Sms_A2p_BrandRegistrationStatusSid.UNKNOWN = 6;
