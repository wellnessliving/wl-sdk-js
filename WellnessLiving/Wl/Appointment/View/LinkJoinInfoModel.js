/**
 * Returns the join link of a non-integrated virtual appointment.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Appointment_View_LinkJoinInfoModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * Key of the appointment.
   *
   * @get get
   * @type {string}
   */
  this.k_appointment = "";

  /**
   * Key of the business to which the appointment belongs.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Join link entered for the appointment, for example `https://example.com/join/123`.
   *
   * An empty string when no link was entered, when the appointment is not for a service, or when the virtual
   * provider of the service is not non-integrated.
   *
   * @get result
   * @type {string}
   */
  this.url_join = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Appointment_View_LinkJoinInfoModel);

/**
 * @inheritDoc
 */
Wl_Appointment_View_LinkJoinInfoModel.prototype.config=function()
{
  return {"a_field":{"k_appointment":{"get":{"get":true}},"k_business":{"get":{"get":true}},"url_join":{"get":{"result":true}}}};
};

/**
 * Returns the join link of a non-integrated virtual appointment.
 *
 * Works for the staff who may edit the appointment. The link is the one entered for the appointment by hand; an
 * empty string is returned when no link was entered, when the appointment is not for a service, or when the
 * virtual provider of the service is not non-integrated.
 *
 * @function
 * @name Wl_Appointment_View_LinkJoinInfoModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
