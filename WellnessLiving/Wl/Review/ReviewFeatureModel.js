/**
 * Updates the featured status of the given review for the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Review_ReviewFeatureModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * Determines if the review is featured.
   *
   * @post post
   * @type {boolean}
   */
  this.is_featured = true;

  /**
   * The business key.
   *
   * @post post
   * @type {string}
   */
  this.k_business = "";

  /**
   * The review key.
   *
   * @post post
   * @type {string}
   */
  this.k_review = "";

  /**
   * Key of the review that was featured before this call and is not featured now.
   *
   * Empty string if no review of the business was featured before, if it is the review of this call, or if the call
   * stops featuring.
   *
   * @post result
   * @type {string}
   */
  this.k_review_replace = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Review_ReviewFeatureModel);

/**
 * @inheritDoc
 */
Wl_Review_ReviewFeatureModel.prototype.config=function()
{
  return {"a_field":{"is_featured":{"post":{"post":true}},"k_business":{"post":{"post":true}},"k_review":{"post":{"post":true}},"k_review_replace":{"post":{"result":true}}}};
};

/**
 * Updates the featured status of the given review for the business.
 *
 * If featuring the review, unfeatures the currently featured review of the business and marks the specified
 * review as featured; if unfeaturing, clears the featured flag of the given review alone. Only a published review
 * can be featured, besides the one that is featured already, for which nothing is written. The current user must
 * have the privilege to manage client reviews and access to the location of the review.
 *
 * A business has one featured review, not a location: a staff member who may manage the reviews of one location
 * alone replaces the featured review of another location as well and gets its key in
 * {@link Wl_Review_ReviewFeatureModel.k_review_replace} (Titov, 2026-12-08).
 *
 * @function
 * @name Wl_Review_ReviewFeatureModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
