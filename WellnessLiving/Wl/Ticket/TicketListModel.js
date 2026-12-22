/**
 * Returns tickets and orders of the session.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Ticket_TicketListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "dtu_start,k_business,k_class_period";

  /**
   * @typedef {{}} Wl_Ticket_TicketListModel_a_location
   * @property {string} k_location Location key.
   * @property {string} text_title Title of the location.
   */

  /**
   * Location of the session. Has the next structure:
   *
   * @get result
   * @type {Wl_Ticket_TicketListModel_a_location}
   */
  this.a_location = undefined;

  /**
   * @typedef {{}} Wl_Ticket_TicketListModel_a_order_a_type
   * @property {number} i_count Number of not cancelled tickets of this type in the order.
   * @property {string} k_ticket_option Key of the ticket type.
   * @property {string} text_title Name of the ticket type.
   */

  /**
   * @typedef {{}} Wl_Ticket_TicketListModel_a_order
   * @property {Wl_Ticket_TicketListModel_a_order_a_type} a_type Ticket types of the order, not counting cancelled tickets. Every item has the next structure:
   * @property {?string} dtl_contract Time of the decision on the contract, in the local time of the location like `dtl_purchase`, MySQL format. For an agreed contract, the time when the buyer agreed. For a skipped contract, the time when the order was bought: the contract is skipped at the sale, and the time of the skip is not kept. `null` if the contract is not required.
   * @property {string} dtl_purchase Time when the order was bought, in the local time of the location, MySQL format.
   * @property {boolean} has_terms_agree `true` if the buyer agreed to the terms and conditions of the event. `false` if the terms were skipped, or if the event has no terms.
   * @property {number} i_attend Number of tickets of the order that are checked in.
   * @property {number} i_ticket Number of tickets in the order, cancelled ones included.
   * @property {number} id_contract_status Status of the contract of the order: the terms and conditions of the event that the order was sold with. One of {@link Wl_Ticket_TicketContractStatusEnum} cases: `1` the buyer agreed, `2` the staff member who made the sale skipped the contract, `3` the event had no terms when the order was sold, so the contract is not required. A contract skipped at the sale and agreed later is agreed. A refund does not change the status.
   * @property {boolean} is_email `true` if the buyer has an email address on file. `false` for a guest.
   * @property {boolean} is_guest `true` if the order was bought by a guest, who has no profile. In this case `text_name` is the name the guest gave with the order.
   * @property {boolean} is_refundable `true` while the refund panel of the purchase lists a line with an amount left to refund: the items with their taxes, the tip, the penalty fee for a late payment, the card and the ACH surcharge. `false` when everything is refunded, for a free order, and for an order with no purchase. Returned to every staff member whatever {@link Wl_Ticket_TicketListModel.is_sales_report} is; whether the current user may refund is {@link Wl_Ticket_TicketListModel.can_refund}.
   * @property {string} k_purchase Number of the order: key of the purchase the tickets were bought with. Key of the purchase.
   * @property {string} m_discount Discounts applied to the tickets of the order, with the currency {@link Wl_Ticket_TicketListModel.k_currency}. `0` if there are none. Decimal string.
   * @property {string} m_refund Amount refunded for the tickets of the order, with the currency {@link Wl_Ticket_TicketListModel.k_currency}. The refunds include their taxes, see `m_tax_refund`. A refunded surcharge and a refunded tip are not included: the refunded surcharge is `m_surcharge_refund`. Decimal string.
   * @property {string} m_subtotal Amount of the tickets of the order before discounts, with the currency {@link Wl_Ticket_TicketListModel.k_currency}. It is counted the same way as the subtotal of the cart ({@link Wl_Catalog_Cart_CartModel.m_subtotal}): it does not include the taxes in a locale where taxes are added to the prices, and includes them in a locale where taxes are included in the prices. Not net of refunds. Decimal string. Always `m_subtotal - m_discount + m_tax = m_total + m_refund` where taxes are added to the prices, and `m_subtotal - m_discount = m_total + m_refund` where taxes are included in the prices.
   * @property {string} m_surcharge Surcharge taken for the purchase of the order. `0` if there is none. Decimal string. It is the surcharge taken at the sale, and a refund of the surcharge does not change it: the refunded surcharge is told by `m_surcharge_refund`, and whether anything is left to refund is told by `is_refundable`.
   * @property {string} m_surcharge_refund Surcharge refunded so far for the purchase of the order, the card and the ACH surcharge together: the sum of all refunds of the purchase, with the currency {@link Wl_Ticket_TicketListModel.k_currency}. `0.00` if none. Never more than `m_surcharge`, because a refund does not allow refunding more surcharge than is left. A refunded tip is not included. Decimal string.
   * @property {string} m_tax Taxes of the tickets of the order, with the currency {@link Wl_Ticket_TicketListModel.k_currency}. Decimal string.
   * @property {string} m_tax_refund Tax part of the refunds of the tickets of the order: the refund tax of every refund, with the currency {@link Wl_Ticket_TicketListModel.k_currency}. It covers the same refunds as `m_refund`, so `m_refund - m_tax_refund` is the amount refunded before tax. `0` if nothing was refunded or no tax was refunded. Decimal string.
   * @property {string} m_total Total paid for the tickets of the order after discounts and with taxes, net of refunds, with the currency {@link Wl_Ticket_TicketListModel.k_currency}. The surcharge of the purchase is not included, see `m_surcharge`. Decimal string.
   * @property {?string} text_contract_skip_staff Full name of the staff member who skipped the contract, see `uid_contract_skip`. The name is read from the account of the staff member when the list is loaded, so it follows a later change of the name. `null` if the contract is not skipped, or if the account of the staff member is deleted.
   * @property {?string} text_mail Email that the confirmation of the order goes to when it is sent again without an address, the one {@link Wl_Ticket_Purchase_TicketPurchaseMailModel} sends to when it gets no `text_mail`. That is the email of the account of the client who placed the order, or for a guest the email given with the order. `null` when there is nowhere to send to (a walk-in, a guest who gave no email, a client whose account has no email), and for every order when {@link Wl_Ticket_TicketListModel.is_sales_report} is `false`.
   * @property {string} text_name Full name of the buyer. For a guest, the name given at the time of the order. Empty if a guest gave none.
   * @property {?string} uid Key of the buyer, for the link to the profile. `null` for a guest.
   * @property {?string} uid_contract_skip Key of the staff member who skipped the contract: the user who was signed in at the sale. `null` if the contract is not skipped, or if the account of the staff member is deleted.
   * @property {string} url_pdf Link to the PDF file with the tickets of the order for the event of the list, not for its other instances. The browser opens the file, it does not save it. .
   * @property {string} url_transaction Full link to the page for staff with the details of the transaction of the sale of the order: the first payment of the purchase of the order, where failed attempts of the sale and top-ups of an account are not counted. The page lists the other transactions of the purchase too. Empty when the order has no payment transaction, or when the current user may not open the page.
   * @property {string} url_viewer Link to the page with the tickets of the order for the event of the list, not for its other instances, to view and print them. .
   */

  /**
   * Orders of the session, from the most recent purchase to the oldest one. Every item has the next structure:
   *
   * @get result
   * @type {Wl_Ticket_TicketListModel_a_order[]}
   */
  this.a_order = undefined;

  /**
   * @typedef {{}} Wl_Ticket_TicketListModel_a_resource_location
   * @property {string} k_resource_location Key of the asset. The same value as `k_resource_location` of {@link Wl_Schedule_ClassList_ClassList68Model.a_session}.
   * @property {string} text_title Name of the asset in the current language.
   */

  /**
   * Off-site location of the session: an asset of the Off-site Location category assigned to the class period of
   * the session, which the schedule shows instead of the location. `null` if the session has no off-site location.
   * Has the next structure:
   *
   * @get result
   * @type {?Wl_Ticket_TicketListModel_a_resource_location}
   */
  this.a_resource_location = null;

  /**
   * @typedef {{}} Wl_Ticket_TicketListModel_a_staff
   * @property {string} text_name Full name of the staff member.
   * @property {string} uid Key of the staff member.
   */

  /**
   * Staff members of the session, who lead it. Every item has the next structure:
   *
   * @get result
   * @type {Wl_Ticket_TicketListModel_a_staff[]}
   */
  this.a_staff = undefined;

  /**
   * @typedef {{}} Wl_Ticket_TicketListModel_a_ticket
   * @property {?string} dtl_attend Time of the check-in, in the local time of the location, MySQL format. `null` if the ticket is not checked in.
   * @property {?string} dtl_cancel Time of the cancellation, in the local time of the location, MySQL format. `null` if the ticket is not cancelled.
   * @property {number} i_order Position of the ticket in the order, starting from 1.
   * @property {number} i_order_size Number of tickets in the order, cancelled ones included.
   * @property {boolean} is_attend Whether the ticket is checked in. A cancelled ticket is never checked in.
   * @property {boolean} is_cancel Whether the ticket is cancelled: voided, or refunded with the seat returned.
   * @property {boolean} is_paid Whether the ticket is paid. `false` if it was reserved to be paid at the door: its session pass is not tied to a purchase item. A cancelled ticket cannot be paid.
   * @property {boolean} is_refund Whether something was refunded for the ticket, see `m_refund`. Unlike `is_cancel`, a refunded ticket can stay active.
   * @property {string} k_purchase Order of the ticket, see {@link Wl_Ticket_TicketListModel.a_order}.
   * @property {?string} k_purchase_item Purchase item the ticket was sold as: the line of the purchase that a refund shows for the ticket. Tickets bought in one line of the cart with a quantity above 1 share one purchase item: they return the same key, a refund of that line covers all of them, and "Cancel Event Purchase" on that item cancels all of them. `null` if the ticket was reserved to be paid at the door, see `is_paid`.
   * @property {string} k_ticket_item Key of the ticket, the one {@link Wl_Ticket_TicketScanModel} takes.
   * @property {string} k_ticket_option Key of the ticket type.
   * @property {string} m_price Price of the ticket: how much was paid for it, not net of refunds. Decimal string, in the currency {@link Wl_Ticket_TicketListModel.k_currency}. The paid amount of the purchase item of the ticket divided by the number of tickets bought with it.
   * @property {string} m_refund Amount refunded for this ticket. The refunds of the purchase item of the ticket. If several tickets share one purchase item, the refunds of the item are split equally between its cancelled tickets. `0` if nothing was refunded. Decimal string, in the currency {@link Wl_Ticket_TicketListModel.k_currency}.
   * @property {string} text_holder Full name of the holder of the ticket: the person who has claimed it. Empty if nobody has claimed the ticket.
   * @property {string} text_ticket_code Number of the ticket: its short code in the format for displaying, for example `4829-1736`. Empty if the ticket has no short code.
   * @property {string} text_type Name of the ticket type.
   * @property {string} url_pdf Link to the PDF file with this ticket only. The browser opens the file, it does not save it.
   * @property {string} url_viewer Link to the page with this ticket for view and print.
   */

  /**
   * Tickets of the session, cancelled ones included. Every item has the next structure:
   *
   * @get result
   * @type {Wl_Ticket_TicketListModel_a_ticket[]}
   */
  this.a_ticket = undefined;

  /**
   * @typedef {{}} Wl_Ticket_TicketListModel_a_ticket_option
   * @property {string} k_ticket_option Key of the ticket type.
   * @property {string} m_price Price of one ticket of the type, with the currency {@link Wl_Ticket_TicketListModel.k_currency}. Decimal string.
   * @property {string} text_title Name of the ticket type.
   */

  /**
   * Ticket types of the event, including the ones with nothing sold. Hidden types are listed only if a ticket of
   * the type is in the session. Every item has the next structure:
   *
   * @get result
   * @type {Wl_Ticket_TicketListModel_a_ticket_option[]}
   */
  this.a_ticket_option = undefined;

  /**
   * Whether the current user may cancel this session, by the same check as the form that modifies the schedule: the
   * form lets the user in, and accepts a change of this single session on save. A WL admin needs the
   * `rs.class.period.edit` privilege. A staff member needs a privilege to edit the schedule of events (of classes for
   * a class), access to the class, and the privilege to edit the events (classes) of others or to own the class. A
   * session that starts in the past also needs the privilege to edit the past schedule, and a session that starts in
   * the future the privilege to edit the future schedule.
   *
   * Always the same as {@link Wl_Ticket_TicketListModel.can_substitute}.
   *
   * @get result
   * @type {boolean}
   */
  this.can_cancel = undefined;

  /**
   * Whether the current user may refund a purchase in the business, by the same check as the refund panel. A staff
   * member needs access to the business and the privilege to refund transactions. A WL admin needs the
   * `wl.pay.refund` privilege.
   *
   * @get result
   * @type {boolean}
   */
  this.can_refund = undefined;

  /**
   * Whether the current user may sell in the store of the business for staff, where tickets of the session are
   * sold. A staff member needs the privilege to sell in the store. A WL admin always may.
   *
   * Unlike {@link Wl_Ticket_TicketListModel.is_sell}, it does not depend on free seats or on the time of the session.
   *
   * @get result
   * @type {boolean}
   */
  this.can_sell = undefined;

  /**
   * Whether the current user may substitute the instructor of this session, by the same check as the form that
   * modifies the schedule: the form lets the user in, and accepts a change of this single session on save. A WL
   * admin needs the `rs.class.period.edit` privilege. A staff member needs a privilege to edit the schedule of events
   * (of classes for a class), access to the class, and the privilege to edit the events (classes) of others or to own
   * the class. A session that starts in the past also needs the privilege to edit the past schedule, and a session
   * that starts in the future the privilege to edit the future schedule.
   *
   * Always the same as {@link Wl_Ticket_TicketListModel.can_cancel}.
   *
   * @get result
   * @type {boolean}
   */
  this.can_substitute = undefined;

  /**
   * End of the session, in the local time of the location, MySQL format.
   *
   * @get result
   * @type {string}
   */
  this.dtl_end = undefined;

  /**
   * Start of the session, in the local time of the location, MySQL format.
   *
   * @get result
   * @type {string}
   */
  this.dtl_start = undefined;

  /**
   * Start of the session, in UTC, MySQL format.
   *
   * @get get
   * @type {string}
   */
  this.dtu_start = "";

  /**
   * Number of tickets of the session that are checked in.
   *
   * @get result
   * @type {number}
   */
  this.i_attend = undefined;

  /**
   * Number of tickets that can be sold for the event.
   *
   * @get result
   * @type {number}
   */
  this.i_capacity = undefined;

  /**
   * Number of tickets sold for the session, not counting cancelled ones.
   *
   * Counts tickets, not buyers.
   *
   * @get result
   * @type {number}
   */
  this.i_sold = undefined;

  /**
   * Whether the session has ended.
   *
   * @get result
   * @type {boolean}
   */
  this.is_past = undefined;

  /**
   * Whether the current user can see the sales report, by the same check as the page of the sales report: a WL admin
   * always can, a staff member needs the privilege to view the sales report. Money fields are always returned, the
   * client hides them when this is `false`.
   *
   * @get result
   * @type {boolean}
   */
  this.is_sales_report = undefined;

  /**
   * Whether tickets of the session can still be sold: there are free seats, and the session has not ended.
   *
   * @get result
   * @type {boolean}
   */
  this.is_sell = undefined;

  /**
   * Business key.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the class period the session belongs to.
   *
   * @get get
   * @type {string}
   */
  this.k_class_period = "";

  /**
   * Key of the currency of all amounts of the answer.
   *
   * @get result
   * @type {string}
   */
  this.k_currency = undefined;

  /**
   * Total paid for the tickets of the session, net of refunds. Decimal string, in the currency
   * {@link Wl_Ticket_TicketListModel.k_currency}.
   *
   * @get result
   * @type {string}
   */
  this.m_total = undefined;

  /**
   * Name of the event, with no date in it.
   *
   * @get result
   * @type {string}
   */
  this.text_title = undefined;

  /**
   * Link to book the event of the session directly. Empty: the event is not shown on any tab.
   *
   * @get result
   * @type {string}
   */
  this.url_booking = undefined;

  /**
   * Link to the checkout page of the event of the session.
   *
   * @get result
   * @type {string}
   */
  this.url_checkout = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Ticket_TicketListModel);

