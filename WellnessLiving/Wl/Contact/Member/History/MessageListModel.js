/**
 * Lists the messages that the business sent to the client in the period.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Contact_Member_History_MessageListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Contact_Member_History_MessageListModel_a_message
   * @property {string} dtu_date Date and time of the message, in UTC. For a sent e-mail it is the time when the e-mail was sent.
   * @property {number} id_contact_method Channel of the message: e-mail, SMS or push notification. One of {@link Wl_Contact_ContactSid} constants.
   * @property {number} id_mail Type of the message. One of {@link RsMailSid} constants.
   * @property {?number} id_mail_history Status of an e-mail. One of {@link RsMailHistorySid} constants. `null` if the message is not an e-mail.
   * @property {?number} id_push_status Status of a push notification. One of {@link Core_Push_StatusSid} constants. `null` if the message is not a push notification.
   * @property {?number} id_sms_status Status of an SMS. One of {@link Core_Sms_SmsStatusSid} constants. `null` if the message is not an SMS.
   * @property {?string} k_mail_pattern_live Key of the campaign that sent the message. `null` if the message was sent without a campaign.
   * @property {string} text_reason Reason why the message was not delivered. An empty string if there is no such reason.
   * @property {string} text_status Title of the status of the message.
   * @property {string} text_title Name of the message: the name of the campaign, of the automation or of the notification.
   */

  /**
   * Messages of the requested page, the newest first.
   *
   * @get result
   * @type {Wl_Contact_Member_History_MessageListModel_a_message[]}
   */
  this.a_message = undefined;

  /**
   * Last day of the period of the messages, in the format `YYYY-MM-DD`, the day included.
   *
   * The days are the days of the business. Required. The period is at most
   * `PERIOD_DAY_MAX` days long.
   *
   * @get get
   * @type {string}
   */
  this.dl_end = "";

  /**
   * First day of the period of the messages, in the format `YYYY-MM-DD`, the day included.
   *
   * The days are the days of the business. Required.
   *
   * @get get
   * @type {string}
   */
  this.dl_start = "";

  /**
   * Number of the messages of the period, the page not applied.
   *
   * A client knows by it how many pages the list has, see `PAGE_SIZE`. `0` while the client
   * has no messages in the period. The history of one channel is read up to
   * `i_limit` messages, the newest first, so a longer history is cut: the count is the
   * number of the messages read, and the older messages of that channel are not listed.
   *
   * @get result
   * @type {number}
   */
  this.i_count = undefined;

  /**
   * Number of the page to return, `1` for the first one.
   *
   * A page beyond the end of the list is empty, while {@link Wl_Contact_Member_History_MessageListModel.i_count} still tells how many
   * messages the period has.
   *
   * @get get
   * @type {number}
   */
  this.i_page = 1;

  /**
   * Key of the business whose messages to list.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the client whose messages to list.
   *
   * @get get
   * @type {string}
   */
  this.uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Contact_Member_History_MessageListModel);

/**
 * @inheritDoc
 */
Wl_Contact_Member_History_MessageListModel.prototype.config=function()
{
  return {"a_field":{"a_message":{"get":{"result":true}},"dl_end":{"get":{"get":true}},"dl_start":{"get":{"get":true}},"i_count":{"get":{"result":true}},"i_page":{"get":{"get":true}},"k_business":{"get":{"get":true}},"uid":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Contact_Member_History_MessageListModel.instanceGet
 * @param {string} k_business Key of the business whose messages to list.
 * @returns {Wl_Contact_Member_History_MessageListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Lists the messages that the business sent to the client in the period.
 *
 * The list is paged: a page holds `PAGE_SIZE` messages, and the page with the number
 * {@link Wl_Contact_Member_History_MessageListModel.i_page} is returned, the newest messages first. The messages of the same moment are
 * ordered by the channel. The current user must be a staff member of the business who may see the client
 * report or the profile of the client.
 *
 * @function
 * @name Wl_Contact_Member_History_MessageListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
