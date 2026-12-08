/**
 * Answers whether the offer may be shown.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Achieve_Eligibility_Api_EligibilityModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * The minimum age in years applied to the answer, or `null` if the age rule did not run.
   *
   * @get result
   * @type {?number}
   */
  this.i_age_min = null;

  /**
   * The placement the offer would be shown in. The identifier of one {@link Wl_Achieve_Eligibility_EligibilityPlacementEnum} case.
   *
   * @get get
   * @see Wl_Achieve_Eligibility_EligibilityPlacementEnum
   * @type {number}
   */
  this.id_placement = 0;

  /**
   * The reason the client is not eligible, the identifier of one {@link Wl_Achieve_Eligibility_EligibilityReasonEnum} case, or `null` when
   * the client is eligible.
   *
   * @get result
   * @see Wl_Achieve_Eligibility_EligibilityReasonEnum
   * @type {?number}
   */
  this.id_reason = null;

  /**
   * `true` if the offer may be shown to the client, `false` otherwise.
   *
   * @get result
   * @type {boolean}
   */
  this.is_eligible = undefined;

  /**
   * Business the client is viewing, which the offer would be shown on.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The offer to weigh.
   *
   * @get get
   * @type {string}
   */
  this.s_offer = "";

  /**
   * The version of the offer policy's rule set used for the answer, or `null` if no policy could be loaded.
   *
   * @get result
   * @type {?string}
   */
  this.s_policy_version = null;

  /**
   * The client the offer would be shown to. It must be the signed-in user.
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
  return {"a_field":{"i_age_min":{"get":{"result":true}},"id_placement":{"get":{"get":true}},"id_reason":{"get":{"result":true}},"is_eligible":{"get":{"result":true}},"k_business":{"get":{"get":true}},"s_offer":{"get":{"get":true}},"s_policy_version":{"get":{"result":true}},"uid":{"get":{"get":true}}}};
};

/**
 * Answers whether the offer may be shown.
 *
 * Runs the whole rule set for the client in the business they are viewing and returns whether the offer is
 * eligible, the reason it is not, the minimum age applied and the policy version. An offer with no readable
 * policy, or a client who fails any rule, is not eligible.
 *
 * @function
 * @name Wl_Achieve_Eligibility_Api_EligibilityModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
