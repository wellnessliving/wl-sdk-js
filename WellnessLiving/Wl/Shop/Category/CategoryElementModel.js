/**
 * Removes a store category.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Shop_Category_CategoryElementModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * Keys of the classes and the events that were in the removed category. With a substitute category they are in
   * that category now, without it they are not in the removed category any more.
   *
   * @delete result
   * @type {string[]}
   */
  this.a_class = undefined;

  /**
   * Keys of the discount codes that were in the removed category. With a substitute category they are in that
   * category now, without it they are not in the removed category any more.
   *
   * @delete result
   * @type {string[]}
   */
  this.a_coupon = undefined;

  /**
   * The custom order of the items of the category, the first item first. Sent only together with
   * {@link Wl_Shop_Category_CategoryElementModel.id_sort} equal to {@link Wl_Shop_Category_ShopCategorySortSid}, and required then.
   *
   * Each element is the key of an item and the ID of its table, joined by a colon: `12345:776`. The tables are
   * `776` for a product, `977` for a discount code, `239` for a Purchase Option and `224` for a class or an event
   * . Every
   * item belongs to the business, an item is given once, and the list holds 256 items at most
   * . The items are not required to be in the category.
   *
   * `null` to keep the current sort of the items.
   *
   * @post post
   * @type {?number[]}
   */
  this.a_order = null;

  /**
   * Keys of the Purchase Options that were in the removed category. With a substitute category they are in that
   * category now, without it they are not in the removed category any more.
   *
   * @delete result
   * @type {string[]}
   */
  this.a_promotion = undefined;

  /**
   * Keys of the products that were in the removed category. With a substitute category they are in that category
   * now, without it they are not in the removed category any more.
   *
   * @delete result
   * @type {string[]}
   */
  this.a_shop_product = undefined;

  /**
   * The direction of the sort of the items of the category.
   *
   * Required with every {@link Wl_Shop_Category_CategoryElementModel.id_sort} except the custom sort, where it may be sent or not and
   * is kept as sent. Sent only together with {@link Wl_Shop_Category_CategoryElementModel.id_sort}.
   *
   * `null` to keep the current sort of the items.
   *
   * @post post
   * @see Core_Sid_SortOrderSid
   * @type {?number}
   */
  this.id_order = null;

  /**
   * How the items of the category are sorted.
   *
   * The custom sort needs {@link Wl_Shop_Category_CategoryElementModel.a_order}, the other sorts need
   * {@link Wl_Shop_Category_CategoryElementModel.id_order}.
   *
   * `null` to keep the current sort of the items.
   *
   * @post post
   * @see Wl_Shop_Category_ShopCategorySortSid
   * @type {?number}
   */
  this.id_sort = null;

  /**
   * Whether the category is selected by default when a client opens the store.
   *
   * `null` to keep the current value.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_default = null;

  /**
   * `true` to edit the system "Unassigned" category, the one that holds the items without a category. It has no key,
   * so {@link Wl_Shop_Category_CategoryElementModel.k_shop_category} is not sent then, and only its default flag and its sort may be
   * changed. `false` to edit the category of {@link Wl_Shop_Category_CategoryElementModel.k_shop_category}.
   *
   * @post get
   * @type {boolean}
   */
  this.is_unassigned = false;

  /**
   * Key of the business that the category belongs to.
   *
   * @delete get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the category to edit or to remove. The result of an edit repeats it. 
   *
   * `null` when the system "Unassigned" category is edited ({@link Wl_Shop_Category_CategoryElementModel.is_unassigned}).
   *
   * @delete get
   * @post get,result
   * @type {?string}
   */
  this.k_shop_category = null;

  /**
   * Key of the category to move the items of the removed category to. An item that is in both categories stays in
   * this one. 
   *
   * `null` to move nothing: the items are then only taken out of the removed category.
   *
   * @delete get
   * @type {?string}
   */
  this.k_shop_category_substitute = null;

  /**
   * New description of the category in the language of the user, 10240 characters at most. An empty string clears
   * the description.
   *
   * `null` to keep the current description.
   *
   * @post post
   * @type {?string}
   */
  this.text_description = null;

  /**
   * New title of the category in the language of the user, 100 characters at most. Leading and trailing spaces are
   * removed, and the title may not be empty.
   *
   * `null` to keep the current title.
   *
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Shop_Category_CategoryElementModel);

/**
 * @inheritDoc
 */
Wl_Shop_Category_CategoryElementModel.prototype.config=function()
{
  return {"a_field":{"a_class":{"delete":{"result":true}},"a_coupon":{"delete":{"result":true}},"a_order":{"post":{"post":true}},"a_promotion":{"delete":{"result":true}},"a_shop_product":{"delete":{"result":true}},"id_order":{"post":{"post":true}},"id_sort":{"post":{"post":true}},"is_default":{"post":{"post":true}},"is_unassigned":{"post":{"get":true}},"k_business":{"delete":{"get":true},"post":{"get":true}},"k_shop_category":{"delete":{"get":true},"post":{"get":true,"result":true}},"k_shop_category_substitute":{"delete":{"get":true}},"text_description":{"post":{"post":true}},"text_title":{"post":{"post":true}}}};
};

/**
 * Removes a store category.
 *
 * With a substitute category, the products, the discount codes, the Purchase Options and the classes of the
 * removed category are moved to it. Without it, they are only taken out of the removed category. In both cases the
 * result lists the items that were in the removed category. The last category of the business that holds items
 * can not be removed.
 *
 * @function
 * @name Wl_Shop_Category_CategoryElementModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Edits a store category.
 *
 * Changes the title, the description, the default flag and the sort of the items of a category, or the default
 * flag and the sort of the system "Unassigned" category. Only the values that are sent change, the others are kept.
 * The title and the description are those of the language of the user. Every value is checked before anything is
 * saved.
 *
 * @function
 * @name Wl_Shop_Category_CategoryElementModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
