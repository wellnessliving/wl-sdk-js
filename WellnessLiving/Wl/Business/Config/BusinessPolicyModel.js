/**
 * Gets the booking, cancellation and wait list policies of a business, and its penalties.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Business_Config_BusinessPolicyModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * Custom booking windows of the client groups: how long before a session the clients of a group may book it.
   *
   * The keys are the keys of the client groups of the business
   * . Each value: 
   *
   * The windows are used while `is_member_group_book_window` is `true`. An empty list turns the custom booking
   * windows off.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?{}}
   */
  this.a_member_group_book_window = null;

  /**
   * @typedef {{}} Wl_Business_Config_BusinessPolicyModel_a_penalty
   * @property {string[]} a_appointment The appointment types the penalty applies to, while `is_appointment_all` is `false`.
   * @property {string[]} a_class The classes the penalty applies to, while `is_class_all` is `false`.
   * @property {string[]} a_event The events the penalty applies to, while `is_event_all` is `false`.
   * @property {string[]} a_login_type The client types the penalty applies to. Must not be empty.
   * @property {string[]} a_resource The assets the penalty applies to, while `is_resource_all` is `false`.
   * @property {number} i_blame The number of late cancellations or no-shows after which the penalty is applied.
   * @property {number} i_cancel_period The period in which the late cancellations and no-shows are counted, in the unit of `id_cancel_period`.
   * @property {number} i_charge_measure The size of the charge: an amount of money or a percentage, see `is_charge_measure_money`.
   * @property {number} id_blame What is counted: late cancellations, no-shows or both. One of {@link Wl_Business_Policy_BlameSid} constants.
   * @property {number} id_cancel_period Unit of `i_cancel_period`. One of {@link ADurationSid} constants.
   * @property {number} id_charge The kind of the penalty. One of {@link Wl_Business_Policy_ChargeSid} constants.
   * @property {boolean} is_appointment_all `true` if the penalty applies to all the appointment types, `false` to the ones of `a_appointment`.
   * @property {boolean} is_charge_measure_money `true` if `i_charge_measure` is an amount of money, `false` if it is a percentage.
   * @property {boolean} is_class_all `true` if the penalty applies to all the classes, `false` to the ones of `a_class`.
   * @property {boolean} is_enable_cancel_charge `true` if the penalty is on, `false` otherwise.
   * @property {boolean} is_event_all `true` if the penalty applies to all the events, `false` to the ones of `a_event`.
   * @property {boolean} is_resource_all `true` if the penalty applies to all the assets, `false` to the ones of `a_resource`.
   * @property {boolean} is_service_all `true` if the penalty applies to all the services, `false` to the ones chosen by the other keys.
   */

  /**
   * The penalties for a late cancellation and a no-show. Each element: 
   *
   * In a request, a key that a penalty does not have takes its default value. The list replaces all the penalties
   * of the business; an empty list removes them.
   *
   * `null` in a request keeps the penalties that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?Wl_Business_Config_BusinessPolicyModel_a_penalty[]}
   */
  this.a_penalty = null;

  /**
   * The purchase options to which a visit is returned on a late cancellation, while `can_return_penalty` is `true`.
   *
   * The keys of the purchase options as the business policy stores them, so a purchase option removed since may be
   * listed. A purchase of a client that is based on another purchase option is matched by the key of that base
   * purchase option. A late cancellation that is waived because the client was promoted from the wait list always
   * returns the visit, whatever this list holds.
   *
   * @get result
   * @type {string[]}
   */
  this.a_return_penalty = undefined;

  /**
   * The purchase options to which a visit is returned on a no-show, while `can_return_truancy` is `true`.
   *
   * The keys of the purchase options as the business policy stores them, so a purchase option removed since may be
   * listed. A purchase of a client that is based on another purchase option is matched by the key of that base
   * purchase option.
   *
   * @get result
   * @type {string[]}
   */
  this.a_return_truancy = undefined;

  /**
   * The services that have a wait list.
   *
   * The keys are the IDs of the services, of {@link Wl_Service_ServiceSid} constants: classes, events, appointments and assets.
   * Each value is `1` if the service has a wait list, `0` otherwise. A service that is not in the list has no wait
   * list. While `is_wait` is `true` at least one service must be listed.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?{}}
   */
  this.a_wait_service = null;

  /**
   * Whether a visit is returned to the purchase option of the client on a late cancellation, the setting "Return
   * visit on late cancel". `false` if the visit stays used.
   *
   * The visit is returned only for the purchase options of `a_return_penalty`, except a late cancellation that is
   * waived because the client was promoted from the wait list: it always returns the visit.
   *
   * @get result
   * @type {boolean}
   */
  this.can_return_penalty = undefined;

  /**
   * Whether a visit is returned to the purchase option of the client on a no-show, the setting "Return visit on
   * no-show". `false` if the visit stays used.
   *
   * The visit is returned only for the purchase options of `a_return_truancy`.
   *
   * @get result
   * @type {boolean}
   */
  this.can_return_truancy = undefined;

  /**
   * How long before the start of a session the clients may book it at the latest, in the unit of `id_book_before`.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_book_before = null;

  /**
   * How long before the start of a session the clients may book it at the earliest, in the unit of
   * `id_book_future`. Must not be less than `i_book_before`.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_book_future = null;

  /**
   * For how many minutes after its start a session may be booked, while `is_book_in_progress` is `true`.
   *
   * `null` in a request keeps the value that the business has. `0` keeps it too. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_book_in_progress = null;

  /**
   * The late cancellation period: a cancellation later than this time before the start of a session is late. In the
   * unit of `id_cancel`.
   *
   * While `is_enable_client_cancel` is `false` the value that the business has is kept.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_cancel = null;

  /**
   * The low attendance cancellation: a class session is cancelled if fewer clients than this are booked.
   *
   * While `is_cancel_attendance` is `false` the value that the business has is kept.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_cancel_attendance = null;

  /**
   * The low attendance cancellation: how long before the start of a session the bookings are counted, in the unit of
   * `id_cancel_attendance_check`. From 1 hour to 7 days.
   *
   * While `is_cancel_attendance` is `false` the value that the business has is kept.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_cancel_attendance_check = null;

  /**
   * The grace period, in the unit of `id_grace_period`.
   *
   * While `is_enable_grace_period` is `false` the value that the business has is kept.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_grace_period = null;

  /**
   * The automatic promotion from the wait list: how long before the start of a session the clients are promoted, in
   * the unit of `id_promote`.
   *
   * Kept as the business has it while another promotion mode is chosen in `id_wait_list_promotion`.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_promote = null;

  /**
   * The promotion to the fastest response: how long before the start of a session the clients of the wait list are
   * asked, in the unit of `id_promote_fastest_response`.
   *
   * Kept as the business has it while another promotion mode is chosen in `id_wait_list_promotion`.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_promote_fastest_response = null;

  /**
   * The promotion in the order of priority with a confirmation: how long a client has to confirm the promotion, in
   * the unit of `id_promote_require_confirm`.
   *
   * Kept as the business has it while another promotion mode is chosen in `id_wait_list_promotion`.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_promote_require_confirm = null;

  /**
   * The capacity of the wait list of a session, while `is_wait_list_limit` is `true`.
   *
   * While `is_wait_list_limit` is `false` the value that the business has is kept.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_wait_list_limit = null;

  /**
   * Unit of `i_book_before`. One of {@link ADurationSid} constants: minutes, hours, days, weeks or months.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @see ADurationSid
   * @type {number}
   */
  this.id_book_before = 0;

  /**
   * Unit of `i_book_future`. One of {@link ADurationSid} constants: minutes, hours, days, weeks or months.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @see ADurationSid
   * @type {number}
   */
  this.id_book_future = 0;

  /**
   * Unit of `i_cancel`. One of {@link ADurationSid} constants: minutes, hours, days, weeks or months.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @see ADurationSid
   * @type {number}
   */
  this.id_cancel = 0;

  /**
   * Unit of `i_cancel_attendance_check`. One of {@link ADurationSid} constants: hours or days.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @see ADurationSid
   * @type {number}
   */
  this.id_cancel_attendance_check = 0;

  /**
   * Unit of `i_grace_period`. One of {@link ADurationSid} constants: minutes, hours, days, weeks or months.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @see ADurationSid
   * @type {number}
   */
  this.id_grace_period = 0;

  /**
   * Unit of `i_promote`. One of {@link ADurationSid} constants: minutes, hours, days, weeks or months.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @see ADurationSid
   * @type {number}
   */
  this.id_promote = 0;

  /**
   * Unit of `i_promote_fastest_response`. One of {@link ADurationSid} constants: minutes, hours, days, weeks or
   * months.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @see ADurationSid
   * @type {number}
   */
  this.id_promote_fastest_response = 0;

  /**
   * Unit of `i_promote_require_confirm`. One of {@link ADurationSid} constants: minutes, hours, days, weeks or
   * months.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @see ADurationSid
   * @type {number}
   */
  this.id_promote_require_confirm = 0;

  /**
   * How the clients are promoted from the wait list. One of {@link Wl_Business_Policy_BusinessPolicyWaitListPromotionEnum} constants.
   *
   * The timing of the chosen mode is in `i_promote`, `i_promote_fastest_response` or `i_promote_require_confirm`.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @see Wl_Business_Policy_BusinessPolicyWaitListPromotionEnum
   * @type {?number}
   */
  this.id_wait_list_promotion = null;

  /**
   * `true` to apply the late cancellation period also to the visits that are booked already, `false` to apply it
   * only to the bookings made after the change.
   *
   * @post post
   * @type {boolean}
   */
  this.is_apply_already_scheduled = false;

  /**
   * Whether a client promoted from the wait list is charged automatically.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_auto_charge_promotion = null;

  /**
   * Whether the automatic charge of a promoted client is chosen by default when a client joins the wait list.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_auto_charge_promotion_default = null;

  /**
   * Whether a session may be booked after its start, during `i_book_in_progress` minutes.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_book_in_progress = null;

  /**
   * Whether class sessions are cancelled automatically when fewer than `i_cancel_attendance` clients are booked.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_cancel_attendance = null;

  /**
   * Whether the clients may cancel their bookings themselves.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_enable_client_cancel = null;

  /**
   * Whether the grace period of `i_grace_period` is on.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_enable_grace_period = null;

  /**
   * Whether the custom booking windows of the client groups, `a_member_group_book_window`, are on.
   *
   * The windows are turned off when the list of the windows is empty.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_member_group_book_window = null;

  /**
   * Whether a client promoted from the wait list after the start of the late cancellation period gets no penalty.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_promote_waive_penalty = null;

  /**
   * Whether the wait list is on.
   *
   * Turning the wait list off turns off its capacity, `is_wait_list_limit`.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_wait = null;

  /**
   * Whether the capacity of the wait list, `i_wait_list_limit`, is on.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_wait_list_limit = null;

  /**
   * Whether a client may join the wait list without paying.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_wait_list_unpaid = null;

  /**
   * Key of the business.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Whether a session cancelled for low attendance stays on the schedule of the clients as cancelled. `false` if the
   * clients no longer see it.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.show_cancel_attendance = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Business_Config_BusinessPolicyModel);

/**
 * @inheritDoc
 */
