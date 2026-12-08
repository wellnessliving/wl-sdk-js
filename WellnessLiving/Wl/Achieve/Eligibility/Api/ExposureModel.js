/**
 * Records the action.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Achieve_Eligibility_Api_ExposureModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * What the widget reports. The identifier of one {@link Wl_Achieve_Eligibility_Exposure_ExposureActionEnum} case: offer shown, or slide-out
   * closed.
   *
   * @post post
   * @see Wl_Achieve_Eligibility_Exposure_ExposureActionEnum
   * @type {number}
   */
  this.id_action = 0;

  /**
   * Business the widget is acting for, which the client must be a member of.
   *
   * @post post
   * @type {string}
   */
  this.k_business = "";

  /**
   * The offer the action is about.
   *
   * @post post
   * @type {string}
   */
  this.s_offer = "";

  /**
   * The client the action is about. It must be the signed-in user.
   *
   * @post post
   * @type {string}
   */
  this.uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Achieve_Eligibility_Api_ExposureModel);

/**
 * @inheritDoc
 */
Wl_Achieve_Eligibility_Api_ExposureModel.prototype.config=function()
{
  return {"a_field":{"id_action":{"post":{"post":true}},"k_business":{"post":{"post":true}},"s_offer":{"post":{"post":true}},"uid":{"post":{"post":true}}}};
};

/**
 * Records the action.
 *
 * Writes one exposure action for the client - the offer was shown, or the client closed the slide-out - so the
 * suppression rules can hold the offer back later. The action is accepted only for an offer that has a reviewed
 * configuration.
 *
 * @function
 * @name Wl_Achieve_Eligibility_Api_ExposureModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
