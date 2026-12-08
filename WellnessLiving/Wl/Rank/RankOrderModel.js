/**
 * Saves the new order of the active belts of a category.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Rank_RankOrderModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * The keys of all the active belts of the category, in their new order.
   *
   * @post post
   * @type {string[]}
   */
  this.a_rank = undefined;

  /**
   * Business key.
   *
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the category of the belts.
   *
   * @post get
   * @type {string}
   */
  this.k_rank_category = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Rank_RankOrderModel);

/**
 * @inheritDoc
 */
Wl_Rank_RankOrderModel.prototype.config=function()
{
  return {"a_field":{"a_rank":{"post":{"post":true}},"k_business":{"post":{"get":true}},"k_rank_category":{"post":{"get":true}}}};
};

/**
 * Saves the new order of the active belts of a category.
 *
 * `a_rank` must hold every active belt of the category, and nothing else. The error `data-wrong` means an empty
 * list or category, `category-wrong` means a category that is not of the business, and `data-outdated` means a
 * list that is not the list of the active belts of the category: the client shows an old list and must load it
 * again.
 *
 * @function
 * @name Wl_Rank_RankOrderModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
