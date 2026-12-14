/**
 * Performs Google authorization within the context of the specified business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Google_Login_GoogleLoginModel()
{
  WlSdk_ModelAbstract.apply(this);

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
   * Business in which authorization is performed.
   *
   * @post post
   * @type {string}
   */
  this.k_business = "";

  /**
   * The application id.
   *
   * When application not passed, credential loaded from the application, which makes the request,
   * used {@link Core_Request_Api_Application_Credential_CredentialAbstract} for load the credential.
   * For set credential need used {@link Core_Request_Api_Application_Credential_CredentialModel} and set {@link Core_Request_Api_Application_Credential_CredentialModel.cid_credential} to {@link Core_Request_Api_Application_Credential_CredentialAbstract}.
   *
   * When application passed, the credential loaded by application id.
   *
   * @post post
   * @type {?string}
   */
  this.s_application = null;

  /**
   * The Google server authorization code.
   *
   * @post post
   * @type {string}
   */
  this.s_code = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Google_Login_GoogleLoginModel);

/**
 * @inheritDoc
 */
Wl_Google_Login_GoogleLoginModel.prototype.config=function()
{
  return {"a_field":{"id_mode":{"post":{"post":true}},"k_business":{"post":{"post":true}},"s_application":{"post":{"post":true}},"s_code":{"post":{"post":true}}}};
};

/**
 * Performs Google authorization within the context of the specified business.
 *
 * Validates that the given business is active, sets it as the current frontend context, takes the mode of the page
 * where the client signs in, and then delegates to the parent Google login flow to authenticate the user.
 *
 * @function
 * @name Wl_Google_Login_GoogleLoginModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
