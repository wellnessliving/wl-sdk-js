/**
 * Lists the messages that the campaign sent and the delivery status of each one.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Mail_Campaign_CampaignRecipientListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Mail_Campaign_CampaignRecipientListModel_a_recipient
   * @property {string} dtu_date Date and time of the message record, in UTC.
   * @property {number} id_contact_method Channel of the message: e-mail, SMS or push notification. One of {@link Wl_Contact_ContactSid} constants.
   * @property {?number} id_mail_history Status of an e-mail. One of {@link RsMailHistorySid} constants. `null` if the message is not an e-mail.
   * @property {?number} id_push_status Status of a push notification. One of {@link Core_Push_StatusSid} constants. `null` if the message is not a push notification.
   * @property {?number} id_sms_status Status of an SMS. One of {@link Core_Sms_SmsStatusSid} constants. `null` if the message is not an SMS.
   * @property {string} text_name Full name of the recipient. An empty string if the user does not exist any more.
   * @property {string} text_reason Reason why the message was not delivered. An empty string if there is no such reason.
   * @property {string} text_status Title of the status of the message.
   * @property {string} uid Key of the recipient.
   */

  /**
   * Messages of the campaign on the requested page, the newest first.
   *
   * @get result
   * @type {Wl_Mail_Campaign_CampaignRecipientListModel_a_recipient[]}
   */
  this.a_recipient = undefined;

  /**
   * Number of the messages of the campaign, the page not applied.
   *
   * A client knows by it how many pages the list has, see `PAGE_SIZE`. `0` while
   * the campaign sent no message. The history of one channel is read up to `i_limit`
   * messages, the newest first, so a longer history is cut: the count is the number of the messages read, and the
   * older messages of that channel are not listed.
   *
   * @get result
   * @type {number}
   */
  this.i_count = undefined;

  /**
   * Number of the page to return, `1` for the first one.
   *
   * A page beyond the end of the list is empty, while {@link Wl_Mail_Campaign_CampaignRecipientListModel.i_count} still tells how
   * many messages the campaign has.
   *
   * @get get
   * @type {number}
   */
  this.i_page = 1;

  /**
   * Key of the business of the campaign.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the campaign whose recipients to list.
   *
   * @get get
   * @type {string}
   */
  this.k_mail_pattern_live = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Mail_Campaign_CampaignRecipientListModel);

/**
 * @inheritDoc
 */
Wl_Mail_Campaign_CampaignRecipientListModel.prototype.config=function()
{
  return {"a_field":{"a_recipient":{"get":{"result":true}},"i_count":{"get":{"result":true}},"i_page":{"get":{"get":true}},"k_business":{"get":{"get":true}},"k_mail_pattern_live":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Mail_Campaign_CampaignRecipientListModel.instanceGet
 * @param {string} k_business Key of the business of the campaign.
 * @returns {Wl_Mail_Campaign_CampaignRecipientListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Lists the messages that the campaign sent and the delivery status of each one.
 *
 * The list is paged: a page holds `PAGE_SIZE` messages, and the page with the
 * number {@link Wl_Mail_Campaign_CampaignRecipientListModel.i_page} is returned, the newest messages first. The messages of the
 * same moment are ordered by the recipient. An e-mail that was sent to an address without a user is not listed.
 * The current user must be a staff member of the business, and the plan of the business must give the access to
 * the campaigns.
 *
 * @function
 * @name Wl_Mail_Campaign_CampaignRecipientListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
