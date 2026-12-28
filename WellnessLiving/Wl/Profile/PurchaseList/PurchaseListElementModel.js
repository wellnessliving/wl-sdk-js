/**
 * Retrieves information about 1 purchase item.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Profile_PurchaseList_PurchaseListElementModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_purchase_item,k_login_promotion,k_code,k_login_product,k_enrollment_book,k_session_pass";

  /**
   * @typedef {{}} Wl_Profile_PurchaseList_PurchaseListElementModel_a_component_A
   * @property {string} k_enrollment_book The booking enrollment key.
   * @property {string} k_login_product The key referencing the product a user purchased.
   * @property {string} k_login_promotion The key of a user's Purchase Option.
   * @property {string} k_session_pass The key of a user's session pass.
   */

  /**
   * @typedef {{}} Wl_Profile_PurchaseList_PurchaseListElementModel_a_component_B
   * @property {number} id_purchase_item Purchase item type. One of {@link RsPurchaseItemSid} constants.
   * @property {string} k_id ID of the item. Will be different for different {@link RsPurchaseItemSid} constants.
   * @property {string} text_title Title of the coupon component.
   */

  /**
   * A list of components. This won't be empty if this purchase element is a package or a coupon.
   * In the case of a package, every element has keys:
   *
   * @get result
   * @type {(Wl_Profile_PurchaseList_PurchaseListElementModel_a_component_A|Wl_Profile_PurchaseList_PurchaseListElementModel_a_component_B)[]}
   */
  this.a_component = undefined;

  /**
   * @typedef {{}} Wl_Profile_PurchaseList_PurchaseListElementModel_a_logo
   * @property {number} i_height The height of the image.
   * @property {number} i_width The width of the image.
   * @property {boolean} is_empty If `true`, then the purchased item doesn't have an image. If `false`, then the item has an image.
   */

  /**
   * An array containing information about the image of the purchased item. Every element has the following keys:
   *
   * `null` in a case when the item has no logo.
   *
   * @get result
   * @type {?Wl_Profile_PurchaseList_PurchaseListElementModel_a_logo}
   */
  this.a_logo = null;

  /**
   * @typedef {{}} Wl_Profile_PurchaseList_PurchaseListElementModel_a_restrict
   * @property {number} i_limit The number of sessions that may be booked during this period. Minutes when `id_limit_unit` counts time.
   * @property {number} i_remain The number of sessions that remain available, never more than the sessions left on the purchase. Minutes when `id_limit_unit` counts time, not compared with the sessions left.
   * @property {?number} i_remain_minute The whole minutes left of a restriction counting time, `0` where more time was used than allowed. `null` where the restriction counts visits.
   * @property {number} id_limit_unit The unit of `i_limit` and `i_remain`, one of {@link Wl_Promotion_Restriction_LimitUnitEnum} constants: {@link Wl_Promotion_Restriction_LimitUnitEnum} where the restriction counts visits, {@link Wl_Promotion_Restriction_LimitUnitEnum} or {@link Wl_Promotion_Restriction_LimitUnitEnum} where it counts time (the unit in which its limit is set; `i_limit` and `i_remain` are minutes in both).
   * @property {string} text_date The name of the period type.
   */

  /**
   * This field is used only for promotions. It contains restrictions that will apply to bookings made with
   * this promotion. Every element has the following keys:
   * This will be an empty array for other purchased items.
   *
   * @get result
   * @type {Wl_Profile_PurchaseList_PurchaseListElementModel_a_restrict[]}
   */
  this.a_restrict = undefined;

  /**
   * @typedef {{}} Wl_Profile_PurchaseList_PurchaseListElementModel_a_restrict_log_a_list
   * @property {string} dl_end The last day of the period, a local date in MySQL format, for example `2026-12-31`.
   * @property {string} dl_start The first day of the period, a local date in MySQL format, for example `2026-12-01`.
   * @property {number} i_add The number of visits added for the period according to the number of its active days. Minutes where `id_limit_unit` counts time, as are `i_rollup`, `i_rollup_total` and `i_use`.
   * @property {number} i_day_active The number of active days of the period: the days of the period that are not on hold.
   * @property {number} i_day_total The total number of days of the period.
   * @property {number} i_rollup The number of visits of the period that can be rolled over to the next period.
   * @property {number} i_rollup_total The accumulated number of rolled-over visits at the start of the period.
   * @property {number} i_use The number of visits used in the period.
   * @property {boolean} is_hold `true` if the period has days on hold: `i_day_total` is greater than `i_day_active`. `false` otherwise.
   * @property {boolean} is_today `true` if today's date is within the period. `false` otherwise.
   */

  /**
   * @typedef {{}} Wl_Profile_PurchaseList_PurchaseListElementModel_a_restrict_log
   * @property {Wl_Profile_PurchaseList_PurchaseListElementModel_a_restrict_log_a_list} a_list The periods of the visit limit. Every element has the following keys:
   * @property {number} i_limit The number of visits that the client can use in a period. Minutes where `id_limit_unit` counts time.
   * @property {number} i_period The length of a period in the units of `id_duration`: "every n" units.
   * @property {number} id_calculate How the periods are calculated: by the calendar, or by the payment cycles of the membership. One of {@link Wl_Login_Promotion_Attendance_RestrictionCalculateSid} constants.
   * @property {number} id_duration The unit of a period. One of {@link ADurationSid} constants.
   * @property {number} id_limit_unit The unit of the visit limit (WL-97026), one of {@link Wl_Promotion_Restriction_LimitUnitEnum} constants: {@link Wl_Promotion_Restriction_LimitUnitEnum} where it counts visits, {@link Wl_Promotion_Restriction_LimitUnitEnum} or {@link Wl_Promotion_Restriction_LimitUnitEnum} where it counts time (the unit in which the limit is set); the numbers of the limit and of its periods are minutes in both.
   * @property {boolean} is_reconcile_visit `true` if unpaid visits are paid off when the visit limit resets. `false` otherwise.
   * @property {boolean} is_roll_over_expire `true` if rolled-over visits expire. `false` otherwise.
   * @property {boolean} is_roll_over_hold `true` if the client can use rolled-over visits during a hold. `false` otherwise.
   * @property {boolean} is_visit_conversion `true` if the visits can be used after the purchase option expires. `false` otherwise.
   * @property {string} text_calculate The title of `id_calculate`.
   * @property {string} text_duration The title of `id_duration`.
   */

  /**
   * The detailed calculation log of the visit limits of the purchase option: the same numbers as the "Detailed
   * calculation log" of the passes and memberships of the client profile. The log is computed as of today's date in
   * the time zone of the purchase option. There is one element for every visit limit of the purchase option, and
   * every element has the following keys: 
   *
   * This is an empty array if the item is not a purchase option, if the purchase option has no visit limit, or if
   * the current user is not a staff member of {@link Wl_Profile_PurchaseList_PurchaseListElementModel.k_business} with the privilege to view
   * the purchases of the clients ({@link Wl_Privilege_PrivilegeSid}) and access to the profile of the client there.
   * So it is empty as well if {@link Wl_Profile_PurchaseList_PurchaseListElementModel.k_business} is not given or is not the business of the
   * purchase.
   *
   * @get result
   * @type {Wl_Profile_PurchaseList_PurchaseListElementModel_a_restrict_log[]}
   */
  this.a_restrict_log = undefined;

  /**
   * @typedef {{}} Wl_Profile_PurchaseList_PurchaseListElementModel_a_tax
   * @property {string} f_tax_discount The amount of tax.
   * @property {string} s_tax The name of the tax.
   */

  /**
   * The list of taxes paid for the purchased item. Every element has the following fields:
   *
   * @get result
   * @type {Wl_Profile_PurchaseList_PurchaseListElementModel_a_tax[]}
   */
  this.a_tax = undefined;

  /**
   * This is `true` only if the purchased item is a promotion and the user can control the renewal of the promotion.
   * Otherwise, this will be `false`.
   *
   * @get result
   * @type {boolean}
   */
  this.can_renew = undefined;

  /**
   * The cancellation date of the promotion. Only available if the item is a promotion and has been canceled.
   *
   * @get result
   * @type {string}
   */
  this.dl_cancel = undefined;

  /**
   * The expiration date of the promotion. Only available if the item is a promotion.
   *
   * @get result
   * @type {string}
   */
  this.dl_end = undefined;

  /**
   * The local date of the purchase in MySQL format.
   *
   * @get result
   * @type {string}
   */
  this.dl_purchase = undefined;

  /**
   * The local date in MySQL format when the promotion will be renewed automatically next time.
   * It is the day after {@link Wl_Profile_PurchaseList_PurchaseListElementModel.dl_end}, the same date as "Next Auto-Renewal" of the
   * staff back office.
   * Only available if the item is a promotion that renews automatically.
   *
   * `null` if the item is not a promotion, does not renew automatically or has no end date.
   *
   * @get result
   * @type {?string}
   */
  this.dl_renew_next = null;

  /**
   * The local date in MySQL format when mail about purchasing was sent (or will be sent) to the user.
   * This won't be empty only for gift cards.
   *
   * @get result
   * @type {string}
   */
  this.dl_send = undefined;

  /**
   * The start date of the promotion. Only available if the item is a promotion.
   *
   * @get result
   * @type {string}
   */
  this.dl_start = undefined;

  /**
   * The local date in MySQL format when the purchase option first started, before any renewal.
   * Only available if the item is a promotion.
   *
   * For a purchase option that was never renewed, this is the same as {@link Wl_Profile_PurchaseList_PurchaseListElementModel.dl_start}
   * unless its start date was moved later.
   *
   * `null` if the purchase option has not started yet (for example, a pass before its first visit) or if the item
   * is not a promotion.
   *
   * @get result
   * @type {?string}
   */
  this.dl_start_first = null;

  /**
   * The local date of cancellation in MySQL format. Only available if the item is a membership.
   *
   * @get result
   * @type {string}
   */
  this.dt_cancel = undefined;

  /**
   * The end date of the promotion hold. This is used only for promotions on hold.
   * This value may be empty if the hold is eternal.
   *
   * @get result
   * @type {string}
   */
  this.dt_hold_end = undefined;

  /**
   * The start date of the promotion hold. Only available if the item is a promotion and on hold.
   *
   * @get result
   * @type {string}
   */
  this.dt_hold_start = undefined;

  /**
   * The purchase date of the purchased item. This is given in UTC in MySQL format.
   *
   * @get result
   * @type {string}
   */
  this.dt_purchase = undefined;

  /**
   * The date in MySQL format when gift card was redeemed. Only available if the item is a gift card.
   *
   * @get result
   * @type {string}
   */
  this.dt_redeem = undefined;

  /**
   * The date and time of the last edit of the edited copy of the purchase option, in UTC in MySQL format, for example
   * `2026-12-09 20:28:07`.
   *
   * `null` if the purchase option is not an edited copy ({@link Wl_Profile_PurchaseList_PurchaseListElementModel.is_edited} is not `true`),
   * or if the time of the edit is not known. Also `null` if the item is not a purchase option, or if the current user
   * is not a staff member of {@link Wl_Profile_PurchaseList_PurchaseListElementModel.k_business} with the privilege
   * {@link Wl_Privilege_PrivilegeSid} (see {@link Wl_Profile_PurchaseList_PurchaseListElementModel.is_edited}).
   *
   * @get result
   * @type {?string}
   */
  this.dtu_edit = null;

  /**
   * The percentage value of the discount for the client type. This will be empty if a discount wasn't applied.
   *
   * @get result
   * @type {number}
   */
  this.f_discount_login_type_percent = undefined;

  /**
   * The description of the purchased item.
   *
   * @get result
   * @type {string}
   */
  this.html_description = undefined;

  /**
   * The number of sessions remaining for a promotion. This value is used only for promotions. This value will be `0` if
   * the purchased item isn't a promotion or if there are no remaining sessions.
   *
   * @get result
   * @type {number}
   */
  this.i_book = undefined;

  /**
   * Displays the number of minutes of sessions that were booked by this promotion. This isn't `0` only for promotions.
   *
   * @get result
   * @type {number}
   */
  this.i_book_duration = undefined;

  /**
   * The number of purchased items bought at the time of purchase.
   * This will be `0` for purchase items obtained via a redemption code or as a result of an import.
   *
   * @get result
   * @type {number}
   */
  this.i_buy = undefined;

  /**
   * The number of days notice before the client is able to set cancel date.
   *
   * @get result
   * @type {number}
   */
  this.i_client_cancel_notice_days = undefined;

  /**
   * The percentage value of the discount given by a reward prize. This will be `0` if a discount wasn't applied.
   *
   * @get result
   * @type {number}
   */
  this.i_discount_count = undefined;

  /**
   * The duration of the promotion. The measurement unit is `id_duration`. This field is only added for promotions.
   *
   * @get result
   * @type {number}
   */
  this.i_duration = undefined;

  /**
   * Image Height in pixels. Please specify this value if you need purchase image to be returned in specific size.
   * In case this value is not specified returned image will have default purchase size.
   *
   * @get get
   * @type {number}
   */
  this.i_image_height = 0;

  /**
   * Image Width in pixels. Please specify this value if you need purchase image to be returned in specific size.
   * In case this value is not specified returned image will have default purchase size.
   *
   * @get get
   * @type {number}
   */
  this.i_image_width = 0;

  /**
   * The number of bookings left with this promotion. This value is used only for non-sequential promotions.
   *
   * @get result
   * @type {number}
   */
  this.i_left = undefined;

  /**
   * The number of visits that can be made with this promotion. This value is used only for promotions.
   *
   * @get result
   * @type {number}
   */
  this.i_limit = undefined;

  /**
   * The interval duration of the regular payments. This value is used only for membership-type promotions.
   *
   * @get result
   * @type {number}
   */
  this.i_payment_period = undefined;

  /**
   * The number of remaining bookings for the promotion. This is used only for promotions.
   *
   * @get result
   * @type {number}
   */
  this.i_remain = undefined;

  /**
   * The number of minutes remaining for the promotion.
   * This is used only for promotions that work with a limited number of minutes.
   *
   * @get result
   * @type {number}
   */
  this.i_remain_duration = undefined;

  /**
   * Displays how many times promotion was updated. This isn't `0` only for promotions.
   *
   * @get result
   * @type {number}
   */
  this.i_renew = undefined;

  /**
   * The number of visits that were attended for the promotion. This is used only for promotions.
   *
   * @get result
   * @type {number}
   */
  this.i_use = undefined;

  /**
   * The number of minutes the user has already used with this purchase of this promotion. This isn't `0` only for promotions.
   *
   * @get result
   * @type {number}
   */
  this.i_use_duration = undefined;

  /**
   * The activation mode. One of the {@link RsActivationSid} constants. This field is only added for promotions.
   *
   * @get result
   * @see RsActivationSid
   * @type {number}
   */
  this.id_activation = undefined;

  /**
   * The type of discount given via a reward prize. One of the {@link RsCommissionTypeSid} constants. This will be empty
   * if this discount wasn't applied.
   *
   * @get result
   * @see RsCommissionTypeSid
   * @type {number}
   */
  this.id_discount_commission_type = undefined;

  /**
   * The type of duration for the promotion. This is used only for membership-type promotions. This determines
   * whether the promotion lasts indefinitely, has a fixed duration, or ends on a specific date. The measurement unit
   * for key `i_payment_period`. One of the {@link RsDurationTypeSid} constants.
   *
   * @get result
   * @see RsDurationTypeSid
   * @type {number}
   */
  this.id_duration = undefined;

  /**
   * The ID of the promotion program. This is used only for promotions.
   * The measurement unit for key `i_payment_period`. The ID of promotion program type.
   * One of the {@link RsProgramTypeSid} constants.
   *
   * @get result
   * @see RsProgramTypeSid
   * @type {number}
   */
  this.id_program_type = undefined;

  /**
   * The ID of the purchase item type. The measurement unit for key `i_payment_period`.
   * The ID of purchase item type. One of the {@link RsPurchaseItemSid} constants.
   *
   * @get result
   * @see RsPurchaseItemSid
   * @type {number}
   */
  this.id_purchase_item = undefined;

  /**
   * The ID of the sale category. One of the constants {@link RsSaleSid}.
   *
   * @get result
   * @see RsSaleSid
   * @type {?number}
   */
  this.id_sale = null;

  /**
   * If `true`, then the purchase item is active. If `false`, then the purchase item isn't active.
   *
   * @get result
   * @type {boolean}
   */
  this.is_active = undefined;

  /**
   * Whether the purchase item is asset.
   *
   * @get result
   * @type {boolean}
   */
  this.is_asset = undefined;

  /**
   * If `true`, then a promotion is pending cancellation. Otherwise, this will be `false`.
   *
   * @get result
   * @type {boolean}
   */
  this.is_cancel_pending = undefined;

  /**
   * If `true`, then a promotion can be canceled by a client. Otherwise, this will be `false`.
   *
   * @get result
   * @type {boolean}
   */
  this.is_client_cancel_allow = undefined;

  /**
   * If `true`, then the purchased item is a component of another purchase item, as is the case of a package.
   * If `false`, then the purchased item isn't a component of another purchase item.
   *
   * @get result
   * @type {boolean}
   */
  this.is_component = undefined;

  /**
   * If `true`, then this promotion will be converted to a different promotion after it expires. If `false`, then the
   * promotion won't be converted to a different promotion after it expires. This can only be true for certain
   * promotions.
   *
   * @get result
   * @type {boolean}
   */
  this.is_convert = undefined;

  /**
   * `true` if the purchase option of the client is an edited copy: its settings were changed for this client alone,
   * and {@link Wl_Profile_PurchaseList_PurchaseListElementModel.k_promotion_base} is the purchase option of the business it was copied from.
   * `false` if the client holds the purchase option of the business as it is, also after an edited copy was reset to
   * it.
   *
   * `null` if the item is not a purchase option (a pass, a membership, a package or a purchase option inside a
   * package), if the purchase option has no client, if {@link Wl_Profile_PurchaseList_PurchaseListElementModel.k_business} is not given or is
   * not the business of the purchase, or if the current user is not a staff member of that business with the privilege
   * {@link Wl_Privilege_PrivilegeSid} and access to the profile of the client there. In these cases
   * {@link Wl_Profile_PurchaseList_PurchaseListElementModel.dtu_edit},
   * {@link Wl_Profile_PurchaseList_PurchaseListElementModel.k_promotion}, {@link Wl_Profile_PurchaseList_PurchaseListElementModel.k_promotion_base} and
   * {@link Wl_Profile_PurchaseList_PurchaseListElementModel.uid_edit} are `null` too.
   *
   * @get result
   * @type {?boolean}
   */
  this.is_edited = null;

  /**
   * `true` if the purchase item is an event; `false` otherwise.
   *
   * @get result
   * @type {boolean}
   */
  this.is_event = undefined;

  /**
   * This is `true` only if the purchased item is a promotion that has expired. Otherwise, this will be `false`
   * in all other cases.
   *
   * @get result
   * @type {boolean}
   */
  this.is_expire = undefined;

  /**
   * This is `true` only if the purchased item is a promotion and has been placed on hold.
   * Otherwise, this is `false` in all other cases.
   *
   * @get result
   * @type {boolean}
   */
  this.is_hold = undefined;

  /**
   * If `true`, then the usage of this purchased item is disabled.
   * If `false`, then the usage of this purchased item is enabled.
   *
   * @get result
   * @type {boolean}
   */
  this.is_limit = undefined;

  /**
   * If `true`, then the discount was applied for the member type.
   * If `false`, then the discount was applied for the pass holder type.
   * If `null`, then the discount was applied for the prospect type. This won't be `null` only if a discount based
   * on a client type was applied.
   *
   * @get result
   * @type {?boolean}
   */
  this.is_login_type_member = null;

  /**
   * If `true`, then the gift card email notification will be sent to the receiver. This is `true` only if the
   * purchased item is a gift card. Otherwise, this will be `false` in all other cases.
   *
   * @get result
   * @type {boolean}
   */
  this.is_mail = undefined;

  /**
   * If `true`, then the gift card email notification has been sent. This can only be `true` if the purchased item
   * is a gift card. Otherwise, this will be `false` in all other cases.
   *
   * @get result
   * @type {boolean}
   */
  this.is_past = undefined;

  /**
   * This is `true` if the gift card has been redeemed.
   * This can only be `true` if the purchased item is a gift card. Otherwise, this will be `false` in all other cases.
   *
   * @get result
   * @type {boolean}
   */
  this.is_redeem = undefined;

  /**
   * This is `true` if the promotion is auto-renewable. This can only be `true` if the purchased item is a promotion.
   * Otherwise, this will be `false` in all other cases.
   *
   * @get result
   * @type {boolean}
   */
  this.is_renew = undefined;

  /**
   * This is `true` if the promotion has been transferred. This can only be true if the purchased item is a promotion.
   * This is `false` if the promotion hasn't been transferred or in all other cases.
   *
   * @get result
   * @type {boolean}
   */
  this.is_transfer = undefined;

  /**
   * The business key. Used with {@link Wl_Profile_PurchaseList_PurchaseListElementModel.k_session_pass} variable and
   * also with gift card components.
   *
   * The fields of the edited copy of the purchase option ({@link Wl_Profile_PurchaseList_PurchaseListElementModel.is_edited} and the fields
   * it names) are given only when this is the business of the purchase.
   *
   * It is also required to get {@link Wl_Profile_PurchaseList_PurchaseListElementModel.a_restrict_log}: the log is given only if this is the
   * business of the purchase.
   *
   * @get get
   * @type {?string}
   */
  this.k_business = null;

  /**
   * The ID of the redemption code used to obtain the item. This should be specified only for items obtained via
   * redemption code (not for ordinary purchases or for purchased promotions without purchases).
   * This will be `null` if not set yet.
   *
   * @get get
   * @type {string}
   */
  this.k_code = "";

  /**
   * The key of the redemption code. This value will not be `0` if the purchased item is obtained via a redemption
   * code or if it's a component of a package obtained via a redemption code.
   *
   * @get result
   * @type {string}
   */
  this.k_code_result = undefined;

  /**
   * The key of the currency used to make the purchase.
   *
   * @get result
   * @type {string}
   */
  this.k_currency = undefined;

  /**
   * The key of an entirely booked event. This must be specified if the purchased item is a whole event
   * and part of a package.
   *
   * @get get
   * @type {string}
   */
  this.k_enrollment_book = "";

  /**
   * The key of the item. This can correspond to one of many values depending on {@link Wl_Profile_PurchaseList_PurchaseListElementModel.id_sale}.
   *
   * @get result
   * @type {string}
   */
  this.k_id = undefined;

  /**
   * The key of a purchased product. This must be specified if the purchased item is a product and part of a package.
   *
   * @get get
   * @type {string}
   */
  this.k_login_product = "";

  /**
   * The key of the user's promotion. This should only be specified for promotions given without a purchase.
   * This isn't for ordinary purchases or for promotions obtained via redemption codes. This will be `null` if not set yet.
   *
   * @get get
   * @type {string}
   */
  this.k_login_promotion = "";

  /**
   * The key of the purchased promotion. This won't be `0` only for promotions.
   *
   * @get result
   * @type {string}
   */
  this.k_login_promotion_result = undefined;

  /**
   * The key of the purchase option that the client holds in this purchase. If the purchase option was edited for
   * this client alone, this is the key of the edited copy.
   *
   *
   * `null` if the item is not a purchase option, or if the current user is not a staff member of
   * {@link Wl_Profile_PurchaseList_PurchaseListElementModel.k_business} with the privilege {@link Wl_Privilege_PrivilegeSid}
   * (see {@link Wl_Profile_PurchaseList_PurchaseListElementModel.is_edited}).
   *
   * @get result
   * @type {?string}
   */
  this.k_promotion = null;

  /**
   * The key of the purchase option of the business that the edited copy
   * {@link Wl_Profile_PurchaseList_PurchaseListElementModel.k_promotion} was made from.
   *
   *
   * `null` if the purchase option is not an edited copy ({@link Wl_Profile_PurchaseList_PurchaseListElementModel.is_edited} is not `true`).
   * Also `null` if the item is not a purchase option, or if the current user is not a staff member of
   * {@link Wl_Profile_PurchaseList_PurchaseListElementModel.k_business} with the privilege {@link Wl_Privilege_PrivilegeSid}
   * (see {@link Wl_Profile_PurchaseList_PurchaseListElementModel.is_edited}).
   *
   * @get result
   * @type {?string}
   */
  this.k_promotion_base = null;

  /**
   * The key of the purchased item. This should be specified only for ordinary purchases
   * and not for purchases obtained via redemption codes or as a result of an old import.
   *
   * @get get
   * @type {string}
   */
  this.k_purchase_item = "";

  /**
   * The key of the whole purchase, including the given purchased item.
   *
   * @get result
   * @type {string}
   */
  this.k_purchase_result = undefined;

  /**
   * The ID of the makeup session used to attend an event.
   *
   * This must be specified if the purchase item is a component of a package and a whole event booking.
   * And only for items which aren't components of package.
   *
   * @get get
   * @type {string}
   */
  this.k_session_pass = "";

  /**
   * The cost of the purchased item.
   *
   * @get result
   * @type {string}
   */
  this.m_cost_item = undefined;

  /**
   * The total cost of the purchase, including taxes and fees.
   *
   * @get result
   * @type {string}
   */
  this.m_cost_total = undefined;

  /**
   * The amount of the discount via prize. This will be empty if this discount wasn't applied.
   *
   * @get result
   * @type {string}
   */
  this.m_discount_amount = undefined;

  /**
   * The amount of the discount for the client type. This value will be empty if the discount wasn't applied.
   *
   * @get result
   * @type {string}
   */
  this.m_discount_login_type_amount = undefined;

  /**
   * The amount of the manual discount. This will be empty if this discount wasn't applied.
   *
   * @get result
   * @type {string}
   */
  this.m_discount_manual = undefined;

  /**
   * The amount to pay for each payment period. This is used only for promotions with the membership program type.
   *
   * @get result
   * @type {string}
   */
  this.m_period_price = undefined;

  /**
   * The source price of item.
   *
   * @get result
   * @type {string}
   */
  this.m_price = undefined;

  /**
   * The amount refunded. This will be `0` if there are no refunds.
   *
   * @get result
   * @type {string}
   */
  this.m_refund = undefined;

  /**
   * Cancellation fee amount.
   *
   * `null` if no need charge fee.
   *
   * @get result
   * @type {?string}
   */
  this.m_terminate_fee = null;

  /**
   * The redemption code. This value is used only if the purchase is bought via a redemption code.
   *
   * @get result
   * @type {string}
   */
  this.s_code = undefined;

  /**
   * The code to redeem the gift card. This isn't empty only for gift cards.
   *
   * This can be auto-generated or custom (entered manually by the staff member during purchase).
   * The max length is 20 characters, including numbers and letters.
   *
   * @get result
   * @type {string}
   */
  this.s_gift_code = undefined;

  /**
   * The name of gift recipient. This isn't empty only for gift cards.
   *
   * @get result
   * @type {string}
   */
  this.s_gift_recipient = undefined;

  /**
   * The name of the staff member who disabled the usage of the purchased item.
   * This will be empty if the purchased item is enabled.
   *
   * @get result
   * @type {string}
   */
  this.s_limit_actor = undefined;

  /**
   * The email address to which the gift card was sent. This is used only for gift cards.
   *
   * @get result
   * @type {string}
   */
  this.s_mail = undefined;

  /**
   * The test of the message sent to the gift card recipient. This is used only for gift cards.
   * This will be empty if an email notification shouldn't be sent.
   *
   * @get result
   * @type {string}
   */
  this.s_message = undefined;

  /**
   * The name of the user who paid for this purchase.
   *
   * @get result
   * @type {string}
   */
  this.s_payer = undefined;

  /**
   * The title of the converted promotion. This value is used only for promotions that must be converted to another
   * promotion after expiration.
   *
   * @get result
   * @type {string}
   */
  this.s_promotion_convert = undefined;

  /**
   * The purchase ID number as it appears on the receipt. This value will also include the leading 0s for the ID number.
   *
   * @get result
   * @type {string}
   */
  this.s_purchase = undefined;

  /**
   * The name of the user who paid for this purchase.
   *
   * @get result
   * @type {string}
   */
  this.s_recipient = undefined;

  /**
   * The name of the sender. This value is used only for gift cards.
   *
   * @get result
   * @type {string}
   */
  this.s_sender = undefined;

  /**
   * The name of the purchased item.
   *
   * @get result
   * @type {string}
   */
  this.s_title = undefined;

  /**
   * The string ID of the purchased item. This ID may be used to change the view of the purchased item.
   *
   * @get result
   * @type {string}
   */
  this.sid_value = undefined;

  /**
   * Expire conditions for the purchased item (only for promotion).
   *
   * @get result
   * @type {string}
   */
  this.text_expire = undefined;

  /**
   * Text describing guest passes available for the purchased promotion.
   *
   * @get result
   * @type {string}
   */
  this.text_guest_pass = undefined;

  /**
   * The full name of the user who pays for this purchase option instead of the default payer of its holder.
   * `null` if the item is not a purchase option, the purchase option is billed to the default payer,
   * or the payer cannot be resolved.
   *
   * @get result
   * @type {?string}
   */
  this.text_promotion_payer = null;

  /**
   * The key of the user who made the last edit of the edited copy of the purchase option.
   *
   *
   * `null` if the purchase option is not an edited copy ({@link Wl_Profile_PurchaseList_PurchaseListElementModel.is_edited} is not `true`),
   * or if the user of the edit is not known. Also `null` if the item is not a purchase option, or if the current user
   * is not a staff member of {@link Wl_Profile_PurchaseList_PurchaseListElementModel.k_business} with the privilege
   * {@link Wl_Privilege_PrivilegeSid} (see {@link Wl_Profile_PurchaseList_PurchaseListElementModel.is_edited}).
   *
   * @get result
   * @type {?string}
   */
  this.uid_edit = null;

  /**
   * The key of the user who paid for this purchase.
   * `null` in a case when there was no money transaction.
   *
   * @get result
   * @type {?string}
   */
  this.uid_payer = null;

  /**
   * The key of the user who pays for this purchase option instead of the default payer of its holder.
   * `null` under the same conditions as {@link Wl_Profile_PurchaseList_PurchaseListElementModel.text_promotion_payer}.
   *
   * @get result
   * @type {?string}
   */
  this.uid_promotion_payer = null;

  /**
   * The key of the user who paid for this purchase.
   *
   * @get result
   * @type {string}
   */
  this.uid_recipient = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Profile_PurchaseList_PurchaseListElementModel);

