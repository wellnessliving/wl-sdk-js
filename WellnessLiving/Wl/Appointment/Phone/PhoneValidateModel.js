/**
 * Checks a phone number for a Phone Call booking and returns it in the form that the booking stores.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Appointment_Phone_PhoneValidateModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,text_phone,uid";

  /**
   * Business key.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The phone number to call the client at.
   *
   * In the request, the number in any format, as the client types it. In the result, the number in the
   * international E.164 format, the same value that the booking stores for this number.
   * A number that is longer than 25 characters, the brackets and the spaces around the number not counted, is not
   * valid.
   *
   * @get get,result
   * @type {string}
   */
  this.text_phone = "";

  /**
   * Key of the client of the future booking.
   *
   * @get get
   * @type {string}
   */
  this.uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Appointment_Phone_PhoneValidateModel);

/**
 * @inheritDoc
 */
Wl_Appointment_Phone_PhoneValidateModel.prototype.config=function()
{
  return {"a_field":{"k_business":{"get":{"get":true}},"text_phone":{"get":{"get":true,"result":true}},"uid":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Appointment_Phone_PhoneValidateModel.instanceGet
 * @param {string} k_business Business key.
 * @param {string} text_phone The phone number to call the client at. In the request, the number in any format, as the client types it. In the result, the number in the international E.164 format, the same value that the booking stores for this number. A number that is longer than 25 characters, the brackets and the spaces around the number not counted, is not valid.
 * @param {string} uid Key of the client of the future booking.
 * @returns {Wl_Appointment_Phone_PhoneValidateModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Checks a phone number for a Phone Call booking and returns it in the form that the booking stores.
 *
 * The number is checked by the same rule and refused with the same error as `text_phone` of an entry of
 * `a_provider` of {@link Wl_Appointment_Book_Finish_FinishMultipleModel.a_book_data}: the code `phone-invalid`, the field `text_phone` and the
 * same message. `put()` accepts a number by the same rule as well, and refuses it with another
 * message. An empty number is refused too.
 * The number is also checked by Twilio Lookup, exactly as the booking checks it, and is refused with the message of
 * the reason that Twilio gives; it is accepted when Twilio does not answer. Nothing is saved.
 * The number may be checked by a user with the {@link Wl_Privilege_PrivilegeSid} privilege for the client, as
 * the default number of a future booking is read by `get()`: the client, a relative who manages
 * the client, and staff of the business.
 *
 * @function
 * @name Wl_Appointment_Phone_PhoneValidateModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
