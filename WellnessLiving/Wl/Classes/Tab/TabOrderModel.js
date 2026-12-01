/**
 * Sets the order of the Book Now tabs of a business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Classes_Tab_TabOrderModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Classes_Tab_TabOrderModel_a_tab
   * @property {number} id_class_tab The system tab. One of {@link Wl_Classes_Tab_TabSid} constants. `null` for a custom tab: the value is not read when `k_class_tab` is not empty.
   * @property {?string} k_class_tab The key of the custom tab. `null` for a system tab.
   */

  /**
   * The tabs in their new order: the first one is shown first.
   *
   * The tabs of the business that are not in the list are shown after the listed ones. An empty list removes the
   * saved order, and the tabs are shown in the default order.
   *
   * Each element has the next structure:
   *
   * @post post,result
   * @type {Wl_Classes_Tab_TabOrderModel_a_tab[]}
   */
  this.a_tab = undefined;

  /**
   * The business key.
   *
   * @post get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Classes_Tab_TabOrderModel);

/**
 * @inheritDoc
 */
Wl_Classes_Tab_TabOrderModel.prototype.config=function()
{
  return {"a_field":{"a_tab":{"post":{"post":true,"result":true}},"k_business":{"post":{"get":true}}}};
};

/**
 * Sets the order of the Book Now tabs of a business.
 *
 * The list replaces the whole saved order of the business: the tabs that are not in the list are shown after the
 * listed ones, and an empty list returns the default order. Every custom tab of the list must be a tab of the
 * business, a hidden one too. The user needs the privilege to edit the design of the business
 * . The result is the saved order.
 *
 * @function
 * @name Wl_Classes_Tab_TabOrderModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
