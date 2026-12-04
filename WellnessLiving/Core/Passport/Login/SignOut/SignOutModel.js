/**
 * Signs user out.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Core_Passport_Login_SignOut_SignOutModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * Whether the client can redirect the whole window to the address from {@link Core_Passport_Login_SignOut_SignOutModel.url_sign_out}.
   *
   * A user who has signed in through `FusionAuth` can be signed out of it only by the browser that goes to the sign-out
   * controller. If this is `true` and the user has signed in so, the API does not sign the user out itself, and returns
   * the address of the controller. If it is `false`, the user is signed out of the site only, as before.
   *
   * @post post
   * @type {boolean}
   */
  this.is_redirect = false;

  /**
   * The URL to which the user returns after the sign-out through the controller. Must lead to this site.
   *
   * Empty string for the sign-in page. It is used only when {@link Core_Passport_Login_SignOut_SignOutModel.is_redirect} is `true`.
   *
   * @post post
   * @type {string}
   */
  this.url_return = "";

  /**
   * The address to which the whole window must be redirected to sign the user out of the site and of `FusionAuth`.
   *
   * Empty string if the user has been signed out by this request.
   *
   * @post result
   * @type {string}
   */
  this.url_sign_out = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Core_Passport_Login_SignOut_SignOutModel);

/**
 * @inheritDoc
 */
Core_Passport_Login_SignOut_SignOutModel.prototype.config=function()
{
  return {"a_field":{"is_redirect":{"post":{"post":true}},"url_return":{"post":{"post":true}},"url_sign_out":{"post":{"result":true}}}};
};

/**
 * Signs user out.
 *
 * Requires the user to be signed in, fires a before-logout event allowing listeners to intercept or
 * handle the logout, then clears the current session. Throws an error if the user is authenticated
 * via SAML SSO, as API-based logout is not supported in that case.
 *
 * A user who has signed in through `FusionAuth` is not signed out here when the client can redirect the window
 * ({@link Core_Passport_Login_SignOut_SignOutModel.is_redirect}): the sign-out is done by the controller, to which the address is returned.
 *
 * @function
 * @name Core_Passport_Login_SignOut_SignOutModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