/**
 * @inheritDoc
 */
Wl_Profile_PurchaseList_PurchaseListElementModel.prototype.config=function()
{
  return {"a_field":{"a_component":{"get":{"result":true}},"a_logo":{"get":{"result":true}},"a_restrict":{"get":{"result":true}},"a_restrict_log":{"get":{"result":true}},"a_tax":{"get":{"result":true}},"can_renew":{"get":{"result":true}},"dl_cancel":{"get":{"result":true}},"dl_end":{"get":{"result":true}},"dl_purchase":{"get":{"result":true}},"dl_renew_next":{"get":{"result":true}},"dl_send":{"get":{"result":true}},"dl_start":{"get":{"result":true}},"dl_start_first":{"get":{"result":true}},"dt_cancel":{"get":{"result":true}},"dt_hold_end":{"get":{"result":true}},"dt_hold_start":{"get":{"result":true}},"dt_purchase":{"get":{"result":true}},"dt_redeem":{"get":{"result":true}},"dtu_edit":{"get":{"result":true}},"f_discount_login_type_percent":{"get":{"result":true}},"html_description":{"get":{"result":true}},"i_book":{"get":{"result":true}},"i_book_duration":{"get":{"result":true}},"i_buy":{"get":{"result":true}},"i_client_cancel_notice_days":{"get":{"result":true}},"i_discount_count":{"get":{"result":true}},"i_duration":{"get":{"result":true}},"i_image_height":{"get":{"get":true}},"i_image_width":{"get":{"get":true}},"i_left":{"get":{"result":true}},"i_limit":{"get":{"result":true}},"i_payment_period":{"get":{"result":true}},"i_remain":{"get":{"result":true}},"i_remain_duration":{"get":{"result":true}},"i_renew":{"get":{"result":true}},"i_use":{"get":{"result":true}},"i_use_duration":{"get":{"result":true}},"id_activation":{"get":{"result":true}},"id_discount_commission_type":{"get":{"result":true}},"id_duration":{"get":{"result":true}},"id_program_type":{"get":{"result":true}},"id_purchase_item":{"get":{"result":true}},"id_sale":{"get":{"result":true}},"is_active":{"get":{"result":true}},"is_asset":{"get":{"result":true}},"is_cancel_pending":{"get":{"result":true}},"is_client_cancel_allow":{"get":{"result":true}},"is_component":{"get":{"result":true}},"is_convert":{"get":{"result":true}},"is_edited":{"get":{"result":true}},"is_event":{"get":{"result":true}},"is_expire":{"get":{"result":true}},"is_hold":{"get":{"result":true}},"is_limit":{"get":{"result":true}},"is_login_type_member":{"get":{"result":true}},"is_mail":{"get":{"result":true}},"is_past":{"get":{"result":true}},"is_redeem":{"get":{"result":true}},"is_renew":{"get":{"result":true}},"is_transfer":{"get":{"result":true}},"k_business":{"get":{"get":true}},"k_code":{"get":{"get":true}},"k_code_result":{"get":{"result":true}},"k_currency":{"get":{"result":true}},"k_enrollment_book":{"get":{"get":true}},"k_id":{"get":{"result":true}},"k_login_product":{"get":{"get":true}},"k_login_promotion":{"get":{"get":true}},"k_login_promotion_result":{"get":{"result":true}},"k_promotion":{"get":{"result":true}},"k_promotion_base":{"get":{"result":true}},"k_purchase_item":{"get":{"get":true}},"k_purchase_result":{"get":{"result":true}},"k_session_pass":{"get":{"get":true}},"m_cost_item":{"get":{"result":true}},"m_cost_total":{"get":{"result":true}},"m_discount_amount":{"get":{"result":true}},"m_discount_login_type_amount":{"get":{"result":true}},"m_discount_manual":{"get":{"result":true}},"m_period_price":{"get":{"result":true}},"m_price":{"get":{"result":true}},"m_refund":{"get":{"result":true}},"m_terminate_fee":{"get":{"result":true}},"s_code":{"get":{"result":true}},"s_gift_code":{"get":{"result":true}},"s_gift_recipient":{"get":{"result":true}},"s_limit_actor":{"get":{"result":true}},"s_mail":{"get":{"result":true}},"s_message":{"get":{"result":true}},"s_payer":{"get":{"result":true}},"s_promotion_convert":{"get":{"result":true}},"s_purchase":{"get":{"result":true}},"s_recipient":{"get":{"result":true}},"s_sender":{"get":{"result":true}},"s_title":{"get":{"result":true}},"sid_value":{"get":{"result":true}},"text_expire":{"get":{"result":true}},"text_guest_pass":{"get":{"result":true}},"text_promotion_payer":{"get":{"result":true}},"uid_edit":{"get":{"result":true}},"uid_payer":{"get":{"result":true}},"uid_promotion_payer":{"get":{"result":true}},"uid_recipient":{"get":{"result":true}}}};
};

