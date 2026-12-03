/**
 * Gets the editable values of a widget skin of the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Skin_Edit_SkinEditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_skin";

  /**
   * The values of the skin elements.
   *
   * A key is the name of a skin value and the name of its element, separated by `/`: `filter-show/show_combo`. A
   * value is the value of that element, a string.
   *
   * The result of `get()` lists every element of the skin with its stored value. To save, send
   * only the elements to change: the elements that are not sent keep their values. `null` on
   * `post()` means that no element is changed.
   *
   * @get result
   * @post post
   * @type {?{}}
   */
  this.a_field = null;

  /**
   * Type of the skin. One of {@link RsSkinSid} constants.
   *
   * `null` until `get()` fills it.
   *
   * @get result
   * @see RsSkinSid
   * @type {number}
   */
  this.id_skin = undefined;

  /**
   * Whether the redirect after the form is made in the same tab: `true` in the same tab, `false` in a new one.
   *
   * Only for a skin that redirects after the form, the skin of the lead capture widget. `null` on
   * `post()` keeps the stored value.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_redirect_self = null;

  /**
   * Key of the business of the skin.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the location of the skin. The location belongs to the business of the skin.
   *
   *
   *
   * In the result of `get()` `null` means that the skin has no location. On
   * `post()` `null` keeps the stored location, and an empty string takes the location away. Not
   * for the skin of the lead capture widget.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.k_location = null;

  /**
   * Key of the skin.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_skin = "";

  /**
   * Custom LESS of the skin. At most 131072 bytes, and `@import` is not allowed.
   *
   * Only for a skin whose LESS may be edited. `null` on `post()` keeps the stored LESS.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.s_less = null;

  /**
   * Name of the skin. Not blank, at most 32 characters.
   *
   * Only for a skin whose name may be edited. `null` on `post()` keeps the stored name.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.s_skin = null;

  /**
   * Thank-you text shown after the form.
   *
   * Only for a skin with a thank-you text, the skin of the lead capture widget. A blank text is the default text.
   * A text longer than the limit of the skin, 250 characters for the lead capture widget, is refused when the skin
   * does not redirect, and is not kept when it does. At most 65535 characters are accepted. An empty string in the
   * result of `get()` means the default text. `null` on `post()` keeps the
   * stored text.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_confirmation = null;

  /**
   * URL of the redirect after the form, at most 65535 characters. An empty string for no redirect.
   *
   * Only for a skin that redirects after the form, the skin of the lead capture widget. `null` on
   * `post()` keeps the stored URL.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.url_redirect = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Skin_Edit_SkinEditModel);

/**
 * @inheritDoc
 */
Wl_Skin_Edit_SkinEditModel.prototype.config=function()
{
  return {"a_field":{"a_field":{"get":{"result":true},"post":{"post":true}},"id_skin":{"get":{"result":true}},"is_redirect_self":{"get":{"result":true},"post":{"post":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"k_location":{"get":{"result":true},"post":{"post":true}},"k_skin":{"get":{"get":true},"post":{"get":true}},"s_less":{"get":{"result":true},"post":{"post":true}},"s_skin":{"get":{"result":true},"post":{"post":true}},"text_confirmation":{"get":{"result":true},"post":{"post":true}},"url_redirect":{"get":{"result":true},"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Skin_Edit_SkinEditModel.instanceGet
 * @param {string} k_business Key of the business of the skin.
 * @param {string} k_skin Key of the skin.
 * @returns {Wl_Skin_Edit_SkinEditModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Gets the editable values of a widget skin of the business.
 *
 * Returns the type of the skin, every element of the skin with its stored value under the key that
 * `post()` takes, and the stored name, custom LESS, location, redirect and thank-you text. The
 * staff members who may view or edit the widgets of the business have access.
 *
 * @function
 * @name Wl_Skin_Edit_SkinEditModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves a widget skin of the business.
 *
 * Saves the sent values of the skin elements and the sent name, custom LESS, location, redirect and thank-you
 * text. Everything that is not sent keeps its stored value. A value that the type of the skin does not have is
 * refused. Fires the effects of the skin editor of the back office, and logs the change. The staff members who may
 * edit the widgets of the business have access.
 *
 * @function
 * @name Wl_Skin_Edit_SkinEditModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
