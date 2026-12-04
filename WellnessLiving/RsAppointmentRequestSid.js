/**
 * States of the requests for appointments.
 *
 * Last used ID: 5
 */
function RsAppointmentRequestSid()
{
  // Empty constructor.
}

/**
 * Request is approved.
 *
 * @type {number}
 */
RsAppointmentRequestSid.APPROVE = 1;

/**
 * Request is cancelled.
 *
 * @type {number}
 */
RsAppointmentRequestSid.CANCEL = 5;

/**
 * Request is denied.
 *
 * @type {number}
 */
RsAppointmentRequestSid.DENY = 2;

/**
 * Not requested.
 *
 * @type {number}
 */
RsAppointmentRequestSid.NONE = 4;

/**
 * Wait for approve or deny.
 *
 * @type {number}
 */
RsAppointmentRequestSid.WAIT = 3;
