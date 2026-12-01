/**
 * Reset customisation form of client application.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Skin_Application_SkinModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * Values of the skin elements to save.
   *
   * A key is the name of a skin value and the name of its element, separated by `/`:
   * `general-header-background/color`. A value is the new value of that element, a string. The elements that are
   * not given keep their values. 
   *
   * Images are not accepted here: they are uploaded by their own APIs. The values of the sign-in screen (`login-*`)
   * and the URLs of the application in the stores (`published-achieve-*`) may be changed by a `WellnessLiving`
   * administrator only.
   *
   * @post post
   * @type {*[]}
   */
  this.a_field = undefined;

  /**
   * Skin information.
   *
   * For a save, the skin of the business just saved.
   *
   * @get result
   * @post result
   * @type {*[]}
   */
  this.a_skin = undefined;

  /**
   * Determines current business account contains amount for the application customisation.
   *
   * @get result
   * @post result
   * @type {boolean}
   */
  this.has_pay = undefined;

  /**
   * Whether customization billing is confirmed.
   *
   * `true` to finish the reset or the save even if customization fee will be billed.
   * `false` if customization fee should be required for confirmation.
   *
   * @delete get
   * @post get
   * @type {boolean}
   */
  this.is_billing_confirm = false;

  /**
   * The business key.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Name of the link to default application skin.
   *
   * @delete result
   * @get result
   * @post result
   * @type {string}
   */
  this.s_link = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Skin_Application_SkinModel);

/**
 * @inheritDoc
 */
Wl_Skin_Application_SkinModel.prototype.config=function()
{
  return {"a_field":{"a_field":{"post":{"post":true}},"a_skin":{"get":{"result":true},"post":{"result":true}},"has_pay":{"get":{"result":true},"post":{"result":true}},"is_billing_confirm":{"delete":{"get":true},"post":{"get":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"s_link":{"delete":{"result":true},"get":{"result":true},"post":{"result":true}}}};
};

/**
 * @function
 * @name Wl_Skin_Application_SkinModel.instanceGet
 * @param {string} k_business The business key.
 * @returns {Wl_Skin_Application_SkinModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Reset customisation form of client application.
 *
 * Resets the Achieve app customization skin to default values for the given business.
 * If billing is required for the reset, a confirmation flag must be provided, and a
 * customization fee may be scheduled.
 *
 * @function
 * @name Wl_Skin_Application_SkinModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Returns the application customisation skin data for the given business.
 *
 * Returns the full set of White Label Achieve app customization settings (colors, logos, fonts,
 * and other branding options) for the given business, along with a flag indicating whether
 * the business account has an active paid customization subscription.
 *
 * @function
 * @name Wl_Skin_Application_SkinModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves the given values of the client application skin of the business.
 *
 * Changes the given elements of the White Label Achieve app customization of the business and keeps the other
 * elements as they are. The answer is the answer of `get()`, except that {@link Wl_Skin_Application_SkinModel.a_skin}
 * is the skin of the business just saved.
 *
 * The values of the sign-in screen and the URLs of the application in the stores may be changed by a
 * `WellnessLiving` administrator only. Images are not saved here: they are uploaded by their own APIs.
 *
 * Where the business has a White Label plan and the URLs of its application in both stores are set, a change of
 * the name, the icon or the splash screen of the application bills the customization fee. Such a change is refused
 * unless {@link Wl_Skin_Application_SkinModel.is_billing_confirm} is `true`; the error names the fee.
 *
 * @function
 * @name Wl_Skin_Application_SkinModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
