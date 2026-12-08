/**
 * A list of SMS status.
 *
 * Last used id: 9
 */
function Core_Sms_SmsStatusSid()
{
  // Empty constructor.
}

/**
 * SMS that was previously {@link Core_Sms_SmsStatusSid.SCHEDULED} and then cancelled.
 *
 * @type {number}
 */
Core_Sms_SmsStatusSid.CANCELLED = 7;

/**
 * SMS has been sent, and confirmed as received by the recipient handset.
 *
 * @type {number}
 */
Core_Sms_SmsStatusSid.DELIVERED = 8;

/**
 * SMS was never sent - an error occurred at the time of sending.
 *
 * @type {number}
 */
Core_Sms_SmsStatusSid.FAILED = 1;

/**
 * SMS is scheduled internally to be sent at a later date.
 *
 * @type {number}
 */
Core_Sms_SmsStatusSid.FUTURE = 4;

/**
 * SMS is currently pending being sent.
 *
 * @type {number}
 */
Core_Sms_SmsStatusSid.PENDING = 2;

/**
 * SMS is scheduled with the external SMS provider to be sent at a later date.
 *
 * @type {number}
 */
Core_Sms_SmsStatusSid.SCHEDULED = 5;

/**
 * SMS has been sent.
 *
 * @type {number}
 */
Core_Sms_SmsStatusSid.SENT = 3;

/**
 * SMS has been sent, but the carrier has reported that it was not delivered.
 *
 * @type {number}
 */
Core_Sms_SmsStatusSid.UNDELIVERED = 9;

/**
 * Unknown status.
 *
 * @type {number}
 */
Core_Sms_SmsStatusSid.UNKNOWN = 6;
