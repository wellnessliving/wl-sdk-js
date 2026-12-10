/**
 * Retrieves a list of activity items to show in user profile, optionally of one group of types and with details.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Profile_Activity_ListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,uid";

  /**
   * An array listing client activities, where each activity is provided as an ID number.
   *
   * The order of items in this array is the order in which the elements should be displayed.
   *
   * @get result
   * @type {string[]}
   */
  this.a_activity = undefined;

  /**
   * @typedef {{}} Wl_Profile_Activity_ListModel_a_activity_detail
   * @property {string} dtu_date The date and time of the activity in UTC in MySQL format, for example `2026-03-29 14:03:01`. The same value   as {@link Wl_Profile_Activity_ElementModel.dt_date_gmt} gives for this activity.
   * @property {number} id_type The type of the activity. One of {@link RsLoginActivityTypeSid} constants.
   * @property {?string} k_id Key of the object of the activity, for example the class of a cancel of a class. `null` if the activity has   no object.
   * @property {string} k_login_activity Key of the activity.
   * @property {string} text_message The description of the activity: what was done and by whom, the same text that   {@link Wl_Profile_Activity_ElementModel.s_message} gives for this activity. Empty if the activity is corrupted and its   description can not be made.
   */

  /**
   * The details of the activities of {@link Wl_Profile_Activity_ListModel.a_activity}: one row for each of them, in the same order.
   *
   * Empty if {@link Wl_Profile_Activity_ListModel.is_detail} is `false` or {@link Wl_Profile_Activity_ListModel.a_activity} is empty. Each row:
   *
   * @get result
   * @type {Wl_Profile_Activity_ListModel_a_activity_detail[]}
   */
  this.a_activity_detail = undefined;

  /**
   * Ending date of the date range. Optional.
   *
   * This is local business timezone date. This day is included in the result.
   *
   * @get get
   * @type {string}
   */
  this.dl_end = "";

  /**
   * Starting date of the date range. Optional.
   *
   * This is local business timezone date. This day is included in the result.
   *
   * @get get
   * @type {string}
   */
  this.dl_start = "";

  /**
   * The group of the types of the activities to list. One of {@link Wl_Profile_Activity_LoginActivityFilterSid} constants.
   *
   * Only the activities of the types of this group are listed, among the types that the current user may see.
   * `0` to list the activities of every type that the current user may see.
   *
   * @get get
   * @see Wl_Profile_Activity_LoginActivityFilterSid
   * @type {number}
   */
  this.id_login_activity_filter = 0;

  /**
   * Whether to return the details of the listed activities in {@link Wl_Profile_Activity_ListModel.a_activity_detail}.
   *
   * `true` to return them, `false` to return the keys of the activities in {@link Wl_Profile_Activity_ListModel.a_activity} alone.
   *
   * @get get
   * @type {boolean}
   */
  this.is_detail = false;

  /**
   * The key of the business to show information for.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the client to show information for.
   *
   * @get get
   * @type {string}
   */
  this.uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Profile_Activity_ListModel);

/**
 * @inheritDoc
 */
Wl_Profile_Activity_ListModel.prototype.config=function()
{
  return {"a_field":{"a_activity":{"get":{"result":true}},"a_activity_detail":{"get":{"result":true}},"dl_end":{"get":{"get":true}},"dl_start":{"get":{"get":true}},"id_login_activity_filter":{"get":{"get":true}},"is_detail":{"get":{"get":true}},"k_business":{"get":{"get":true}},"uid":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Profile_Activity_ListModel.instanceGet
 * @param {string} k_business The key of the business to show information for.
 * @param {string} uid The key of the client to show information for.
 * @returns {Wl_Profile_Activity_ListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Retrieves a list of activity items to show in user profile, optionally of one group of types and with details.
 *
 * Returns the client's activity history for the specified business, filtered by an optional
 * date range and an optional group of activity types. Requires profile-view access and respects
 * activity-type visibility rules for the requesting user. On request, also returns the details of
 * every listed item: its date, type, object and description.
 *
 * @function
 * @name Wl_Profile_Activity_ListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
