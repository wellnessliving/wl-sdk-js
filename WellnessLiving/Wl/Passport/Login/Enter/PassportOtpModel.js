/**
 * Sends an OTP code to the user's email or phone number to initiate authorization.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Passport_Login_Enter_PassportOtpModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * Number of attempts left to submit the correct otp code.
   *
   * @post result
   * @type {number}
   */
  this.i_attempt_left = undefined;

  /**
   * Type of delivery strategy from {@link Wl_Passport_Login_Enter_OtpDeliveryStrategyEnum}.
   *
   * @get get
   * @see Wl_Passport_Login_Enter_OtpDeliveryStrategyEnum
   * @type {?number}
   */
  this.id_delivery_strategy = null;

  /**
   * The mode of the page where the client signs in: a client made by the sign-in gets the lead source and the way of
   * the arrival of that page.
   *
   * One of {@link Wl_Mode_ModeSid}, {@link Wl_Mode_ModeSid}, {@link Wl_Mode_ModeSid},
   * {@link Wl_Mode_ModeSid} and {@link Wl_Mode_ModeSid}. `null` keeps the mode that the request has by itself.
   * Any other value is ignored, and the sign-in goes on. The application of Explorer gets
   * {@link Wl_Mode_ModeSid} whatever it sends.
   *
   * @post post
   * @see Wl_Mode_ModeSid
   * @type {?number}
   */
  this.id_mode = null;

  /**
   * Whether OTP code will be sending to user via email.
   * `true` if OTP code is sending through email,
   * `false` if OTP code is sending through phone number.
   *
   * @get get
   * @type {boolean}
   */
  this.is_mail = false;

  /**
   * Whether OTP code will be sending to user via email.
   * `true` if OTP code is sending through phone number,
   * `false` if OTP code is sending through email.
   *
   * @get get
   * @type {boolean}
   */
  this.is_phone = false;

  /**
   * Business key.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Otp code integer that was random generated.
   *
   * @post post
   * @type {string}
   */
  this.s_otp_code = "";

  /**
   * Priority of delivery.
   *
   * Fixed values `sms` and `email` are supported.
   * Should be given in priority order comma-separated.
   *
   * @get get
   * @type {string}
   */
  this.text_delivery_priority = "";

  /**
   * Delivery channel that was selected based on the given priorities and user data.
   *
   * Fixed values `sms` and `email` are supported. Only one value is returned.
   *
   * @get result
   * @type {string}
   */
  this.text_delivery_selected = undefined;

  /**
   * Email of an existing account, to use instead of {@link Wl_Passport_Login_Enter_PassportOtpModel.uid}.
   *
   * Empty to give the user by {@link Wl_Passport_Login_Enter_PassportOtpModel.uid}. When the email is given, {@link Wl_Passport_Login_Enter_PassportOtpModel.uid}
   * must be empty. Spaces around the email are ignored. At most 255 characters, the size of the email of an account.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.text_mail = "";

  /**
   * Phone number masked with `*` symbols in case if we have priority sending and sms sending was selected.
   *
   * @get result
   * @type {string}
   */
  this.text_phone_masked = undefined;

  /**
   * User key.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.uid = "";

  /**
   * Redirect url after successful authorization.
   *
   * @post result
   * @type {string}
   */
  this.url_redirect = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Passport_Login_Enter_PassportOtpModel);

/**
 * @inheritDoc
 */
