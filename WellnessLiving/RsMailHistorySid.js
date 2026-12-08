/**
 * Class to manage statuses of history sent emails.
 *
 * Last ID: 6.
 */
function RsMailHistorySid()
{
  // Empty constructor.
}

/**
 * Set this email history status when it was blacklisted by Amazon or went to spam.
 * All possible bounce reasons are listed in {@link AmazonSesBounceSid}.
 *
 * @type {number}
 */
RsMailHistorySid.BOUNCED = 3;

/**
 * Set this email history status when message was failed to send.
 * Possible fail reason are listed in {@link Core_Notification_FailSid}.
 *
 * @type {number}
 */
RsMailHistorySid.FAIL = 5;

/**
 * Set this email history status when message was scheduled on the future.
 *
 * @type {number}
 */
RsMailHistorySid.FUTURE = 6;

/**
 * Set this email history status when user opened the letter in his mailbox.
 *
 * @type {number}
 */
RsMailHistorySid.OPEN = 2;

/**
 * Set this email history status when message created and not sent.
 *
 * @type {number}
 */
RsMailHistorySid.SCHEDULE = 4;

/**
 * Set this email history status when message sent to user mailbox.
 *
 * @type {number}
 */
RsMailHistorySid.SEND = 1;
