/**
 * Flags the review or removes its flag.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Review_ReviewFlagModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * Whether the review is flagged.
   *
   * `true` to flag the review, `false` to remove the flag.
   *
   * @post post
   * @type {boolean}
   */
  this.is_flag = true;

  /**
   * Key of the business to which the review belongs.
   *
   * @post post
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the review.
   *
   * @post post
   * @type {string}
   */
  this.k_review = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Review_ReviewFlagModel);

/**
 * @inheritDoc
 */
Wl_Review_ReviewFlagModel.prototype.config=function()
{
  return {"a_field":{"is_flag":{"post":{"post":true}},"k_business":{"post":{"post":true}},"k_review":{"post":{"post":true}}}};
};

/**
 * Flags the review or removes its flag.
 *
 * The current user must have the privilege to flag reviews and access to the location of the review.
 *
 * @function
 * @name Wl_Review_ReviewFlagModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
