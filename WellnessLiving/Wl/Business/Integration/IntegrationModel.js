/**
 * Returns the state of the `ClassPass` and Wellhub integrations of a business and of each of its locations.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Business_Integration_IntegrationModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * Keys of the classes of the business that are connected to Wellhub.
   *
   * @get result
   * @type {string[]}
   */
  this.a_class_gym_pass = undefined;

  /**
   * @typedef {{}} Wl_Business_Integration_IntegrationModel_a_location
   * @property {boolean} is_class_pass `true` if the location is connected to `ClassPass`, `false` otherwise.
   * @property {boolean} is_gym_pass `true` if the location is integrated with Wellhub: its Wellhub connection is active and has a gym ID. `false` otherwise.
   * @property {string} k_location Location key.
   * @property {string} s_gym_id ID of the gym of the location in Wellhub, also when its Wellhub connection is not active. Empty if the location was never connected to Wellhub.
   * @property {string} text_title Location title.
   */

  /**
   * The state of the `ClassPass` and Wellhub integrations of every location of the business, removed locations
   * included, in the order of the locations. Each element has the next structure:
   *
   * @get result
   * @type {Wl_Business_Integration_IntegrationModel_a_location[]}
   */
  this.a_location = undefined;

  /**
   * @typedef {{}} Wl_Business_Integration_IntegrationModel_a_partner
   * @property {?string} dtu_change Date and time in UTC when the integration was last turned on or off, in the MySQL format: `2026-11-01 10:00:00`. `null` if the integration was never turned on or off in the business.
   * @property {number} id_business_integration ID of the integration. One of {@link Wl_Business_Integration_Sid} constants.
   * @property {boolean} is_active `true` if the integration is turned on in the business, `false` if it is turned off or was never turned on.
   */

  /**
   * The state of the `ClassPass` and Wellhub integrations of the business, as the business turned them on or off,
   * in this order: `ClassPass`, then Wellhub.
   *
   * @get result
   * @type {Wl_Business_Integration_IntegrationModel_a_partner[]}
   */
  this.a_partner = undefined;

  /**
   * Business key.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Business_Integration_IntegrationModel);

/**
 * @inheritDoc
 */
Wl_Business_Integration_IntegrationModel.prototype.config=function()
{
  return {"a_field":{"a_class_gym_pass":{"get":{"result":true}},"a_location":{"get":{"result":true}},"a_partner":{"get":{"result":true}},"k_business":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Business_Integration_IntegrationModel.instanceGet
 * @param {string} k_business Business key.
 * @returns {Wl_Business_Integration_IntegrationModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the state of the `ClassPass` and Wellhub integrations of a business and of each of its locations.
 *
 * The current user must be a staff member of the business with the privilege to edit the business. Returns
 * whether the business turned each integration on, the state of both integrations in every location of the
 * business, removed locations included, and the classes of the business that are connected to Wellhub.
 * Changes nothing.
 *
 * @function
 * @name Wl_Business_Integration_IntegrationModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
