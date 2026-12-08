/**
 * Creates or edits a belt.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Rank_RankElementModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Rank_RankElementModel_a_condition
   * @property {string[]} a_class The keys of the classes to visit. Empty or absent means any class.
   * @property {number} i_visit The number of the visits to the classes. A whole positive number, not more than 65535.
   * @property {?string} k_rank_group The key of a stored condition of this belt, to change it. Empty, `null` or absent for a new condition.
   */

  /**
   * The visit conditions of the belt: the belt requires the visits of these conditions when `is_class_attend` is
   * `true`. Each element is an array with the following information:
   *
   *
   *
   * The stored conditions that the list does not hold are deleted. `null` if the request does not send this field:
   * an edit keeps the stored conditions, and a create saves no conditions.
   *
   * @post post
   * @type {?Wl_Rank_RankElementModel_a_condition[]}
   */
  this.a_condition = null;

  /**
   * The number of the periods that a client must hold the previous belt to get this belt. Used when `is_duration` is
   * `true`. A whole positive number, not more than 2147483647, whatever `is_duration` is.
   *
   * `null` if the request does not send this field: an edit keeps the stored number, and a create saves `1`.
   *
   * @post post
   * @type {?number}
   */
  this.i_duration = null;

  /**
   * The period of `i_duration`.
   *
   * `null` if the request does not send this field: an edit keeps the stored period, and a create saves days.
   *
   * @post post
   * @see ADurationSid
   * @type {?number}
   */
  this.id_duration = null;

  /**
   * `true` if the belt is active, `false` otherwise.
   *
   * `null` if the request does not send this field: an edit keeps the stored value, and a create makes an active
   * belt.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_active = null;

  /**
   * `true` if the belt requires the visits of `a_condition`, `false` otherwise.
   *
   * `null` if the request does not send this field: an edit keeps the stored value, and a create saves `false`.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_class_attend = null;

  /**
   * `true` if the belt requires the time of `i_duration` and `id_duration`, `false` otherwise.
   *
   * `null` if the request does not send this field: an edit keeps the stored value, and a create saves `false`.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_duration = null;

  /**
   * Business key.
   *
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The belt key.
   *
   * The belt to edit, or `''` to create a belt; the key of the saved belt is returned.
   *
   * @post get,result
   * @type {string}
   */
  this.k_rank = "";

  /**
   * The key of the category of the belt.
   *
   * Required to create a belt. The category of a belt does not change: an edit may send the category of the belt or
   * `''`.
   *
   * @post get
   * @type {string}
   */
  this.k_rank_category = "";

  /**
   * Command for the image of the belt.
   *
   * `delete` removes the image. `upload` with the parameters of the crop saves the image that was uploaded before by
   * {@link Core_Drive_ImageUpload_ImageUploadTemporaryModel}, with `s_class`=`RsRankLogo` and `k_id` equal to the key of the belt, or `new`
   * for a new belt, in the same session. The parameters are the left offset, the top offset, the width, the height
   * and the angle of the rotation, separated by spaces, for example `upload 0 0 300 300 0`.
   *
   * `''` keeps the image that the belt has. At most 255 bytes.
   *
   * @post post
   * @type {string}
   */
  this.s_command = "";

  /**
   * The description of the belt, at most 10240 characters. `''` removes the description.
   *
   * `null` if the request does not send this field: an edit keeps the stored description, and a create saves no
   * description.
   *
   * @post post
   * @type {?string}
   */
  this.text_description = null;

  /**
   * The name of the belt, at most 255 bytes.
   *
   * Required to create a belt. `null` if the request does not send this field: an edit keeps the stored name.
   *
   * @post post
   * @type {?string}
   */
  this.text_rank = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Rank_RankElementModel);

/**
 * @inheritDoc
 */
Wl_Rank_RankElementModel.prototype.config=function()
{
  return {"a_field":{"a_condition":{"post":{"post":true}},"i_duration":{"post":{"post":true}},"id_duration":{"post":{"post":true}},"is_active":{"post":{"post":true}},"is_class_attend":{"post":{"post":true}},"is_duration":{"post":{"post":true}},"k_business":{"post":{"get":true}},"k_rank":{"post":{"get":true,"result":true}},"k_rank_category":{"post":{"get":true}},"s_command":{"post":{"post":true}},"text_description":{"post":{"post":true}},"text_rank":{"post":{"post":true}}}};
};

/**
 * Creates or edits a belt.
 *
 * Creates a belt in the category `k_rank_category` when `k_rank` is empty, and edits the belt `k_rank`
 * otherwise. An edit changes only the fields that the request sends. The name and the description are saved in
 * the language of the user. Returns the key of the saved belt.
 *
 * @function
 * @name Wl_Rank_RankElementModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
