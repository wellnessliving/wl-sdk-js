/**
 * Returns the online waiver of a business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Business_Waiver_WaiverSettingModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * Number of the current signed waivers of the business: the waivers that the clients signed for the saved text.
   * A new text makes them old, and then the clients sign the waiver again.
   *
   * `0` if no client signed the saved text. `0` also for a franchisee whose franchisor makes the clients sign one
   * waiver across all the locations: the signatures belong to the franchisor, and the franchisee can not change the
   * text, so no change of its own makes a client sign again.
   *
   * @get result
   * @post result
   * @type {number}
   */
  this.i_agree_current = undefined;

  /**
   * Age up to which a client may sign the waiver on behalf of a minor linked to the account, from 1 to 120 years.
   *
   * In a POST request: the new age. `null` if it is not sent: the age is kept.
   *
   * In the result: the saved age. `18` if the business has not set one.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_contract_minor_age = null;

  /**
   * Whether the waiver is on: the clients sign it upon registration, or only when they book a service (see
   * {@link Wl_Business_Waiver_WaiverSettingModel.is_contract_book_only}).
   *
   * In a POST request: `true` to turn the waiver on, `false` to turn it off. `false` turns off
   * {@link Wl_Business_Waiver_WaiverSettingModel.is_contract_book_only} as well, and is refused when
   * {@link Wl_Business_Waiver_WaiverSettingModel.is_contract_book_only} is sent as `true`. `null` if it is not sent: the waiver stays
   * on or off, except that {@link Wl_Business_Waiver_WaiverSettingModel.is_contract_book_only} sent as `true` turns it on.
   *
   * In the result: `true` if the waiver is on, `false` if it is off.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_contract = null;

  /**
   * Whether the clients sign the waiver only when they book a service, and not upon registration.
   *
   * In a POST request: `true` to make the clients sign the waiver only when they book a service; it turns the waiver
   * on as well. `false` to make them sign it upon registration while the waiver is on. `null` if it is not sent: the
   * value is kept, except that {@link Wl_Business_Waiver_WaiverSettingModel.is_contract} sent as `false` turns it off.
   *
   * In the result: `true` if the clients sign the waiver only when they book a service. `false` if they sign it
   * upon registration, or if the waiver is off.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_contract_book_only = null;

  /**
   * Whether a client may sign the waiver on behalf of a minor linked to the account, up to the age
   * {@link Wl_Business_Waiver_WaiverSettingModel.i_contract_minor_age}.
   *
   * In a POST request: the new value. `null` if it is not sent: the value is kept.
   *
   * In the result: the saved value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_contract_minor = null;

  /**
   * Key of the business.
   *
   *
   * A franchisee whose franchisor makes the clients sign one waiver across all the locations reads the waiver of the
   * franchisor, and may not save its own.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Text of the waiver in the current language, in the markup of the visual editor.
   *
   * In a POST request: the new text. Its text without the markup may have at most 102400 characters, and may not be
   * empty when the clients sign the waiver upon registration. A new text makes the current signed waivers old: the
   * clients sign the new text. `null` if it is not sent: the text is kept, and the signed waivers stay current.
   *
   * In the result: the saved text. An empty string if the business has no text.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.xml_contract = null;

  /**
   * Instructions shown to the clients with the waiver, in the markup of the visual editor.
   *
   * In a POST request: the new instructions, at most 300 characters. `null` if they are not sent: the instructions
   * are kept.
   *
   * In the result: the saved instructions. An empty string if the business has none.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.xml_description = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Business_Waiver_WaiverSettingModel);

/**
 * @inheritDoc
 */
Wl_Business_Waiver_WaiverSettingModel.prototype.config=function()
{
  return {"a_field":{"i_agree_current":{"get":{"result":true},"post":{"result":true}},"i_contract_minor_age":{"get":{"result":true},"post":{"post":true,"result":true}},"is_contract":{"get":{"result":true},"post":{"post":true,"result":true}},"is_contract_book_only":{"get":{"result":true},"post":{"post":true,"result":true}},"is_contract_minor":{"get":{"result":true},"post":{"post":true,"result":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"xml_contract":{"get":{"result":true},"post":{"post":true,"result":true}},"xml_description":{"get":{"result":true},"post":{"post":true,"result":true}}}};
};

/**
 * @function
 * @name Wl_Business_Waiver_WaiverSettingModel.instanceGet
 * @param {string} k_business Key of the business. A franchisee whose franchisor makes the clients sign one waiver across all the locations reads the waiver of the franchisor, and may not save its own.
 * @returns {Wl_Business_Waiver_WaiverSettingModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the online waiver of a business.
 *
 * Returns the rules of signing the waiver, its text in the current language, the instructions shown with it, and
 * the number of the clients who signed the saved text. A franchisee whose franchisor makes the clients sign one
 * waiver across all the locations gets the waiver of the franchisor, without the number of the signed waivers.
 *
 * @function
 * @name Wl_Business_Waiver_WaiverSettingModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves the online waiver of a business.
 *
 * Saves only the fields that are sent: a field that is not sent keeps its value. Nothing is saved if a sent field
 * is invalid. A new text of the waiver makes the current signed waivers old, so that the clients sign the new
 * text; the same text, or a text that is not sent, keeps them. Returns the saved values, as the GET request does.
 *
 * @function
 * @name Wl_Business_Waiver_WaiverSettingModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
