/**
 * Status of the contract of a ticket order: the decision on the terms and conditions of the event that the order was
 * sold with.
 *
 * The status is read from the decision saved at the sale, see {@link Wl_Ticket_TicketContractStatusEnum}.
 */
function Wl_Ticket_TicketContractStatusEnum()
{
  // Empty constructor.
}

/**
 * The buyer agreed to the terms and conditions of the event.
 *
 * @type {number}
 */
Wl_Ticket_TicketContractStatusEnum.AGREE = 1;

/**
 * The event had no terms and conditions when the order was sold, so there was nothing to agree to.
 *
 * @type {number}
 */
Wl_Ticket_TicketContractStatusEnum.NOT_REQUIRED = 3;

/**
 * The staff member who made the sale skipped the terms and conditions of the event.
 *
 * @type {number}
 */
Wl_Ticket_TicketContractStatusEnum.SKIP = 2;