Wl_Business_Config_BusinessPolicyModel.prototype.config=function()
{
  return {"a_field":{"a_member_group_book_window":{"get":{"result":true},"post":{"post":true,"result":true}},"a_penalty":{"get":{"result":true},"post":{"post":true,"result":true}},"a_return_penalty":{"get":{"result":true}},"a_return_truancy":{"get":{"result":true}},"a_wait_service":{"get":{"result":true},"post":{"post":true,"result":true}},"can_return_penalty":{"get":{"result":true}},"can_return_truancy":{"get":{"result":true}},"i_book_before":{"get":{"result":true},"post":{"post":true,"result":true}},"i_book_future":{"get":{"result":true},"post":{"post":true,"result":true}},"i_book_in_progress":{"get":{"result":true},"post":{"post":true,"result":true}},"i_cancel":{"get":{"result":true},"post":{"post":true,"result":true}},"i_cancel_attendance":{"get":{"result":true},"post":{"post":true,"result":true}},"i_cancel_attendance_check":{"get":{"result":true},"post":{"post":true,"result":true}},"i_grace_period":{"get":{"result":true},"post":{"post":true,"result":true}},"i_promote":{"get":{"result":true},"post":{"post":true,"result":true}},"i_promote_fastest_response":{"get":{"result":true},"post":{"post":true,"result":true}},"i_promote_require_confirm":{"get":{"result":true},"post":{"post":true,"result":true}},"i_wait_list_limit":{"get":{"result":true},"post":{"post":true,"result":true}},"id_book_before":{"get":{"result":true},"post":{"post":true,"result":true}},"id_book_future":{"get":{"result":true},"post":{"post":true,"result":true}},"id_cancel":{"get":{"result":true},"post":{"post":true,"result":true}},"id_cancel_attendance_check":{"get":{"result":true},"post":{"post":true,"result":true}},"id_grace_period":{"get":{"result":true},"post":{"post":true,"result":true}},"id_promote":{"get":{"result":true},"post":{"post":true,"result":true}},"id_promote_fastest_response":{"get":{"result":true},"post":{"post":true,"result":true}},"id_promote_require_confirm":{"get":{"result":true},"post":{"post":true,"result":true}},"id_wait_list_promotion":{"get":{"result":true},"post":{"post":true,"result":true}},"is_apply_already_scheduled":{"post":{"post":true}},"is_auto_charge_promotion":{"get":{"result":true},"post":{"post":true,"result":true}},"is_auto_charge_promotion_default":{"get":{"result":true},"post":{"post":true,"result":true}},"is_book_in_progress":{"get":{"result":true},"post":{"post":true,"result":true}},"is_cancel_attendance":{"get":{"result":true},"post":{"post":true,"result":true}},"is_enable_client_cancel":{"get":{"result":true},"post":{"post":true,"result":true}},"is_enable_grace_period":{"get":{"result":true},"post":{"post":true,"result":true}},"is_member_group_book_window":{"get":{"result":true},"post":{"post":true,"result":true}},"is_promote_waive_penalty":{"get":{"result":true},"post":{"post":true,"result":true}},"is_wait":{"get":{"result":true},"post":{"post":true,"result":true}},"is_wait_list_limit":{"get":{"result":true},"post":{"post":true,"result":true}},"is_wait_list_unpaid":{"get":{"result":true},"post":{"post":true,"result":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"show_cancel_attendance":{"get":{"result":true},"post":{"post":true,"result":true}}}};
};

/**
 * @function
 * @name Wl_Business_Config_BusinessPolicyModel.instanceGet
 * @param {string} k_business Key of the business.
 * @returns {Wl_Business_Config_BusinessPolicyModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Gets the booking, cancellation and wait list policies of a business, and its penalties.
 *
 * The result holds the values of the page "Business Policies" of the setup of the business, the same values that
 * the method POST takes. The result also holds the return-visit policy of the section "Cancellation" of the page,
 * which the method POST does not take: `can_return_penalty`, `can_return_truancy`, `a_return_penalty` and
 * `a_return_truancy`. The current user needs the privilege to edit the business policies in the business.
 *
 * @function
 * @name Wl_Business_Config_BusinessPolicyModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves the booking, cancellation and wait list policies of a business, and its penalties.
 *
 * Only the fields that are sent are changed: a field that is not sent, or is `null`, keeps the value that the
 * business has. The other settings of the business stay as they are. The checks and the values kept while a
 * switch is off are the ones of the page "Business Policies" of the setup of the business. The result holds all
 * the policies and the penalties after the change. The current user needs the privilege to edit the business
 * policies in the business.
 *
 * @function
 * @name Wl_Business_Config_BusinessPolicyModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
