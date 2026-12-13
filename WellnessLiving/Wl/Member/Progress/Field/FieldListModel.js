/**
 * Returns the Progress Log measurements of the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Member_Progress_Field_FieldListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Member_Progress_Field_FieldListModel_a_field
   * @property {number[]} a_measurement The units allowed for the measurement. Each one of {@link Wl_Member_Progress_Field_MeasurementSid} constants. Empty if the measurement has no units.
   * @property {number[]} a_type The types of the value allowed for the measurement. Each one of {@link Wl_Member_Progress_Field_TypeSid} constants.
   * @property {number} id_field ID of the measurement. One of {@link Wl_Member_Progress_Field_ProgressFieldSid} constants.
   * @property {number} id_measurement_unit The current unit of the measurement. One of {@link Wl_Member_Progress_Field_MeasurementSid} constants. `null` if no unit is set for the measurement.
   * @property {number} id_type The current type of the value of the measurement. One of {@link Wl_Member_Progress_Field_TypeSid} constants.
   * @property {boolean} is_active `true` if the measurement is active and is shown in the Progress Log, `false` otherwise.
   * @property {boolean} is_public `true` if the measurement is visible to clients, `false` otherwise.
   * @property {boolean} is_require `true` if a value of the measurement is required from clients, `false` otherwise.
   * @property {boolean} is_require_staff `true` if a value of the measurement is required from staff members, `false` otherwise.
   * @property {string} k_field The key of the measurement. Pass it as `k_field` to {@link Wl_Member_Progress_Field_StateModel} and {@link Wl_Member_Progress_Field_Edit_FieldModel}.
   * @property {string} text_title The title of the measurement: the title set by the business for a custom measurement (the goals), the default title otherwise.
   */

  /**
   * Every Progress Log measurement of the business, active and inactive, public and not, sorted by the default order
   * of the measurements.
   *
   * Each element has the following structure:
   *
   * @get result
   * @type {Wl_Member_Progress_Field_FieldListModel_a_field[]}
   */
  this.a_field = undefined;

  /**
   * The key of the business to list the measurements of.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Member_Progress_Field_FieldListModel);

/**
 * @inheritDoc
 */
Wl_Member_Progress_Field_FieldListModel.prototype.config=function()
{
  return {"a_field":{"a_field":{"get":{"result":true}},"k_business":{"get":{"get":true}}}};
};

/**
 * Returns the Progress Log measurements of the business.
 *
 * Returns every measurement of the business with its key, title, current and allowed units, current and allowed
 * types, and its flags, active and inactive alike, sorted by the default order of the measurements. A measurement
 * that the business has no row for yet gets its row created by this call, inactive and with the default unit
 * and type, as the page of the measurements in the back office does. The user must be able to enter the backend
 * of the business (a staff member or a user of the system allowed there, from an allowed IP address, while the
 * business is active and not removed) and have the privilege to manage the Progress Log there, or be an
 * administrator of the system.
 *
 * @function
 * @name Wl_Member_Progress_Field_FieldListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
