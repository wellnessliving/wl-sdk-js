/**
 * Lists the clients of the business without a saved credit card, or with one.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Login_Search_CreditCardSaved_ListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,is_saved,i_page";

  /**
   * @typedef {{}} Wl_Login_Search_CreditCardSaved_ListModel_a_client
   * @property {string} text_member Member ID of the client in the business. An empty string if the client has no member ID.
   * @property {string} text_name Full name of the client.
   * @property {string} uid Key of the client.
   */

  /**
   * Clients of the requested page, in the order of their keys.
   *
   * @get result
   * @type {Wl_Login_Search_CreditCardSaved_ListModel_a_client[]}
   */
  this.a_client = undefined;

  /**
   * Number of the clients that the search finds, the page not applied.
   *
   * A client knows by it how many pages the list has, see `PAGE_SIZE`. `0` if the search finds no
   * client.
   *
   * @get result
   * @type {number}
   */
  this.i_count = undefined;

  /**
   * Number of the page to return, `1` for the first one.
   *
   * A page beyond the end of the list is empty, while {@link Wl_Login_Search_CreditCardSaved_ListModel.i_count} still tells how many clients the
   * search finds. The search gives at most 262144 clients at once, so a page number above the last possible page
   * is refused.
   *
   * @get get
   * @type {number}
   */
  this.i_page = 1;

  /**
   * `true` to list the clients with a saved credit card.
   *
   * `false` to list the clients without a saved credit card.
   *
   * @get get
   * @type {boolean}
   */
  this.is_saved = false;

  /**
   * Key of the business whose clients to list.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Login_Search_CreditCardSaved_ListModel);

/**
 * @inheritDoc
 */
Wl_Login_Search_CreditCardSaved_ListModel.prototype.config=function()
{
  return {"a_field":{"a_client":{"get":{"result":true}},"i_count":{"get":{"result":true}},"i_page":{"get":{"get":true}},"is_saved":{"get":{"get":true}},"k_business":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Login_Search_CreditCardSaved_ListModel.instanceGet
 * @param {string} k_business Key of the business whose clients to list.
 * @param {boolean} is_saved `true` to list the clients with a saved credit card. `false` to list the clients without a saved credit card.
 * @param {number} i_page Number of the page to return, `1` for the first one. A page beyond the end of the list is empty, while {@link Wl_Login_Search_CreditCardSaved_ListModel.i_count} still tells how many clients the search finds. The search gives at most 262144 clients at once, so a page number above the last possible page is refused.
 * @returns {Wl_Login_Search_CreditCardSaved_ListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Lists the clients of the business without a saved credit card, or with one.
 *
 * The clients are the same as the Power Search criterion "Credit Card Saved" of the client search finds, with the
 * answer "no", or "yes" when {@link Wl_Login_Search_CreditCardSaved_ListModel.is_saved} is `true`. Inactive clients are listed too. The list
 * holds only the clients whose profiles the current staff member may see, and it is as fresh as the index of the
 * client search. The list is paged: a page holds `PAGE_SIZE` clients, and the page with the number
 * {@link Wl_Login_Search_CreditCardSaved_ListModel.i_page} is returned. The current user must be a staff member of the business with the
 * privilege to see the client reports.
 *
 * @function
 * @name Wl_Login_Search_CreditCardSaved_ListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
