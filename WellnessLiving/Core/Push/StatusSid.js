/**
 * List of statuses of push notification.
 *
 * Last ID: 4.
 */
function Core_Push_StatusSid()
{
  // Empty constructor.
}

/**
 * Push-notification was not sent because of an error.
 * This state set if sending of push notification fails for all devices.
 *
 * @type {number}
 */
Core_Push_StatusSid.FAIL = 3;

/**
 * Push-notification is scheduled on the future.
 *
 * @type {number}
 */
Core_Push_StatusSid.FUTURE = 4;

/**
 * Push-notification is pending.
 * This is initial state of the push notification it set to history before actual sending.
 * After sending push notification
 * state should be changed to {@link Core_Push_StatusSid.FAIL} or {@link Core_Push_StatusSid.SUCCESS}.
 *
 * @type {number}
 */
Core_Push_StatusSid.PENDING = 1;

/**
 * Push-notification was sent successfully.
 * This state set if sending of push notification success at least for one device.
 *
 * @type {number}
 */
Core_Push_StatusSid.SUCCESS = 2;
