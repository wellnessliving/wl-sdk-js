/**
 * Retrieves the reward rules of the business with their settings.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Reward_Action_ActionList_ActionListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Reward_Action_ActionList_ActionListModel_a_reward_action
   * @property {string[]} a_promotion Keys of the purchase options that earn the points of a rule of the type {@link RsRewardScoreSid}. An empty list for such a rule means all the purchase options. Always an empty list for the rules of the other types.
   * @property {?number} i_cap The maximum number of points that a client may earn by the rule in the period `id_cap`. `0` means that the rule gives no points, `null` means that there is no cap.
   * @property {number} i_count How many times the action is to be done to earn the points.
   * @property {number} i_score The number of points that the rule gives. `0` is a valid value: such a rule is listed too.
   * @property {number} id_cap The period of the cap `i_cap`. One of {@link ADurationSid} constants. `null` if the period is not set.
   * @property {number} id_duration The period in which the action is to be done `i_count` times. One of {@link ADurationSid} constants. `null` if the period is not set.
   * @property {number} id_reward_score The type of the rule. One of {@link RsRewardScoreSid} constants.
   * @property {boolean} is_account_credit `true` if the rule gives account credits, `false` if it gives points.
   * @property {boolean} is_auto_renewal `true` if the rule gives the points every time a purchase option of the referred client auto-renews, `false` if only at the first purchase.
   * @property {boolean} is_public `true` if clients see the rule and may report that they have done its action, `false` if only the staff gives its points. It matters for the rules of the type {@link RsRewardScoreSid} alone.
   * @property {?string} k_class The class or the event of a rule of the type {@link RsRewardScoreSid} or {@link RsRewardScoreSid}. `null` if the rule is of another type, or if any class or event earns the points.
   * @property {?string} k_promotion The purchase option of a rule of the type {@link RsRewardScoreSid}. `null` if the rule is of another type, or if any purchase option earns the points.
   * @property {string} k_reward_action The key of the rule.
   * @property {?string} k_reward_action_category The category of the business that holds the rule. `null` if the rule is in the default category of its type.
   * @property {?string} k_service The appointment type of a rule of the type {@link RsRewardScoreSid}. `null` if the rule is of another type, or if any appointment earns the points.
   * @property {?string} k_shop_product The product of a rule of the type {@link RsRewardScoreSid}. `null` if the rule is of another type, or if any product earns the points.
   * @property {?string} s_title The title of the rule, as the staff typed it. `null` if the rule has no title of its own: the rules of the default types are named by their type.
   */

  /**
   * The reward rules of the business, in the order of the staff page of the rewards.
   *
   * Every element has the following structure:
   *
   * @get result
   * @type {Wl_Reward_Action_ActionList_ActionListModel_a_reward_action[]}
   */
  this.a_reward_action = undefined;

  /**
   * Key of the business whose reward rules are listed.
   *
   * `null` if the client did not send it; such a request is refused as one with a business that does not exist.
   *
   * @get get
   * @type {?string}
   */
  this.k_business = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Reward_Action_ActionList_ActionListModel);

/**
 * @inheritDoc
 */
Wl_Reward_Action_ActionList_ActionListModel.prototype.config=function()
{
  return {"a_field":{"a_reward_action":{"get":{"result":true}},"k_business":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Reward_Action_ActionList_ActionListModel.instanceGet
 * @param {?string} k_business Key of the business whose reward rules are listed. `null` if the client did not send it; such a request is refused as one with a business that does not exist.
 * @returns {Wl_Reward_Action_ActionList_ActionListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Retrieves the reward rules of the business with their settings.
 *
 * Lists the rules that the staff page of the rewards shows: a removed rule, a rule of a type that is hidden or
 * whose service is turned off in the business, and a rule of a type without a default category that lies in no
 * category of the business are left out. Rules with `0` points are listed. The list does not depend on whether the
 * reward program of the business is turned on. Requires the privilege to manage the reward points.
 *
 * @function
 * @name Wl_Reward_Action_ActionList_ActionListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
