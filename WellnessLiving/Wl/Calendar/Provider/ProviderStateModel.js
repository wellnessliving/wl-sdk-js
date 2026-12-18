/**
 * Returns the state of the calendar connections of the signed-in staff member.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Calendar_Provider_ProviderStateModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Calendar_Provider_ProviderStateModel_a_provider
   * @property {number} cid_provider CID of the calendar provider. One of {@link Wl_Calendar_Provider_CalendarProviderAbstract} subclasses.
   * @property {boolean} has_calendar `true` if a calendar of this provider is recorded for the user, `false` otherwise.
   * @property {boolean} is_expire `true` if the user has granted access to the account of this provider and the grant is marked as expired: only connecting the account again renews it. `false` if the grant is not expired, or if there is no grant.
   * @property {boolean} is_link `true` if the user has granted access to the account of this provider, `false` otherwise. `false` does not tell whether the user never connected the account, or the grant was removed after the provider refused it.
   */

  /**
   * The state of the connection of the calendar of the signed-in user for each calendar provider: the Google calendar
   * first, then the Microsoft calendar. Every element has the following structure:
   *
   * @get result
   * @type {Wl_Calendar_Provider_ProviderStateModel_a_provider[]}
   */
  this.a_provider = undefined;

  /**
   * Key of the business where the signed-in user is a staff member.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Calendar_Provider_ProviderStateModel);

/**
 * @inheritDoc
 */
Wl_Calendar_Provider_ProviderStateModel.prototype.config=function()
{
  return {"a_field":{"a_provider":{"get":{"result":true}},"k_business":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Calendar_Provider_ProviderStateModel.instanceGet
 * @param {string} k_business Key of the business where the signed-in user is a staff member.
 * @returns {Wl_Calendar_Provider_ProviderStateModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the state of the calendar connections of the signed-in staff member.
 *
 * The state is read from what is stored: Google and Microsoft are not called, no access token is refreshed and
 * nothing is written. No token of a grant is returned. The signed-in user must be an active staff member of the
 * business, and the session must be allowed to use the privileges of that user: a session switched to the staff
 * member by a person without the right to sign in as other users is refused.
 *
 * @function
 * @name Wl_Calendar_Provider_ProviderStateModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
