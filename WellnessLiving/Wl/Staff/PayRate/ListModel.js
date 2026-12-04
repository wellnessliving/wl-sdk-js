/**
 * Loads the list of staff pay rates for the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Staff_PayRate_ListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Staff_PayRate_ListModel_a_pay_rate_a_data_a_range
   * @property {string} f_rate Sum to pay per client in this range.
   * @property {number} i_from The first count of clients of the range.
   * @property {number} i_to The last count of clients of the range.
   */

  /**
   * @typedef {{}} Wl_Staff_PayRate_ListModel_a_pay_rate_a_data
   * @property {Wl_Staff_PayRate_ListModel_a_pay_rate_a_data_a_range} a_range The ranges of the count of clients of a range pay rate. Each range:
   * @property {string} f_bonus Bonus per client above `i_client` clients. Paid when `is_bonus` is set.
   * @property {string} f_cap The maximum amount paid for a session. Applied when `is_cap` is set.
   * @property {string} f_cap_day The maximum amount paid per day. Applied when `is_cap_day` is set.
   * @property {string} f_client Base rate per client.
   * @property {string} f_empty Rate for a session without clients. Paid when `is_empty` is set.
   * @property {string} f_rate Base rate: per session, per hour or the commission, depending on `id_staff_pay`.
   * @property {number} i_client The count of clients above which `f_bonus` is paid.
   * @property {number} id_commission_type Type of the commission. One of {@link RsCommissionTypeSid} constants.
   * @property {boolean} is_bonus Whether the bonus `f_bonus` is paid.
   * @property {boolean} is_cap Whether the cap `f_cap` is applied.
   * @property {boolean} is_cap_day Whether the cap per day `f_cap_day` is applied.
   * @property {boolean} is_empty Whether a session without clients is paid by `f_empty`.
   * @property {boolean} is_rate Whether the base rate `f_rate` is paid.
   */

  /**
   * @typedef {{}} Wl_Staff_PayRate_ListModel_a_pay_rate
   * @property {Wl_Staff_PayRate_ListModel_a_pay_rate_a_data} a_data The settings of the pay rate, as they were saved with the pay rate. Returned only when the current user has the {@link Wl_Privilege_PrivilegeSid} privilege in the business. An empty array if the pay rate is not found any more. The keys depend on `id_staff_pay`: each key below is present only for the types of pay rates that use it, and the settings may also hold other keys that were sent when the pay rate was saved:
   * @property {string[]} a_service Keys of the services that are assigned this pay rate.  Returned only when the current user has the {@link Wl_Privilege_PrivilegeSid} privilege in the business. A service is listed only where this pay rate is set for the staff member in the settings of the service.
   * @property {number} id_staff_pay Pay rate type, one of {@link RsStaffPaySid} constants.
   * @property {boolean} is_commission_default Whether commission pay rate used as default for staff with `k_staff`.
   * @property {boolean} is_default Whether pay rate used as default for staff with `k_staff`.
   * @property {boolean} is_hour_default Whether hourly pay rate used as default for staff with `k_staff`.
   * @property {string} k_location Location key.
   * @property {string} k_staff Staff key.  <b>Deprecated</b> Returned only for applications from legacy allow-list. Use `uid_staff`.
   * @property {string} k_staff_pay Pay rate key.
   * @property {string} text_staff Name of staff member.
   * @property {string} text_title Pay rate title.
   * @property {string} uid_staff Staff user key.
   */

  /**
   * Pay rate list:
   *
   * @get result
   * @type {Wl_Staff_PayRate_ListModel_a_pay_rate[]}
   */
  this.a_pay_rate = undefined;

  /**
   * Pay rate type. One of {@link RsStaffPaySid} constants.
   *
   * @get get
   * @see RsStaffPaySid
   * @type {number}
   */
  this.id_staff_pay = 0;

  /**
   * ID of business.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Location key to get list of pay rates for special location.
   *
   * Empty value if list of pay rates for all locations should be returned.
   *
   * @get get
   * @type {string}
   */
  this.k_location = "";

  /**
   * Staff key.
   *
   * @deprecated It's necessary to use `uid_staff`.
   * @get get
   * @type {string}
   */
  this.k_staff = "";

  /**
   * Staff user ID.
   *
   * @get get
   * @type {string}
   */
  this.uid_staff = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Staff_PayRate_ListModel);

/**
 * @inheritDoc
 */
Wl_Staff_PayRate_ListModel.prototype.config=function()
{
  return {"a_field":{"a_pay_rate":{"get":{"result":true}},"id_staff_pay":{"get":{"get":true}},"k_business":{"get":{"get":true}},"k_location":{"get":{"get":true}},"k_staff":{"get":{"get":true}},"uid_staff":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Staff_PayRate_ListModel.instanceGet
 * @param {string} k_business ID of business.
 * @returns {Wl_Staff_PayRate_ListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Loads the list of staff pay rates for the business.
 *
 * When both `uid_staff` and `id_staff_pay` are given, returns the pay rates of that type
 * available to the specified staff member at the given location. Otherwise, returns the
 * full business pay-rate list. Applications outside the legacy allow-list do not receive
 * the `k_staff` field in the result. A user with the {@link Wl_Privilege_PrivilegeSid} privilege in the
 * business also gets the settings of each pay rate and the services that are assigned it.
 *
 * @function
 * @name Wl_Staff_PayRate_ListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
