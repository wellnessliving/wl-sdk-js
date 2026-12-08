/**
 * Returns the status of the A2P 10DLC registration of the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Sms_A2p_A2pRegistrationStatusModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * Errors of the registration, each one an HTML text.
   *
   * The details of the errors are shown to an administrator of the system alone. Another user gets one message
   * that the application is reviewed, if there are errors. An empty array if the registration has no errors.
   *
   * @get result
   * @type {string[]}
   */
  this.a_registration_error = undefined;

  /**
   * Date and time in UTC by which the business must complete the registration.
   *
   * `null` if the business has no such date.
   *
   * @get result
   * @type {?string}
   */
  this.dtu_registration_deadline = null;

  /**
   * Status of the registration of the brand of the business. One of {@link Core_Sms_A2p_BrandRegistrationStatusSid} constants.
   *
   * @get result
   * @see Core_Sms_A2p_BrandRegistrationStatusSid
   * @type {number}
   */
  this.id_brand_status = undefined;

  /**
   * Status of the registration of the campaign of the business. One of {@link Core_Sms_A2p_CampaignRegistrationStatusSid}
   * constants.
   *
   * @get result
   * @see Core_Sms_A2p_CampaignRegistrationStatusSid
   * @type {number}
   */
  this.id_campaign_status = undefined;

  /**
   * Status of the registration of the business. One of {@link Wl_Sms_A2p_RegistrationStatusSid} constants.
   *
   * @get result
   * @see Wl_Sms_A2p_RegistrationStatusSid
   * @type {number}
   */
  this.id_registration_status = undefined;

  /**
   * Key of the business whose registration status to return.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Sms_A2p_A2pRegistrationStatusModel);

/**
 * @inheritDoc
 */
Wl_Sms_A2p_A2pRegistrationStatusModel.prototype.config=function()
{
  return {"a_field":{"a_registration_error":{"get":{"result":true}},"dtu_registration_deadline":{"get":{"result":true}},"id_brand_status":{"get":{"result":true}},"id_campaign_status":{"get":{"result":true}},"id_registration_status":{"get":{"result":true}},"k_business":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Sms_A2p_A2pRegistrationStatusModel.instanceGet
 * @param {string} k_business Key of the business whose registration status to return.
 * @returns {Wl_Sms_A2p_A2pRegistrationStatusModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the status of the A2P 10DLC registration of the business.
 *
 * The status is the one stored by the last check of the registration; a request does not ask the SMS service
 * provider for a newer one. The current user must be a staff member of the business who may manage the SMS
 * settings of the business.
 *
 * @function
 * @name Wl_Sms_A2p_A2pRegistrationStatusModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
