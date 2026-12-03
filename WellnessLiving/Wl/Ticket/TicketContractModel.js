/**
 * Returns the contract of an order of the check-in list.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Ticket_TicketContractModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_class_period,k_purchase";

  /**
   * Time of the decision on the contract, in the local time of the location of the session, MySQL format.
   *
   * For an agreed contract, the time when the buyer agreed. For a skipped contract, the time when the order was
   * bought: the contract is skipped at the sale, and the time of the skip is not kept. `null` if the contract is not
   * required.
   *
   * @get result
   * @type {?string}
   */
  this.dtl_contract = null;

  /**
   * Text of the contract that the order was sold with, ready for the output to a page.
   *
   * It is the copy saved at the sale: a later change of the terms of the event does not change it. `null` if the
   * contract is not required.
   *
   * @get result
   * @type {?string}
   */
  this.html_contract = null;

  /**
   * Status of the contract of the order. One of {@link Wl_Ticket_TicketContractStatusEnum} cases: `1` the buyer agreed, `2`
   * the staff member who made the sale skipped the contract, `3` the event had no terms when the order was sold, so
   * the contract is not required.
   *
   * A contract skipped at the sale and agreed later is agreed.
   *
   * @get result
   * @see Wl_Ticket_TicketContractStatusEnum
   * @type {number}
   */
  this.id_contract_status = undefined;

  /**
   * Business key.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the class period of the session that the check-in list is open for.
   *
   * @get get
   * @type {string}
   */
  this.k_class_period = "";

  /**
   * Number of the order: key of the purchase the tickets were bought with, the same as `k_purchase` of
   * {@link Wl_Ticket_TicketListModel.a_order}.
   *
   * The order must have a ticket of the class period that is not removed.
   *
   * @get get
   * @type {string}
   */
  this.k_purchase = "";

  /**
   * Full name of the staff member who skipped the contract: the user who was signed in at the sale.
   *
   * The name is read from the account of the staff member when the contract is loaded, so it follows a later change
   * of the name. `null` if the contract is not skipped, or if the account of the staff member is deleted.
   *
   * @get result
   * @type {?string}
   */
  this.text_contract_skip_staff = null;

  /**
   * Number of the order, the same as {@link Wl_Ticket_TicketContractModel.k_purchase}.
   *
   * @get result
   * @type {string}
   */
  this.text_order_number = undefined;

  /**
   * Name of the event, with no date in it. The current name of the event, not the one at the sale. `null` if the
   * contract is not required.
   *
   * @get result
   * @type {?string}
   */
  this.text_title = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Ticket_TicketContractModel);

/**
 * @inheritDoc
 */
Wl_Ticket_TicketContractModel.prototype.config=function()
{
  return {"a_field":{"dtl_contract":{"get":{"result":true}},"html_contract":{"get":{"result":true}},"id_contract_status":{"get":{"result":true}},"k_business":{"get":{"get":true}},"k_class_period":{"get":{"get":true}},"k_purchase":{"get":{"get":true}},"text_contract_skip_staff":{"get":{"result":true}},"text_order_number":{"get":{"result":true}},"text_title":{"get":{"result":true}}}};
};

/**
 * @function
 * @name Wl_Ticket_TicketContractModel.instanceGet
 * @param {string} k_business Business key.
 * @param {string} k_class_period Key of the class period of the session that the check-in list is open for.
 * @param {string} k_purchase Number of the order: key of the purchase the tickets were bought with, the same as `k_purchase` of {@link Wl_Ticket_TicketListModel.a_order}. The order must have a ticket of the class period that is not removed.
 * @returns {Wl_Ticket_TicketContractModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the contract of an order of the check-in list.
 *
 * Returns the status of the contract, the time of the decision, the staff member who skipped the contract, and
 * the text of the contract: the copy saved at the sale, not the current terms of the event. The access is the same
 * as for the check-in list: a staff member with access to the business, access to the location of the session and
 * the attendance privilege for the session; the access to the sales report is not needed. Errors
 * (`UserException`): `access-backend` if the user has no staff session or no access to the business;
 * `class-period-nx` if the session does not exist in the business; `access-location` if the staff member has no
 * access to the location of the session; `access` if the staff member has no attendance privilege for the
 * session; `ticket-nx` if the session is not a session of a ticketed event; `ticket-hide` if ticketed events are
 * turned off for the business; `order-nx` if the order has no ticket of the session that is not removed.
 *
 * @function
 * @name Wl_Ticket_TicketContractModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
