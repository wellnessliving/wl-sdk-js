/**
 * Performs access checks and returns a list of users, depending on the search query.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Login_Search_StaffApp_ListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "text_search,k_business,is_franchisee_search_wide";

  /**
   * @typedef {{}} Wl_Login_Search_StaffApp_ListModel_a_list
   * @property {boolean} is_active `true` if the client is an active client of the business, `false` if the client is deactivated there or is not a member of the business.
   * @property {string} text_mail Client's email.
   * @property {string} text_name_first Client's first name.
   * @property {string} text_name_last Client's last name.
   * @property {string} text_phone Client's phone.
   * @property {string} text_title The client name.
   * @property {string} uid The client key.
   */

  /**
   * A list of users matching the search string.
   *
   * The list depends on the search query.
   * If the query is empty, recent users will be returned.
   *
   * Each element is an array with the following keys:
   *
   * @get result
   * @type {Wl_Login_Search_StaffApp_ListModel_a_list[]}
   */
  this.a_list = undefined;

  /**
   * If `true`, then this user can add other users via the Add Client page.
   *
   * @get result
   * @type {boolean}
   */
  this.can_add = undefined;

  /**
   * `true` - the search ignores the setting of QUICK Auto Check-In of the current staff member, so at a business with
   * Dynamic ID clients are found by name, email, phone or client ID, and not only by the live dynamic barcode.
   *
   * `false` - the setting is followed: while QUICK Auto Check-In is on, a business with Dynamic ID finds a client by
   * the live dynamic barcode only.
   *
   * @get get
   * @type {boolean}
   */
  this.is_auto_check_in_ignore = false;

  /**
   * `true` - search among whole franchise; `false` - search in specified business only.
   *
   * @get get
   * @type {boolean}
   */
  this.is_franchisee_search_wide = false;

  /**
   * `true` - deactivated clients of the business are found together with the active ones.
   *
   * `false` - only active clients of the business are found.
   *
   * @get get
   * @type {boolean}
   */
  this.is_inactive = false;

  /**
   * The business key number used internally by WellnessLiving.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The search string. Clients can be matched by name, email or phone.
   *
   * At a business with Dynamic ID the live dynamic barcode of a client is still matched first, see
   * {@link Wl_Login_Search_StaffApp_ListModel.is_auto_check_in_ignore}.
   *
   * @get get
   * @type {string}
   */
  this.text_search = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Login_Search_StaffApp_ListModel);

/**
 * @inheritDoc
 */
Wl_Login_Search_StaffApp_ListModel.prototype.config=function()
{
  return {"a_field":{"a_list":{"get":{"result":true}},"can_add":{"get":{"result":true}},"is_auto_check_in_ignore":{"get":{"get":true}},"is_franchisee_search_wide":{"get":{"get":true}},"is_inactive":{"get":{"get":true}},"k_business":{"get":{"get":true}},"text_search":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Login_Search_StaffApp_ListModel.instanceGet
 * @param {string} text_search The search string. Clients can be matched by name, email or phone. At a business with Dynamic ID the live dynamic barcode of a client is still matched first, see {@link Wl_Login_Search_StaffApp_ListModel.is_auto_check_in_ignore}.
 * @param {string} k_business The business key number used internally by WellnessLiving.
 * @param {boolean} is_franchisee_search_wide `true` - search among whole franchise; `false` - search in specified business only.
 * @returns {Wl_Login_Search_StaffApp_ListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Performs access checks and returns a list of users, depending on the search query.
 *
 * When a search string is provided, returns clients whose name, email or phone matches the query within the
 * specified business. Only active clients are found, unless {@link Wl_Login_Search_StaffApp_ListModel.is_inactive} is `true`: then
 * deactivated clients are found too. When the search string is empty, returns recently viewed clients. Each
 * result includes the client's name, email, phone, member ID, user key, and whether the client is active.
 *
 * The search settings of the request are not saved in the session, so they do not change the client search of
 * the back office.
 *
 * At a business with Dynamic ID the live dynamic barcode of a client is still matched first. While QUICK Auto
 * Check-In of the current staff member is on, nothing else is matched, unless
 * {@link Wl_Login_Search_StaffApp_ListModel.is_auto_check_in_ignore} is `true`.
 *
 * @function
 * @name Wl_Login_Search_StaffApp_ListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
