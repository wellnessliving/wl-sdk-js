/**
 * Deletes one prize, or turns off a type of the prizes.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Reward_Prize_PrizeWriteModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Reward_Prize_PrizeWriteModel_a_prize
   * @property {string} f_count The count of the prize: the number of the visits of a free item, of the weeks or the months of a membership, or the amount of a discount, which may have a fraction. `0` if it is not set.
   * @property {number} i_score The points that a client spends to redeem the prize.
   * @property {number} id_commission_type The kind of a discount, one of {@link RsCommissionTypeSid} constants. `null` if it is not set, which a discount takes for a flat amount.
   * @property {number} id_duration The unit of the count of a membership, one of {@link ADurationSid} constants. `null` if it is not set.
   * @property {?number} id_reward_prize The type of the prize, one of {@link RsRewardPrizeSid} constants.
   * @property {?number} id_sale The kind of the items that a discount or a membership applies to, one of {@link RsSaleSid} constants. `null` for any item.
   * @property {number} id_service The service of a free item, one of {@link RsServiceSid} constants. `null` for any service.
   * @property {?string} k_class The class of a free visit of a class. `null` for any class.
   * @property {?string} k_enrollment The event of a free visit of an event. `null` for any event.
   * @property {?string} k_promotion The purchase option that a discount or a membership applies to. `null` for any purchase option of the kind.
   * @property {string} k_reward_prize The key of the prize.
   * @property {?string} k_service The appointment type of a free appointment. `null` for any appointment type.
   * @property {?string} k_shop_product The product of the store that a discount applies to. `null` for any product.
   * @property {string} text_description The description of the prize as plain text, the one that the clients see. An empty string for a membership without a duration.
   * @property {string} text_prize The text of a custom prize. An empty string if it is not set.
   */

  /**
   * The prizes.
   *
   * GET: the active prizes of the business, sorted by the type and then by the key. POST: the prize that was added or
   * changed, or all the prizes of the type that the add turned on again. Each prize:
   *
   * @get result
   * @post result
   * @type {Wl_Reward_Prize_PrizeWriteModel_a_prize[]}
   */
  this.a_prize = undefined;

  /**
   * The count of the prize, or the amount of a discount.
   *
   * A whole number from 1 to 65535: the number of the visits of a free item, or of the weeks or the months of a
   * membership. For a discount, the amount of the discount, flat or in percent by `id_commission_type`, from 1 to
   * 65535 with at most 2 digits after the point. A custom prize does not take it.
   *
   * `null` keeps the saved value; a new prize gets `1`.
   *
   * @post post
   * @type {?string}
   */
  this.f_count = null;

  /**
   * The points that a client spends to redeem the prize, at least 1.
   *
   * Every type of the prizes takes it. `null` keeps the saved value; a new prize gets `100`.
   *
   * @post post
   * @type {?number}
   */
  this.i_score = null;

  /**
   * The kind of a discount: a flat amount or a percent.
   *
   * Only a discount takes it. `null` keeps the saved value; a discount without it is a flat amount.
   *
   * @post post
   * @see RsCommissionTypeSid
   * @type {?number}
   */
  this.id_commission_type = null;

  /**
   * The unit of the count of a membership: a week or a month.
   *
   * Only a membership takes it. `null` keeps the saved value.
   *
   * @post post
   * @see ADurationSid
   * @type {?number}
   */
  this.id_duration = null;

  /**
   * The type of the prizes.
   *
   * POST: the type of the prize to add. Required without `k_reward_prize`, and not sent with it. A type that was
   * turned off before is turned on again with its old prizes instead, and the sent fields are not applied then.
   *
   * DELETE: the type to turn off, with all its prizes. Its prizes keep their settings, and POST of the same type
   * turns them on again. `null` to delete one prize by `k_reward_prize` instead. Exactly one of the two is sent.
   *
   * The type {@link RsRewardPrizeSid} is refused.
   *
   * @delete get
   * @post get
   * @see RsRewardPrizeSid
   * @type {?number}
   */
  this.id_reward_prize = null;

  /**
   * The kind of the items that a discount or a membership applies to.
   *
   * `0` for any item. Otherwise one of the kinds that the business offers: a class pass or a membership, a package,
   * an appointment pass or a membership when the appointments are turned on in the business, a video pass when the
   * business has the video, and a product of the store for a discount alone. Only a discount and a membership take
   * it. A changed kind removes the saved `k_promotion`.
   *
   * `null` keeps the saved value.
   *
   * @post post
   * @see RsSaleSid
   * @type {?number}
   */
  this.id_sale = null;

  /**
   * The service of a free item.
   *
   * `0` for any service. Otherwise one of the services that are turned on in the business: the appointments, the
   * classes or the events. Only a free item takes it.
   *
   * `null` keeps the saved value.
   *
   * @post post
   * @see RsServiceSid
   * @type {?number}
   */
  this.id_service = null;

  /**
   * `true` if POST turned on again the old prizes of a type that was turned off, `false` if it added or changed one
   * prize.
   *
   * @post result
   * @type {boolean}
   */
  this.is_restore = undefined;

  /**
   * The key of the business.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The class of a free visit of a class.
   *
   * A class of the business that is not removed; `id_service` of the prize is the classes. An empty string for any
   * class. Only a free item takes it.
   *
   * `null` keeps the saved value.
   *
   * @post post
   * @type {?string}
   */
  this.k_class = null;

  /**
   * The event of a free visit of an event.
   *
   * An event of the business that is not removed; `id_service` of the prize is the events. An empty string for any
   * event. Only a free item takes it.
   *
   * `null` keeps the saved value.
   *
   * @post post
   * @type {?string}
   */
  this.k_enrollment = null;

  /**
   * The purchase option that a discount or a membership applies to.
   *
   * A purchase option of the business; `id_sale` of the prize is a pass, a membership or a package. An empty string
   * for any purchase option of the kind. Only a discount and a membership take it.
   *
   * `null` keeps the saved value, unless `id_sale` is changed.
   *
   * @post post
   * @type {?string}
   */
  this.k_promotion = null;

  /**
   * The key of the prize.
   *
   * POST: the prize to change. `null` to add a prize of `id_reward_prize`.
   *
   * DELETE: the prize to delete for good. `null` to turn off a type of the prizes by `id_reward_prize` instead.
   *
   * The prize belongs to the business and is active: a prize of a type that is turned off is refused.
   *
   * @delete get
   * @post get
   * @type {?string}
   */
  this.k_reward_prize = null;

  /**
   * The appointment type of a free appointment.
   *
   * An appointment type of the business; `id_service` of the prize is the appointments. An empty string for any
   * appointment type. Only a free item takes it.
   *
   * `null` keeps the saved value.
   *
   * @post post
   * @type {?string}
   */
  this.k_service = null;

  /**
   * The product of the store that a discount applies to.
   *
   * A product of the business; `id_sale` of the prize is the products. An empty string for any product. Only a
   * discount takes it.
   *
   * `null` keeps the saved value.
   *
   * @post post
   * @type {?string}
   */
  this.k_shop_product = null;

  /**
   * The text of a custom prize, at most 1024 bytes in UTF-8.
   *
   * The spaces around it are removed. An empty string removes the text. Only a custom prize takes it.
   *
   * `null` keeps the saved value.
   *
   * @post post
   * @type {?string}
   */
  this.text_prize = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Reward_Prize_PrizeWriteModel);

