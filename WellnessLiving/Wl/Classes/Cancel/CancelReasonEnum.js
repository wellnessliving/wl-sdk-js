/**
 * Why the system cancelled a class session by itself. 
 *
 * A cancel by staff has no reason, so it has no case here.
 *
 * The reason is given to the clients of {@link Wl_Mail_SendMailModel} in the data of the notification of a cancel, so
 * the enumeration is in the SDK.
 */
function Wl_Classes_Cancel_CancelReasonEnum()
{
  // Empty constructor.
}

/**
 * Fewer clients were booked into the session than the minimum of the rule of the business or of the class, when
 * the system checked the session before its start.
 *
 * @type {number}
 */
Wl_Classes_Cancel_CancelReasonEnum.LOW_ATTENDANCE = 1;
