/**
 * Deletes an appointment type.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Service_Editor_AppointmentDeleteModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Service_Editor_AppointmentDeleteModel_a_bundle
   * @property {boolean} is_off `true` if the bundle was left with fewer than two appointment types and is turned off now, `false` if it keeps enough appointment types and stays as it was.
   * @property {string} k_service_bundle The key of the service bundle.
   */

  /**
   * The service bundles that held the deleted appointment type, an empty list if none held it. Each element has the
   * following structure:
   *
   * @delete result
   * @type {Wl_Service_Editor_AppointmentDeleteModel_a_bundle[]}
   */
  this.a_bundle = undefined;

  /**
   * The key of the business of the appointment type.
   *
   * @delete get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the appointment type to delete.
   *
   * @delete get
   * @type {string}
   */
  this.k_service = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Service_Editor_AppointmentDeleteModel);

/**
 * @inheritDoc
 */
Wl_Service_Editor_AppointmentDeleteModel.prototype.config=function()
{
  return {"a_field":{"a_bundle":{"delete":{"result":true}},"k_business":{"delete":{"get":true}},"k_service":{"delete":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Service_Editor_AppointmentDeleteModel.instanceGet
 * @param {string} k_business The key of the business of the appointment type.
 * @returns {Wl_Service_Editor_AppointmentDeleteModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Deletes an appointment type.
 *
 * The delete is permanent and cannot be undone. It is refused while the appointment type has reservations that
 * are not cancelled, or purchase items. The appointment type goes out of the service bundles that hold it, and a
 * bundle left with fewer than two appointment types is turned off. Returns the service bundles that held the
 * appointment type.
 *
 * @function
 * @name Wl_Service_Editor_AppointmentDeleteModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */
