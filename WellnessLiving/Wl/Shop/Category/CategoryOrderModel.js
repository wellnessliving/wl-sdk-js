/**
 * Sets the order of the store categories.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Shop_Category_CategoryOrderModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * Keys of the store categories of the business in the new order, the first category first.
   *
   * @post post
   * @type {string[]}
   */
  this.a_shop_category = undefined;

  /**
   * Key of the business whose store categories are ordered.
   *
   * @post get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Shop_Category_CategoryOrderModel);

/**
 * @inheritDoc
 */
Wl_Shop_Category_CategoryOrderModel.prototype.config=function()
{
  return {"a_field":{"a_shop_category":{"post":{"post":true}},"k_business":{"post":{"get":true}}}};
};

/**
 * Sets the order of the store categories.
 *
 * The given categories come first, in the given order. The categories of the business that are not given, the
 * inactive ones among them, follow in their current order, so a list of all the categories sets the whole order and
 * a shorter list moves the given categories to the top. The system "Unassigned" category is not ordered: it is
 * always the last one, and it has no key to give.
 *
 * @function
 * @name Wl_Shop_Category_CategoryOrderModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
