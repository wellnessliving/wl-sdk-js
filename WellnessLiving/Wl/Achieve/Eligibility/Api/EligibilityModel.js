/**
 * Answers whether the client passes the platform rules, and gives the facts for the policy of an offer.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Achieve_Eligibility_Api_EligibilityModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,uid";

  /**
   * @typedef {{}} Wl_Achieve_Eligibility_Api_EligibilityModel_a_fact
   * @property {string[]} a_state The two-letter codes of all the states of the United States that the client is recorded in, at least one. An offer fits the client only if it operates in every one of them.
   * @property {?number} dc_paid The number of days that the business has been a paying customer. `null` if it has never paid or the date is not known; an offer that sets a minimum does not fit then.
   * @property {number} i_age The age of the client in years: the lowest one by the date of birth given in the app and the dates of birth in the profiles of the businesses.
   * @property {number} id_business_category The category of the business. One of {@link RsBusinessCategorySid} constants. `null` if the business is not classified.
   * @property {boolean} is_enterprise `true` if the business is a part of a franchise, `false` otherwise.
   * @property {string} s_business_type The system name of the type of the business, for example `yoga`.
   * @property {string} s_country The two-letter code of the country that the client is recorded in, always `US`.
   */

  /**
   * The facts about the client and the business, or `null` when the client does not pass the platform rules.
   *
   * @get result
   * @type {?Wl_Achieve_Eligibility_Api_EligibilityModel_a_fact}
   */
  this.a_fact = null;

  /**
   * The reason the client does not pass the platform rules, the identifier of one {@link Wl_Achieve_Eligibility_EligibilityReasonEnum} case,
   * or `null` when the client passes it.
   *
   * @get result
   * @see Wl_Achieve_Eligibility_EligibilityReasonEnum
   * @type {?number}
   */
  this.id_reason = null;

  /**
   * `true` if the client passes the platform rules, `false` if no health offer may be shown to the client at all.
   *
   * @get result
   * @type {boolean}
   */
  this.is_eligible = undefined;

  /**
   * Business the client is viewing, which an offer would be shown on.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The client an offer would be shown to. It must be the signed-in user.
   *
   * @get get
   * @type {string}
   */
  this.uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Achieve_Eligibility_Api_EligibilityModel);

/**
 * @inheritDoc
 */
Wl_Achieve_Eligibility_Api_EligibilityModel.prototype.config=function()
{
  return {"a_field":{"a_fact":{"get":{"result":true}},"id_reason":{"get":{"result":true}},"is_eligible":{"get":{"result":true}},"k_business":{"get":{"get":true}},"uid":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Achieve_Eligibility_Api_EligibilityModel.instanceGet
 * @param {string} k_business Business the client is viewing, which an offer would be shown on.
 * @param {string} uid The client an offer would be shown to. It must be the signed-in user.
 * @returns {Wl_Achieve_Eligibility_Api_EligibilityModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Answers whether the client passes the platform rules, and gives the facts for the policy of an offer.
 *
 * Weighs the rules that hold for every health offer for the client in the business they are viewing. A client who
 * passes them gets the facts: the age and the states of the client, the category and the type of the business, for how long
 * it has been paying and whether it is a part of a franchise. A client who does not pass gets the reason
 * and no facts, and no health offer may be shown to them.
 *
 * @function
 * @name Wl_Achieve_Eligibility_Api_EligibilityModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
