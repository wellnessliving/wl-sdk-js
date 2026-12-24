/**
 * Deletes a review.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Review_ReviewList_ReviewElementModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_review,uid";

  /**
   * @typedef {{}} Wl_Review_ReviewList_ReviewElementModel_a_review_a_review_staff
   * @property {string} text_staff The name of the staff member. Empty if the staff member no longer exists.
   * @property {string} uid_staff Key of the user of the staff member.
   */

  /**
   * @typedef {{}} Wl_Review_ReviewList_ReviewElementModel_a_review
   * @property {Wl_Review_ReviewList_ReviewElementModel_a_review_a_review_staff} a_review_staff The staff members of the visit whom the review is about, sorted by name. Empty for a review of a location. A staff member of the business or an admin of the project gets the full names, anybody else the names as the business shows the staff members to the clients. Each element:
   * @property {string} dt_add Date when review was added by user.
   * @property {number} f_rate Review rate.
   * @property {number} id_mode The source the review was written from. One of {@link Wl_Mode_ModeSid} constants. {@link Wl_Mode_ModeSid} for a review written before the source of a review was saved.
   * @property {?number} id_review_status Status of the Review. One of {@link RsReviewStatusSid} constants.
   * @property {boolean} is_featured If `true`, the review is featured. Otherwise, this will be `false`.
   * @property {boolean} is_verify `true` if review is verified, `false` otherwise.
   * @property {?string} k_class The class or the event of the visit of the review.  `null` if the review is not of a class or an event.
   * @property {?string} k_service The appointment service of the visit of the review.  `null` if the review is not of an appointment service.
   * @property {string} text_business_name Business name
   * @property {string} text_firstname Client's first name who added review.
   * @property {string} text_lastname Client's last name who added review.
   * @property {string} text_reply Staff reply. Can be empty.
   * @property {string} text_response Word "response".
   * @property {string} text_review Review text.
   * @property {string} text_service The title of the class, the event or the appointment service of the review. Empty if the review has none.
   * @property {string} uid User key.
   * @property {string} url_logo User logo.
   */

  /**
   * Review data:
   *
   * @get result
   * @type {Wl_Review_ReviewList_ReviewElementModel_a_review}
   */
  this.a_review = undefined;

  /**
   * The key of the business to which the review belongs.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The review key.
   *
   * @delete get
   * @get get
   * @type {string}
   */
  this.k_review = "";

  /**
   * The user key.
   *
   * May be empty in the case of a guest.
   *
   * @get get
   * @type {string}
   */
  this.uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Review_ReviewList_ReviewElementModel);

/**
 * @inheritDoc
 */
Wl_Review_ReviewList_ReviewElementModel.prototype.config=function()
{
  return {"a_field":{"a_review":{"get":{"result":true}},"k_business":{"get":{"get":true}},"k_review":{"delete":{"get":true},"get":{"get":true}},"uid":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Review_ReviewList_ReviewElementModel.instanceGet
 * @param {string} k_business The key of the business to which the review belongs.
 * @param {string} k_review The review key.
 * @param {string} uid The user key. May be empty in the case of a guest.
 * @returns {Wl_Review_ReviewList_ReviewElementModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Deletes a review.
 *
 * Checks that the caller has the required permission, removes the review, and recomputes the best reviews
 * for the associated business location.
 *
 * @function
 * @name Wl_Review_ReviewList_ReviewElementModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Retrieves information about review item.
 *
 * Returns the review rating, text, date, author information, reply, and featured status for the specified review.
 *
 * @function
 * @name Wl_Review_ReviewList_ReviewElementModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
