/**
 * Returns the domain verification status for the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Mail_Domain_MailDomainStatusModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Mail_Domain_MailDomainStatusModel_a_dns_record
   * @property {number} id_status Verification status of the record. One of {@link Wl_Mail_Domain_DomainVerifyStatusSid} constants.
   * @property {number} id_token Kind of the record. One of {@link Wl_Mail_Domain_DomainTokenTypeSid} constants: the verification of the domain for the `TXT` record, a DKIM key for a `CNAME` record.
   * @property {string} text_host Name (host) of the record. For example `_amazonses.example.com` for the `TXT` record and `abc123._domainkey.example.com` for a `CNAME` record.
   * @property {string} text_type Type of the DNS record: `TXT` or `CNAME`.
   * @property {string} text_value Value of the record. For example `pmBGN/7MjnfhTKUZ06Enqq1PeGUaOkw8lGhcfwefcHU=` for the `TXT` record and `abc123.dkim.amazonses.com` for a `CNAME` record.
   */

  /**
   * DNS records that the person adds at the DNS host of the email domain of the business, so that the domain is
   * verified, each with its current verification status. The type, the name and the value of each record are
   * entered as they are given here.
   *
   * Empty if the business has no email domain, or if the current user may not edit the email settings of the
   * business ({@link Wl_Mail_Domain_MailDomainStatusModel.is_domain_settings_access} is `false`).
   *
   * @get result
   * @type {Wl_Mail_Domain_MailDomainStatusModel_a_dns_record[]}
   */
  this.a_dns_record = undefined;

  /**
   * Indicates if the current user has access to Setup > Business > Email Settings.
   * `true` if the user may follow the domain verification link.
   * `false` if the user should be directed to ask an administrator instead.
   *
   * @get result
   * @type {boolean}
   */
  this.is_domain_settings_access = undefined;

  /**
   * Indicates if the business email domain is verified.
   * `true` if the domain is configured and its status is {@link Wl_Mail_Domain_DomainVerifyStatusSid}.
   *
   * @get result
   * @type {boolean}
   */
  this.is_domain_verified = undefined;

  /**
   * Business key.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Reply-to email address emails of this business are answered to.
   *
   * The address built from the verified email domain when the business has one, because a verified
   * domain takes over the reply-to address: Setup > Business > Email Settings then shows the domain
   * address instead of the business reply-to field. The business reply-to setting otherwise.
   *
   * Empty if the business has neither on file.
   *
   * @get result
   * @type {string}
   */
  this.text_mail_reply = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Mail_Domain_MailDomainStatusModel);

/**
 * @inheritDoc
 */
Wl_Mail_Domain_MailDomainStatusModel.prototype.config=function()
{
  return {"a_field":{"a_dns_record":{"get":{"result":true}},"is_domain_settings_access":{"get":{"result":true}},"is_domain_verified":{"get":{"result":true}},"k_business":{"get":{"get":true}},"text_mail_reply":{"get":{"result":true}}}};
};

/**
 * @function
 * @name Wl_Mail_Domain_MailDomainStatusModel.instanceGet
 * @param {string} k_business Business key.
 * @returns {Wl_Mail_Domain_MailDomainStatusModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the domain verification status for the business.
 *
 * The current user must have access to the backend of the business. The DNS records of the domain are returned
 * only to a user who may edit the email settings of the business; the other users get the status and the
 * reply-to address alone.
 *
 * @function
 * @name Wl_Mail_Domain_MailDomainStatusModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
