/**
 * Sets the order of the client types of one kind.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Login_Type_LoginTypeOrderModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * Keys of all the client types of the kind {@link Wl_Login_Type_LoginTypeOrderModel.id_client_type} that take part in the order,
   * in the new order: the first key is shown at the top of the list.
   *
   * @post post
   * @type {string[]}
   */
  this.a_order = undefined;

  /**
   * Kind of the client types to order: pass holder types or member types.
   *
   * @post post
   * @see Wl_Login_Type_ClientTypeSid
   * @type {number}
   */
  this.id_client_type = 0;

  /**
   * `true` to move the client type one step up in the list, `false` to move it one step down.
   *
   * @put post
   * @type {boolean}
   */
  this.is_up = false;

  /**
   * Key of the business of the client types.
   *
   * @post post
   * @put post
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the client type to move.
   *
   * @put post
   * @type {string}
   */
  this.k_login_type = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Login_Type_LoginTypeOrderModel);

/**
 * @inheritDoc
 */
Wl_Login_Type_LoginTypeOrderModel.prototype.config=function()
{
  return {"a_field":{"a_order":{"post":{"post":true}},"id_client_type":{"post":{"post":true}},"is_up":{"put":{"post":true}},"k_business":{"post":{"post":true},"put":{"post":true}},"k_login_type":{"put":{"post":true}}}};
};

/**
 * Sets the order of the client types of one kind.
 *
 * Takes the keys of all the client types of the kind that take part in the order, in the new order: the first key
 * is shown at the top of the list. The list must hold every such type of the business and nothing else.
 *
 * @function
 * @name Wl_Login_Type_LoginTypeOrderModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */

/**
 * Moves a client type one step up or down.
 *
 * Swaps the place of the client type with the type next to it in the list of the types of its kind. The predefined
 * types other than the active one can not be moved.
 *
 * @function
 * @name Wl_Login_Type_LoginTypeOrderModel.put
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.put()
 */
