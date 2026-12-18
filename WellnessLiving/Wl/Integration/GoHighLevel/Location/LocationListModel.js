/**
 * Gets the `GoHighLevel` connection of every location of the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Integration_GoHighLevel_Location_LocationListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Integration_GoHighLevel_Location_LocationListModel_a_location
   * @property {?string} dtu_connect Date and time in UTC when the location was connected to `GoHighLevel` for the first time. `null` if the location is not connected.
   * @property {?string} dtu_refresh Date and time in UTC when the token of the location was changed for the last time. `null` if the location is not connected, or if its token was not changed since the connection.
   * @property {boolean} is_connected `true` if the location is connected to `GoHighLevel`, `false` otherwise.
   * @property {string} k_location Location key.
   * @property {?string} text_account Name of the `GoHighLevel` account of the location. `null` if the location is not connected.
   * @property {string} text_location Title of the location.
   * @property {?string} text_location_id `GoHighLevel` location ID given when the location was connected. `null` if the location is not connected.
   */

  /**
   * The locations of the business, in the order of the setup page of the `GoHighLevel` integration: the connected
   * locations first, then the others, each group in the descending order of the titles of the locations.
   *
   * @get result
   * @type {Wl_Integration_GoHighLevel_Location_LocationListModel_a_location[]}
   */
  this.a_location = undefined;

  /**
   * Business key.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Integration_GoHighLevel_Location_LocationListModel);

/**
 * @inheritDoc
 */
Wl_Integration_GoHighLevel_Location_LocationListModel.prototype.config=function()
{
  return {"a_field":{"a_location":{"get":{"result":true}},"k_business":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Integration_GoHighLevel_Location_LocationListModel.instanceGet
 * @param {string} k_business Business key.
 * @returns {Wl_Integration_GoHighLevel_Location_LocationListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Gets the `GoHighLevel` connection of every location of the business.
 *
 * Returns every active location of the business, or of the franchisees of a franchisor, with its connection
 * data: the dates of the connection and of the last change of the token, the name of the `GoHighLevel` account
 * and the `GoHighLevel` location ID. Neither a token nor the result of a synchronization is returned. The caller
 * must be allowed to manage the `GoHighLevel` integration of the business.
 *
 * @function
 * @name Wl_Integration_GoHighLevel_Location_LocationListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
