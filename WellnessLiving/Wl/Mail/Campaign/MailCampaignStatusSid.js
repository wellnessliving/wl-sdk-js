/**
 * Possible statuses of the mail campaigns.
 *
 * Last ID: 4
 */
function Wl_Mail_Campaign_MailCampaignStatusSid()
{
  // Empty constructor.
}

/**
 * Email campaign is sent but has no successfully delivered emails.
 *
 * @type {number}
 */
Wl_Mail_Campaign_MailCampaignStatusSid.BOUNCED = 4;

/**
 * Email campaign is sent but all emails are not delivered due to mail server errors.
 *
 * @type {number}
 */
Wl_Mail_Campaign_MailCampaignStatusSid.FAIL = 3;

/**
 * Email campaign will be sent in the future.
 *
 * @type {number}
 */
Wl_Mail_Campaign_MailCampaignStatusSid.FUTURE = 2;

/**
 * Email campaign is sent.
 *
 * @type {number}
 */
Wl_Mail_Campaign_MailCampaignStatusSid.PAST = 1;