/**
 * @inheritDoc
 */
Wl_Ticket_TicketListModel.prototype.config=function()
{
  return {"a_field":{"a_location":{"get":{"result":true}},"a_order":{"get":{"result":true}},"a_resource_location":{"get":{"result":true}},"a_staff":{"get":{"result":true}},"a_ticket":{"get":{"result":true}},"a_ticket_option":{"get":{"result":true}},"can_cancel":{"get":{"result":true}},"can_refund":{"get":{"result":true}},"can_sell":{"get":{"result":true}},"can_substitute":{"get":{"result":true}},"dtl_end":{"get":{"result":true}},"dtl_start":{"get":{"result":true}},"dtu_start":{"get":{"get":true}},"i_attend":{"get":{"result":true}},"i_capacity":{"get":{"result":true}},"i_sold":{"get":{"result":true}},"is_past":{"get":{"result":true}},"is_sales_report":{"get":{"result":true}},"is_sell":{"get":{"result":true}},"k_business":{"get":{"get":true}},"k_class_period":{"get":{"get":true}},"k_currency":{"get":{"result":true}},"m_total":{"get":{"result":true}},"text_title":{"get":{"result":true}},"url_booking":{"get":{"result":true}},"url_checkout":{"get":{"result":true}}}};
};

/**
 * @function
 * @name Wl_Ticket_TicketListModel.instanceGet
 * @param {string} dtu_start Start of the session, in UTC, MySQL format.
 * @param {string} k_business Business key.
 * @param {string} k_class_period Key of the class period the session belongs to.
 * @returns {Wl_Ticket_TicketListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns tickets and orders of the session.
 *
 * Returns every ticket of the session, cancelled ones included, the orders they belong to, the counters of the
 * session, and the data needed to show the session: its name, location, off-site location, start and end.
 * Requires access of the current staff member to the business.
 *
 * @function
 * @name Wl_Ticket_TicketListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