/**
 * @inheritDoc
 */
Wl_Reward_Prize_PrizeWriteModel.prototype.config=function()
{
  return {"a_field":{"a_prize":{"get":{"result":true},"post":{"result":true}},"f_count":{"post":{"post":true}},"i_score":{"post":{"post":true}},"id_commission_type":{"post":{"post":true}},"id_duration":{"post":{"post":true}},"id_reward_prize":{"delete":{"get":true},"post":{"get":true}},"id_sale":{"post":{"post":true}},"id_service":{"post":{"post":true}},"is_restore":{"post":{"result":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_class":{"post":{"post":true}},"k_enrollment":{"post":{"post":true}},"k_promotion":{"post":{"post":true}},"k_reward_prize":{"delete":{"get":true},"post":{"get":true}},"k_service":{"post":{"post":true}},"k_shop_product":{"post":{"post":true}},"text_prize":{"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Reward_Prize_PrizeWriteModel.instanceGet
 * @param {string} k_business The key of the business.
 * @returns {Wl_Reward_Prize_PrizeWriteModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Deletes one prize, or turns off a type of the prizes.
 *
 * With `k_reward_prize`, deletes that prize for good, which can not be undone. With `id_reward_prize`, turns off
 * all the prizes of that type and keeps their settings; POST of the same type turns them on again. Exactly one of
 * the two is sent. Both give back to the clients the points of the deleted or turned off prizes that the clients
 * redeemed and did not use.
 *
 * @function
 * @name Wl_Reward_Prize_PrizeWriteModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Lists the redeemable prizes of the business.
 *
 * Returns the active prizes of the business with their settings and their descriptions, sorted by the type and then
 * by the key. A prize of a type that is turned off, and a deleted prize, are left out.
 *
 * @function
 * @name Wl_Reward_Prize_PrizeWriteModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Adds a redeemable prize, or changes one.
 *
 * Without `k_reward_prize`, adds a prize of the type `id_reward_prize` with the sent fields; a field that is not
 * sent gets its default. A type that was turned off before is turned on again with all its old prizes and their
 * settings instead: the sent fields are checked, but not applied, `is_restore` is `true`, and all the old prizes
 * are returned.
 *
 * With `k_reward_prize`, changes only the sent fields of that prize; the others keep their saved values. A sent
 * `id_sale` that differs from the saved one removes the saved `k_promotion`; the same `id_sale` keeps it.
 *
 * Each type takes only its own fields, and an item of a prize belongs to the business and matches the kind of the
 * items of the prize. Returns the saved prizes.
 *
 * @function
 * @name Wl_Reward_Prize_PrizeWriteModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
