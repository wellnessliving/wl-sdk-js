/**
 * Deletes a class or an event.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Classes_ClassDeleteModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * The keys of the schedules of the class or the event that this call removed, an empty list if it had none. A
   * schedule that was removed before the call is not in the list.
   *
   * @delete result
   * @type {string[]}
   */
  this.a_class_period = undefined;

  /**
   * @typedef {{}} Wl_Classes_ClassDeleteModel_a_point_refund
   * @property {number} i_score The points returned to the client.
   * @property {string} k_login_prize The key of the claimed prize.
   * @property {string} k_reward_prize The key of the removed reward prize that the client claimed. One of the prizes of {@link Wl_Classes_ClassDeleteModel.a_reward_prize}.
   * @property {string} uid The key of the client.
   */

  /**
   * The claimed prizes of the clients whose points are returned, because the reward prize that they claimed is
   * removed. An empty list if there are none. Each element has the following structure:
   *
   * @delete result
   * @type {Wl_Classes_ClassDeleteModel_a_point_refund[]}
   */
  this.a_point_refund = undefined;

  /**
   * @typedef {{}} Wl_Classes_ClassDeleteModel_a_reward_prize
   * @property {string} k_reward_prize The key of the removed reward prize.
   * @property {string} text_description The description of the removed reward prize.
   */

  /**
   * The reward prizes that give the class or the event for free and are removed with it, an empty list if there
   * are none. Each element has the following structure:
   *
   * @delete result
   * @type {Wl_Classes_ClassDeleteModel_a_reward_prize[]}
   */
  this.a_reward_prize = undefined;

  /**
   * The number of the deleted staff notes: the default note of the class, the notes of its schedules and the notes
   * of its sessions.
   *
   * @delete result
   * @type {number}
   */
  this.i_staff_note = undefined;

  /**
   * `true` if the deleted item is an event, `false` if it is a class.
   *
   * @delete result
   * @type {boolean}
   */
  this.is_event = undefined;

  /**
   * The key of the business of the class or the event.
   *
   * @delete get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the class or the event to delete.
   *
   * @delete get
   * @type {string}
   */
  this.k_class = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Classes_ClassDeleteModel);

/**
 * @inheritDoc
 */
Wl_Classes_ClassDeleteModel.prototype.config=function()
{
  return {"a_field":{"a_class_period":{"delete":{"result":true}},"a_point_refund":{"delete":{"result":true}},"a_reward_prize":{"delete":{"result":true}},"i_staff_note":{"delete":{"result":true}},"is_event":{"delete":{"result":true}},"k_business":{"delete":{"get":true}},"k_class":{"delete":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Classes_ClassDeleteModel.instanceGet
 * @param {string} k_business The key of the business of the class or the event.
 * @returns {Wl_Classes_ClassDeleteModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Deletes a class or an event.
 *
 * The class or the event and all its schedules are marked as removed, the reward prizes that give it for free are
 * removed, the points of the clients who claimed such a prize are returned, and the staff notes of the class, its
 * schedules and its sessions are deleted. No client is emailed. The delete is refused while any visit of the class
 * or the event (a booking or a place on the wait list) is not cancelled. A class or an event that is already
 * deleted is refused as one that does not exist, so a repeated call deletes nothing. Returns what the delete
 * removed or changed.
 *
 * @function
 * @name Wl_Classes_ClassDeleteModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */
