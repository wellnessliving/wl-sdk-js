/**
 * Lists the additions and the removals of the passkeys of the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Staff_Passkey_PasskeyActivityModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Staff_Passkey_PasskeyActivityModel_a_activity
   * @property {string} dtu_date Date and time of the event, in UTC.
   * @property {boolean} is_add `true` if the passkey was added, `false` if it was removed.
   * @property {string} k_passkey_credential Passkey key.
   * @property {string} text_actor Full name of the user who made the change. An empty string if the user is not known any more.
   * @property {string} text_device Name of the passkey at the moment of the event.
   * @property {string} text_name Full name of the staff member whose passkey was changed.
   * @property {string} uid Key of the staff member whose passkey was changed.
   * @property {string} uid_actor Key of the user who made the change.
   */

  /**
   * Events of the requested page, the newest first.
   *
   * @get result
   * @type {Wl_Staff_Passkey_PasskeyActivityModel_a_activity[]}
   */
  this.a_activity = undefined;

  /**
   * Number of the events of the business, the page not applied.
   *
   * A client knows by it how many pages the list has, see `PAGE_SIZE`. `0` while the
   * business has no events.
   *
   * @get result
   * @type {number}
   */
  this.i_count = undefined;

  /**
   * Number of the page to return, `1` for the first one.
   *
   * A page beyond the end of the list is empty, while {@link Wl_Staff_Passkey_PasskeyActivityModel.i_count} still tells how many
   * events the business has. The list never holds more events than the search of the log gives at once, so a page
   * number above the last possible page is refused.
   *
   * @get get
   * @type {number}
   */
  this.i_page = 1;

  /**
   * Key of the business whose passkey activity to list.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Staff_Passkey_PasskeyActivityModel);

/**
 * @inheritDoc
 */
Wl_Staff_Passkey_PasskeyActivityModel.prototype.config=function()
{
  return {"a_field":{"a_activity":{"get":{"result":true}},"i_count":{"get":{"result":true}},"i_page":{"get":{"get":true}},"k_business":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Staff_Passkey_PasskeyActivityModel.instanceGet
 * @param {string} k_business Key of the business whose passkey activity to list.
 * @returns {Wl_Staff_Passkey_PasskeyActivityModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Lists the additions and the removals of the passkeys of the business.
 *
 * The list is paged: a page holds `PAGE_SIZE` events, and the page with the number
 * {@link Wl_Staff_Passkey_PasskeyActivityModel.i_page} is returned, the newest events first. The events are those of the passkeys
 * that were registered in the business, whoever made the change and wherever it was made.
 *
 * @function
 * @name Wl_Staff_Passkey_PasskeyActivityModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
