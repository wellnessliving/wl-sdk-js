/**
 * Makes the address of the sign-in on `FusionAuth`.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Core_Passport_FusionAuth_SignInUrlModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * The key of the business whose sign-in form the application shows.
   *
   * `null` if the form does not belong to a business: the user signs in on the form of the main page.
   *
   * @get get
   * @type {?string}
   */
  this.k_business = null;

  /**
   * The URL to which the user must return after the sign-in: the address of the view that has asked for it.
   *
   * Must lead to this site. Empty string for the page that the user came from, or the top page.
   *
   * @get get
   * @type {string}
   */
  this.url_return = "";

  /**
   * The address to which the browser must be redirected to sign in.
   *
   * Empty string if the form of the application signs in itself: the sign-in through `FusionAuth` is switched off
   * for this form, or the business has no page.
   *
   * @get result
   * @type {string}
   */
  this.url_sign_in = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Core_Passport_FusionAuth_SignInUrlModel);

/**
 * @inheritDoc
 */
Core_Passport_FusionAuth_SignInUrlModel.prototype.config=function()
{
  return {"a_field":{"k_business":{"get":{"get":true}},"url_return":{"get":{"get":true}},"url_sign_in":{"get":{"result":true}}}};
};

/**
 * Makes the address of the sign-in on `FusionAuth`.
 *
 * Signs the return URL, so that the sign-in page of `FusionAuth` accepts it, and gives the address of the page that
 * starts the sign-in. The address is empty if the application must show its own sign-in form.
 *
 * @function
 * @name Core_Passport_FusionAuth_SignInUrlModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
