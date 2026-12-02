/**
 * Deletes a client type with its discounts.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Login_Type_Edit_LoginTypeEditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_login_type";

  /**
   * @typedef {{}} Wl_Login_Type_Edit_LoginTypeEditModel_a_discount
   * @property {string} f_discount Value of the discount: a percent, more than `0` and not more than `100`, if `is_percent` is `true`; an amount of money, more than `0`, otherwise.
   * @property {number} id_login_type_discount Category of purchases that the discount applies to. One of {@link Wl_Login_Type_Discount_DiscountSid} constants.
   * @property {boolean} is_percent `true` if `f_discount` is a percent, `false` if it is an amount of money.
   * @property {string} k_id Key of the item of the category that the discount applies to. `0` applies the discount to all the items of the category.
   */

  /**
   * Discounts that the clients of the type get.
   *
   * Every element has the following structure: 
   *
   * In a request of `put()`, `null` (not sent) keeps the stored discounts, and an empty list
   * removes all of them. In a request of `post()`, `null` creates the type without
   * discounts.
   *
   * @get result
   * @post post
   * @put post
   * @type {?Wl_Login_Type_Edit_LoginTypeEditModel_a_discount[]}
   */
  this.a_discount = null;

  /**
   * Kind of the client type.
   *
   * A request of `post()` takes a pass holder type or a member type. The kind of an existing
   * type is never changed.
   *
   * @get result
   * @post post
   * @see Wl_Login_Type_ClientTypeSid
   * @type {number}
   */
  this.id_client_type = 0;

  /**
   * Shape of the icon of the type.
   *
   * Required in a request of `post()`. In a request of `put()`,
   * `null` (not sent) keeps the stored shape.
   *
   * @get result
   * @post post
   * @put post
   * @see Wl_Login_Type_ShapeSid
   * @type {?number}
   */
  this.id_login_type_shape = null;

  /**
   * `true` if the clients of the type see their type in their profile, `false` otherwise.
   *
   * In a request of `put()`, `null` (not sent) keeps the stored value. In a request of
   * `post()`, `null` creates a type that its clients do not see.
   *
   * @get result
   * @post post
   * @put post
   * @type {?boolean}
   */
  this.is_client_visible = null;

  /**
   * `true` if the clients of the type have priority over the other clients when they are promoted from a wait
   * list, `false` otherwise.
   *
   * In a request of `put()`, `null` (not sent) keeps the stored value. In a request of
   * `post()`, `null` creates a type without this priority.
   *
   * @get result
   * @post post
   * @put post
   * @type {?boolean}
   */
  this.is_waitlist = null;

  /**
   * Key of the business of the client type.
   *
   * @delete get
   * @get get
   * @post get
   * @put get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the client type.
   *
   * In a request of `post()`, the result is the key of the created type.
   *
   * @delete get
   * @get get
   * @post result
   * @put get
   * @type {string}
   */
  this.k_login_type = "";

  /**
   * Color of the shape of the icon, a hexadecimal color: `ff8800`.
   *
   * A request may give the color with `#` in front: `#ff8800`. Required in a request of
   * `post()`. In a request of `put()`, `null` (not sent) keeps the
   * stored color.
   *
   * @get result
   * @post post
   * @put post
   * @type {?string}
   */
  this.s_color_background = null;

  /**
   * Color of the letter of the icon, a hexadecimal color: `000000`.
   *
   * A request may give the color with `#` in front: `#000000`. Required in a request of
   * `post()`. In a request of `put()`, `null` (not sent) keeps the
   * stored color.
   *
   * @get result
   * @post post
   * @put post
   * @type {?string}
   */
  this.s_color_foreground = null;

  /**
   * Description of the type, up to 2048 characters.
   *
   * In a request of `put()`, `null` (not sent) keeps the stored description. In a request
   * of `post()`, `null` creates a type without a description.
   *
   * @get result
   * @post post
   * @put post
   * @type {?string}
   */
  this.text_description = null;

  /**
   * Letter in the icon of the type: exactly one character.
   *
   * Required in a request of `post()`. In a request of `put()`,
   * `null` (not sent) keeps the stored letter.
   *
   * @get result
   * @post post
   * @put post
   * @type {?string}
   */
  this.text_letter = null;

  /**
   * Title of the type, from 1 to 256 characters.
   *
   * Required in a request of `post()`. In a request of `put()`,
   * `null` (not sent) keeps the stored title.
   *
   * @get result
   * @post post
   * @put post
   * @type {?string}
   */
  this.text_title = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Login_Type_Edit_LoginTypeEditModel);

/**
 * @inheritDoc
 */
Wl_Login_Type_Edit_LoginTypeEditModel.prototype.config=function()
{
  return {"a_field":{"a_discount":{"get":{"result":true},"post":{"post":true},"put":{"post":true}},"id_client_type":{"get":{"result":true},"post":{"post":true}},"id_login_type_shape":{"get":{"result":true},"post":{"post":true},"put":{"post":true}},"is_client_visible":{"get":{"result":true},"post":{"post":true},"put":{"post":true}},"is_waitlist":{"get":{"result":true},"post":{"post":true},"put":{"post":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true},"put":{"get":true}},"k_login_type":{"delete":{"get":true},"get":{"get":true},"post":{"result":true},"put":{"get":true}},"s_color_background":{"get":{"result":true},"post":{"post":true},"put":{"post":true}},"s_color_foreground":{"get":{"result":true},"post":{"post":true},"put":{"post":true}},"text_description":{"get":{"result":true},"post":{"post":true},"put":{"post":true}},"text_letter":{"get":{"result":true},"post":{"post":true},"put":{"post":true}},"text_title":{"get":{"result":true},"post":{"post":true},"put":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Login_Type_Edit_LoginTypeEditModel.instanceGet
 * @param {string} k_business Key of the business of the client type.
 * @param {string} k_login_type Key of the client type. In a request of `post()`, the result is the key of the created type.
 * @returns {Wl_Login_Type_Edit_LoginTypeEditModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Deletes a client type with its discounts.
 *
 * A system type is not deleted, and neither is a type that is set to a client.
 *
 * @function
 * @name Wl_Login_Type_Edit_LoginTypeEditModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Gets a client type.
 *
 * Returns the title, the description, the icon, the flags and the discounts of the type. The answer can be sent
 * back to `put()` as it is.
 *
 * @function
 * @name Wl_Login_Type_Edit_LoginTypeEditModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Creates a client type.
 *
 * Creates a pass holder type or a member type with the given title, description, icon, flags and discounts. The
 * title, the letter, the shape and the colors of the icon are required. The new type is shown at the top of the
 * list of the types of its kind. Returns the key of the new type.
 *
 * @function
 * @name Wl_Login_Type_Edit_LoginTypeEditModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */

/**
 * Changes a client type.
 *
 * Changes the fields that the request gives, and keeps the stored values of the fields that it does not give. The
 * discounts are replaced only when the request gives them. The kind of the type is not changed. System types may
 * be changed too.
 *
 * @function
 * @name Wl_Login_Type_Edit_LoginTypeEditModel.put
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.put()
 */
