/**
 * Removes a custom leaderboard.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Reward_Board_BoardWriteModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Reward_Board_BoardWriteModel_a_reward_board
   * @property {string} dl_end The last day of the leaderboard, a date in MySQL format, for example `2026-12-31`.
   * @property {string} dl_start The first day of the leaderboard, a date in MySQL format, for example `2026-12-01`.
   * @property {boolean} is_active `true` if the clients see the leaderboard, `false` if it is turned off.
   * @property {boolean} is_subtract `true` if the points that the clients spent are subtracted from the points that they earned, `false` if the earned points are shown as they are.
   * @property {string} k_reward_board The key of the leaderboard: the key of the new one when a new leaderboard is created.
   * @property {string} text_title The title of the leaderboard as plain text, in the language of the request, or in the nearest language that the leaderboard has a title in. An empty string if the leaderboard has no title in any language.
   */

  /**
   * The leaderboard as it is saved:
   *
   * @post result
   * @type {Wl_Reward_Board_BoardWriteModel_a_reward_board}
   */
  this.a_reward_board = undefined;

  /**
   * The last day of the leaderboard, a date in MySQL format, for example `2026-12-31`.
   *
   * Required when a new leaderboard is created. `null` keeps the saved date of an existing leaderboard.
   *
   * @post post
   * @type {?string}
   */
  this.dl_end = null;

  /**
   * The first day of the leaderboard, a date in MySQL format, for example `2026-12-01`.
   *
   * Required when a new leaderboard is created. It may not be later than the last day. `null` keeps the saved date of
   * an existing leaderboard.
   *
   * @post post
   * @type {?string}
   */
  this.dl_start = null;

  /**
   * `true` to show the leaderboard to the clients, `false` to turn it off.
   *
   * `null` keeps the saved value of an existing leaderboard; a new leaderboard is turned on.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_active = null;

  /**
   * `true` to subtract the points that the clients spent from the points that they earned, `false` to show the
   * earned points as they are.
   *
   * `null` keeps the saved value of an existing leaderboard; a new leaderboard shows the earned points as they are.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_subtract = null;

  /**
   * The key of the business of the leaderboard.
   *
   * @delete get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the leaderboard.
   *
   * `null` creates a new leaderboard (POST). Required to remove a leaderboard (DELETE).
   *
   * @delete get
   * @post get
   * @type {?string}
   */
  this.k_reward_board = null;

  /**
   * The title of the leaderboard as plain text, saved in the language of the request.
   *
   * Required when a new leaderboard is created. `null` keeps the saved title of an existing leaderboard.
   *
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Reward_Board_BoardWriteModel);

/**
 * @inheritDoc
 */
Wl_Reward_Board_BoardWriteModel.prototype.config=function()
{
  return {"a_field":{"a_reward_board":{"post":{"result":true}},"dl_end":{"post":{"post":true}},"dl_start":{"post":{"post":true}},"is_active":{"post":{"post":true}},"is_subtract":{"post":{"post":true}},"k_business":{"delete":{"get":true},"post":{"get":true}},"k_reward_board":{"delete":{"get":true},"post":{"get":true}},"text_title":{"post":{"post":true}}}};
};

/**
 * Removes a custom leaderboard.
 *
 * Removes the leaderboard and its titles in all the languages for good: a removed leaderboard can not be restored.
 * The points of the clients are not changed.
 *
 * @function
 * @name Wl_Reward_Board_BoardWriteModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Creates a custom leaderboard, or changes an existing one.
 *
 * Without the key of a leaderboard, a new leaderboard is created: the title and both dates are required, and the
 * new leaderboard is turned on unless `is_active` says otherwise. With the key, only the sent fields are changed
 * and the others keep their saved values, so the same call turns a leaderboard on or off by `is_active` alone. The
 * title is saved in the language of the request. The first day of the leaderboard may not be later than its last
 * day, whether the dates are sent or saved. Returns the leaderboard as it is saved.
 *
 * @function
 * @name Wl_Reward_Board_BoardWriteModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
