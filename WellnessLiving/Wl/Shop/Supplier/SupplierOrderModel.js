/**
 * Saves the order of the suppliers that the person sees.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Shop_Supplier_SupplierOrderModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * The keys of the suppliers that the person sees, in the order they made. 
   *
   * The suppliers named here take the places that they hold in the order of the business among themselves: the
   * first of the list takes the first of these places, the second takes the second, and so on. The suppliers that are
   * not named, such as the ones that a filter hides, keep their places. When the filter is off, the list shows the
   * named suppliers in the order they were sent, among the others, who stand where they stood. A supplier that has
   * no place yet gets one. A key can be named once. A list of at most one supplier changes nothing.
   *
   * Every item must have the form of a key: digits only, the first one not a zero.
   *
   * @post post
   * @type {string[]}
   */
  this.a_shop_supplier = undefined;

  /**
   * The key of the business that the suppliers belong to.
   *
   * @post get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Shop_Supplier_SupplierOrderModel);

/**
 * @inheritDoc
 */
Wl_Shop_Supplier_SupplierOrderModel.prototype.config=function()
{
  return {"a_field":{"a_shop_supplier":{"post":{"post":true}},"k_business":{"post":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Shop_Supplier_SupplierOrderModel.instanceGet
 * @param {string} k_business The key of the business that the suppliers belong to.
 * @returns {Wl_Shop_Supplier_SupplierOrderModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Saves the order of the suppliers that the person sees.
 *
 * Moves the suppliers that are named in {@link Wl_Shop_Supplier_SupplierOrderModel.a_shop_supplier} among the places that they hold,
 * as the field describes, and keeps every other supplier of the business where it stands. Nothing is saved when any
 * key is refused.
 *
 * @function
 * @name Wl_Shop_Supplier_SupplierOrderModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