/**
 * @function
 * @name Wl_Profile_PurchaseList_PurchaseListElementModel.instanceGet
 * @param {string} k_purchase_item The key of the purchased item. This should be specified only for ordinary purchases and not for purchases obtained via redemption codes or as a result of an old import.
 * @param {string} k_login_promotion The key of the user's promotion. This should only be specified for promotions given without a purchase. This isn't for ordinary purchases or for promotions obtained via redemption codes. This will be `null` if not set yet.
 * @param {string} k_code The ID of the redemption code used to obtain the item. This should be specified only for items obtained via redemption code (not for ordinary purchases or for purchased promotions without purchases). This will be `null` if not set yet.
 * @param {string} k_login_product The key of a purchased product. This must be specified if the purchased item is a product and part of a package.
 * @param {string} k_enrollment_book The key of an entirely booked event. This must be specified if the purchased item is a whole event and part of a package.
 * @param {string} k_session_pass The ID of the makeup session used to attend an event. This must be specified if the purchase item is a component of a package and a whole event booking. And only for items which aren't components of package.
 * @returns {Wl_Profile_PurchaseList_PurchaseListElementModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Retrieves information about 1 purchase item.
 *
 * Loads the full details of a single purchase item for display on the client profile, including
 * pricing, discounts, taxes, refunds, and current status. The item can be identified by
 * purchase item key, redemption code, or login promotion key.
 *
 * @function
 * @name Wl_Profile_PurchaseList_PurchaseListElementModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
