/**
 * Returns the automatic commissions that the Purchase Option gives the staff members.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Promotion_Staff_PromotionStaffListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_promotion";

  /**
   * @typedef {{}} Wl_Promotion_Staff_PromotionStaffListModel_a_staff
   * @property {string} f_rate The rate of the commission: an amount of money when `id_commission_type` is the flat type, a percent of the price when it is the percent type.
   * @property {number} id_commission_type The type of the commission. One of {@link RsCommissionTypeSid} constants.
   * @property {string} k_staff_pay The key of the pay rate.
   * @property {string} text_full_name The full name of the staff member, as plain text.
   * @property {string} text_title The title of the pay rate, as plain text.
   * @property {string} uid_staff The key of the user of the staff member.
   */

  /**
   * The automatic commissions that the Purchase Option gives the staff members: one element for each staff member,
   * sorted by the full name of the staff member, then by the key of the user of the staff member. Empty when the
   * business does not give automatic commissions for the products, and when the Purchase Option gives none.
   *
   * @get result
   * @type {Wl_Promotion_Staff_PromotionStaffListModel_a_staff[]}
   */
  this.a_staff = undefined;

  /**
   * The key of the business.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the Purchase Option. The Purchase Option must belong to the business `k_business`.
   *
   * @get get
   * @type {string}
   */
  this.k_promotion = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Promotion_Staff_PromotionStaffListModel);

/**
 * @inheritDoc
 */
Wl_Promotion_Staff_PromotionStaffListModel.prototype.config=function()
{
  return {"a_field":{"a_staff":{"get":{"result":true}},"k_business":{"get":{"get":true}},"k_promotion":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Promotion_Staff_PromotionStaffListModel.instanceGet
 * @param {string} k_business The key of the business.
 * @param {string} k_promotion The key of the Purchase Option. The Purchase Option must belong to the business `k_business`.
 * @returns {Wl_Promotion_Staff_PromotionStaffListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the automatic commissions that the Purchase Option gives the staff members.
 *
 * The result has the same staff members and commissions that the page of the Purchase Option shows: the active
 * staff members whose commission is for the online store. The caller must be a staff member of the business with
 * the privilege to modify the commission rates of the products and the privilege to manage the Purchase Option
 * (for a Daily Deal, the privilege of the Daily Deals). The list is empty when the business does not give automatic
 * commissions for the products. Nothing is saved.
 *
 * @function
 * @name Wl_Promotion_Staff_PromotionStaffListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