Wl_Passport_Login_Enter_PassportOtpModel.prototype.config=function()
{
  return {"a_field":{"i_attempt_left":{"post":{"result":true}},"id_delivery_strategy":{"get":{"get":true}},"id_mode":{"post":{"post":true}},"is_mail":{"get":{"get":true}},"is_phone":{"get":{"get":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"s_otp_code":{"post":{"post":true}},"text_delivery_priority":{"get":{"get":true}},"text_delivery_selected":{"get":{"result":true}},"text_mail":{"get":{"get":true},"post":{"get":true}},"text_phone_masked":{"get":{"result":true}},"uid":{"get":{"get":true},"post":{"get":true}},"url_redirect":{"post":{"result":true}}}};
};

/**
 * Sends an OTP code to the user's email or phone number to initiate authorization.
 *
 * Checks the OTP rate limit, generates a new code for the given user, and dispatches it according to the
 * chosen delivery strategy. The user must not be already signed in and must not be an admin.
 *
 * The user is given by {@link Wl_Passport_Login_Enter_PassportOtpModel.uid} or by {@link Wl_Passport_Login_Enter_PassportOtpModel.text_mail}. With the email, the
 * limit of the requests from the IP address is checked and spent first; only then the request is refused when no
 * account uses the email (`mail-nx`), when the account is an admin (`user-admin`) or a staff member of the
 * business, active or not (`user-staff`). The code is then sent to the contacts of the account found, its email and
 * its phone, which may differ from the email given.
 *
 * There are two ways to specify the delivery channel:
 *
 * **1. Broadcast strategy** (default)
 *
 * Set {@link Wl_Passport_Login_Enter_PassportOtpModel.id_delivery_strategy} to `null` or {@link Wl_Passport_Login_Enter_OtpDeliveryStrategyEnum} (or omit it entirely).
 * Use {@link Wl_Passport_Login_Enter_PassportOtpModel.is_mail} and/or {@link Wl_Passport_Login_Enter_PassportOtpModel.is_phone} to specify which channels to use.
 * At least one of them must be `true`; the OTP is sent to every channel that is enabled.
 * The user must have a corresponding contact — a phone number when {@link Wl_Passport_Login_Enter_PassportOtpModel.is_phone} is `true`, an email when
 * {@link Wl_Passport_Login_Enter_PassportOtpModel.is_mail} is `true` — otherwise an error is thrown.
 *
 * Example: set {@link Wl_Passport_Login_Enter_PassportOtpModel.is_mail} to `true` and {@link Wl_Passport_Login_Enter_PassportOtpModel.is_phone} to `true` to send OTP via both email and SMS simultaneously.
 *
 * **2. Priority strategy**
 *
 * Set {@link Wl_Passport_Login_Enter_PassportOtpModel.id_delivery_strategy} to {@link Wl_Passport_Login_Enter_OtpDeliveryStrategyEnum}.
 * Provide {@link Wl_Passport_Login_Enter_PassportOtpModel.text_delivery_priority} — a comma-separated list of `sms` and `email` values in the preferred
 * order, e.g. `"sms,email"`.
 * The system picks the first channel from the list for which the user has valid contact data and sends the OTP
 * only to that one channel. The selected channel is returned in {@link Wl_Passport_Login_Enter_PassportOtpModel.text_delivery_selected}; when SMS is
 * selected, the last four digits of the phone are returned in {@link Wl_Passport_Login_Enter_PassportOtpModel.text_phone_masked}.
 * If none of the listed channels can be used, an error is thrown.
 *
 * Example: set {@link Wl_Passport_Login_Enter_PassportOtpModel.text_delivery_priority} set to `sms,email` to prefer SMS but fall back to email if the user
 * has no phone number.
 *
 * @function
 * @name Wl_Passport_Login_Enter_PassportOtpModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Verifies the submitted OTP code and establishes an authorized session for the user.
 *
 * Validates the OTP code for the given user, takes the mode of the page where the client signs in, signs in the
 * session, fires the post-login event, completes business registration if applicable, and returns the redirect URL
 * for the business frontend.
 *
 * The user is given by {@link Wl_Passport_Login_Enter_PassportOtpModel.uid} or by {@link Wl_Passport_Login_Enter_PassportOtpModel.text_mail}. With the email, the
 * limit of the submits from the IP address is checked and spent first; only then the request is refused when no
 * account uses the email (`mail-nx`), when the account is an admin (`user-admin`) or a staff member of the
 * business, active or not (`user-staff`). The account is found by the email again, as in
 * `get()`: if the email gives another account by now (the account was merged into another
 * one), the code is not found for it and is refused. No account is created.
 *
 * @function
 * @name Wl_Passport_Login_Enter_PassportOtpModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
