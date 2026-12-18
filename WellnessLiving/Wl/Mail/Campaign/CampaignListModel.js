/**
 * Lists the campaigns of the business created in the range of the dates.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Mail_Campaign_CampaignListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Mail_Campaign_CampaignListModel_a_campaign
   * @property {string} dtl_create Date and time when the campaign was created, in the time zone of the business.
   * @property {string} dtl_send Date and time when the campaign was sent or is to be sent, in the time zone of the business.
   * @property {number} i_bounced Number of the bounced e-mails. `0` for an SMS or a push notification campaign.
   * @property {number} i_click_total Number of the clicks on the links of the e-mails, several clicks of one recipient included. `0` for an SMS or a push notification campaign.
   * @property {number} i_click_unique Number of the recipients who clicked on a link of the e-mail. `0` for an SMS or a push notification campaign.
   * @property {number} i_delivered Number of the delivered messages.
   * @property {number} i_fail Number of the messages that were not delivered.
   * @property {number} i_open Number of the opened e-mails. `0` for an SMS or a push notification campaign.
   * @property {number} i_recipient Number of the recipients of the campaign.
   * @property {number} i_unsubscribe Number of the recipients who unsubscribed by the link of the e-mail. `0` for an SMS or a push notification campaign.
   * @property {number} id_form Channel of the campaign. One of {@link RsMailFormSid} constants.
   * @property {number} id_status Status of the campaign. One of {@link Wl_Mail_Campaign_MailCampaignStatusSid} constants.
   * @property {string} k_mail_pattern_live Key of the campaign.
   * @property {string} text_subject Subject of the campaign as it is stored, the merge tags not replaced. It may be empty, above all for an SMS or a push notification campaign.
   * @property {string} text_title Name of the campaign.
   * @property {?string} uid_create Key of the user who created the campaign.
   */

  /**
   * Campaigns created in the range of the dates, the newest first.
   *
   * A campaign sent by several channels is listed once for each channel. The campaigns of the same moment are
   * ordered by the key of the campaign, and then by the channel.
   *
   * @get result
   * @type {Wl_Mail_Campaign_CampaignListModel_a_campaign[]}
   */
  this.a_campaign = undefined;

  /**
   * Last day of the range of the dates of creation of the campaigns, in the time zone of the business.
   *
   * Required. A malformed date and a date before {@link Wl_Mail_Campaign_CampaignListModel.dl_start} are refused.
   *
   * @get get
   * @type {string}
   */
  this.dl_end = "";

  /**
   * First day of the range of the dates of creation of the campaigns, in the time zone of the business.
   *
   * Required. A malformed date is refused.
   *
   * @get get
   * @type {string}
   */
  this.dl_start = "";

  /**
   * Key of the business whose campaigns to list.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Part of the name of the campaign to search, the case ignored.
   *
   * At most 64 bytes. An empty string to list the campaigns with any name.
   *
   * @get get
   * @type {string}
   */
  this.text_search = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Mail_Campaign_CampaignListModel);

/**
 * @inheritDoc
 */
Wl_Mail_Campaign_CampaignListModel.prototype.config=function()
{
  return {"a_field":{"a_campaign":{"get":{"result":true}},"dl_end":{"get":{"get":true}},"dl_start":{"get":{"get":true}},"k_business":{"get":{"get":true}},"text_search":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Mail_Campaign_CampaignListModel.instanceGet
 * @param {string} k_business Key of the business whose campaigns to list.
 * @returns {Wl_Mail_Campaign_CampaignListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Lists the campaigns of the business created in the range of the dates.
 *
 * Every campaign comes with its channel, status, dates, creator and counts of the messages, the same as the
 * "Marketing Campaigns" report shows. The counts are computed at the moment of the call. A campaign without a
 * name is not listed, and the SMS and push notification campaigns are listed only while the business has an
 * active "Marketing Suite" subscription. The current user must be an active staff member of the business with
 * the access to the reports of the campaigns.
 *
 * @function
 * @name Wl_Mail_Campaign_CampaignListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
