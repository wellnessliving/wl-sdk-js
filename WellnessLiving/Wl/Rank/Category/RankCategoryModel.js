/**
 * Deletes a belt category.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Rank_Category_RankCategoryModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Rank_Category_RankCategoryModel_a_rank_category_list
   * @property {string} k_rank_category A belt category key.
   * @property {string} text_rank_category Belt category title.
   */

  /**
   * A list of belts categories, keys, and information. Each element is an array with the following information:
   *
   * @get result
   * @type {Wl_Rank_Category_RankCategoryModel_a_rank_category_list[]}
   */
  this.a_rank_category_list = undefined;

  /**
   * @typedef {{}} Wl_Rank_Category_RankCategoryModel_a_rank_delete
   * @property {string} k_rank The belt key.
   * @property {string} text_rank The belt title.
   */

  /**
   * The belts that the delete removed with the category. Each element is an array with the following information:
   *
   * @delete result
   * @type {Wl_Rank_Category_RankCategoryModel_a_rank_delete[]}
   */
  this.a_rank_delete = undefined;

  /**
   * The number of the clients who had a belt of the deleted category. The delete removed these belts of the
   * clients.
   *
   * @delete result
   * @type {number}
   */
  this.i_client_delete = undefined;

  /**
   * Business key.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The belt category key.
   *
   * POST: the category to rename, or `''` to create a category; the key of the saved category is returned.
   * DELETE: the category to delete.
   *
   * @delete get
   * @post get,result
   * @type {string}
   */
  this.k_rank_category = "";

  /**
   * The name of the belt category, at most 1024 bytes.
   *
   * @post post
   * @type {string}
   */
  this.text_rank_category = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Rank_Category_RankCategoryModel);

/**
 * @inheritDoc
 */
Wl_Rank_Category_RankCategoryModel.prototype.config=function()
{
  return {"a_field":{"a_rank_category_list":{"get":{"result":true}},"a_rank_delete":{"delete":{"result":true}},"i_client_delete":{"delete":{"result":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_rank_category":{"delete":{"get":true},"post":{"get":true,"result":true}},"text_rank_category":{"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Rank_Category_RankCategoryModel.instanceGet
 * @param {string} k_business Business key.
 * @returns {Wl_Rank_Category_RankCategoryModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Deletes a belt category.
 *
 * Deletes the category together with all its belts and with the belts of the clients in it. The delete cannot be
 * undone. Returns the deleted belts and the number of the clients who had a belt of the category.
 *
 * @function
 * @name Wl_Rank_Category_RankCategoryModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Gets belts categories list of a business.
 *
 * Returns the key and the title of every belt category of the business, in no particular order.
 *
 * @function
 * @name Wl_Rank_Category_RankCategoryModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Creates or renames a belt category.
 *
 * Creates a category when `k_rank_category` is empty, and renames the given category otherwise. The name is saved
 * in the language of the user. Returns the key of the saved category.
 *
 * @function
 * @name Wl_Rank_Category_RankCategoryModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
