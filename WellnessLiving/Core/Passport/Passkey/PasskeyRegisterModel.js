/**
 * Starts the registration ceremony.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Core_Passport_Passkey_PasskeyRegisterModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * JSON-encoded structure with any additional information required by the project-specific
   * passkey configuration class, for example `k_business` in `Wl`.
   *
   * Empty if no additional information is required.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.json_context = "";

  /**
   * JSON-encoded credential produced by the authenticator, sent back to finish the registration
   * ceremony.
   *
   * Empty when starting the ceremony.
   *
   * @post post
   * @type {string}
   */
  this.json_credential = "";

  /**
   * JSON-encoded challenge and options to use when creating a new credential.
   *
   * Filled in when starting the ceremony.
   *
   * @get result
   * @type {string}
   */
  this.json_options = undefined;

  /**
   * Key of the new passkey.
   *
   * Filled in when finishing the ceremony.
   *
   * @post result
   * @type {string}
   */
  this.k_passkey_credential = undefined;

  /**
   * Friendly label of the passkey being registered, for example `"MacBook Touch ID"`.
   *
   * Optional and only used to finish the ceremony. When empty, the backend names the passkey itself: after its
   * provider (`1Password`) if the dictionary knows the authenticator, otherwise after the browser and the operating
   * system of the request (`Chrome on Windows`), or `Passkey` if they are unknown, with the lowest unused number
   * added if the user has a passkey with that name already. A label that is sent is saved
   * as it is, after trimming; it is kept for the clients that still ask the user for a name.
   *
   * @post post
   * @type {string}
   */
  this.text_device = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Core_Passport_Passkey_PasskeyRegisterModel);

/**
 * @inheritDoc
 */
Core_Passport_Passkey_PasskeyRegisterModel.prototype.config=function()
{
  return {"a_field":{"json_context":{"get":{"get":true},"post":{"get":true}},"json_credential":{"post":{"post":true}},"json_options":{"get":{"result":true}},"k_passkey_credential":{"post":{"result":true}},"text_device":{"post":{"post":true}}}};
};

/**
 * Starts the registration ceremony.
 *
 * Issues a challenge for creating a new credential, scoped to the signed-in user and excluding
 * their already-registered active credentials so the same authenticator cannot register a
 * duplicate one. The `rp.name` field is omitted from the result - clients whose implementation
 * requires a non-empty name should substitute one locally.
 * The options are also stashed in session so `post()` can verify the same
 * challenge when finishing the ceremony.
 *
 * @function
 * @name Core_Passport_Passkey_PasskeyRegisterModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Finishes the registration ceremony.
 *
 * Verifies the attestation response against the challenge issued by
 * `get()`, then stores the new credential under the signed-in user.
 * Fails if the ceremony was never started or has expired, or if the response does not match the
 * expected origin, `rpId`, or challenge.
 *
 * @function
 * @name Core_Passport_Passkey_PasskeyRegisterModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
