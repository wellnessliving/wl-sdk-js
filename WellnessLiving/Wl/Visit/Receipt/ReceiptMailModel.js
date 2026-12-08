/**
 * Sends the Visit Receipt email of a visit to its client.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Visit_Receipt_ReceiptMailModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * Key of the business in which the visit is located.
   *
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the visit whose receipt is sent.
   *
   * @post get
   * @type {string}
   */
  this.k_visit = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Visit_Receipt_ReceiptMailModel);

/**
 * @inheritDoc
 */
Wl_Visit_Receipt_ReceiptMailModel.prototype.config=function()
{
  return {"a_field":{"k_business":{"post":{"get":true}},"k_visit":{"post":{"get":true}}}};
};

/**
 * Sends the Visit Receipt email of a visit to its client.
 *
 * The caller must be signed in as a staff member who has access to the business and may see the profile of the
 * client of the visit. The email can be sent only when the business has the Visit Receipt email turned on, and only
 * for a visit of an appointment that has a client: any other visit gets an error. The email goes to the client of
 * the visit.
 *
 * Errors, by their codes:
 * <ul>
 * <li>`access-uid`: nobody is signed in.</li>
 * <li>`id-empty`, `id-invalid`, `id-nx`: the key of the business or of the visit is empty, has a wrong form or
 * does not exist; the field of the error names the key.</li>
 * <li>`access-business`: the caller has no access to the business.</li>
 * <li>`mail-disable`: the business has the Visit Receipt email turned off.</li>
 * <li>`visit-guest`: the visit is of a walk-in client, who has no email.</li>
 * <li>`visit-data`: the visit is not a visit of an appointment.</li>
 * <li>`access-profile`: the caller may not see the profile of the client of the visit.</li>
 * <li>`mail-error`: the email could not be sent.</li>
 * </ul>
 * Another error of the sending of the email is returned with its own code.
 *
 * @function
 * @name Wl_Visit_Receipt_ReceiptMailModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
