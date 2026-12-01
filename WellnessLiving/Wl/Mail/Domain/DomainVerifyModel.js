/**
 * Saves the email domain of the business and returns the DNS records that verify it.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Mail_Domain_DomainVerifyModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Mail_Domain_DomainVerifyModel_a_dns_record
   * @property {number} id_status Verification status of the record. One of {@link Wl_Mail_Domain_DomainVerifyStatusSid} constants.
   * @property {number} id_token Kind of the record. One of {@link Wl_Mail_Domain_DomainTokenTypeSid} constants: the verification of the domain for the `TXT` record, a DKIM key for a `CNAME` record.
   * @property {string} text_host Name (host) of the record. For example `_amazonses.example.com` for the `TXT` record and `abc123._domainkey.example.com` for a `CNAME` record.
   * @property {string} text_type Type of the DNS record: `TXT` or `CNAME`.
   * @property {string} text_value Value of the record. For example `pmBGN/7MjnfhTKUZ06Enqq1PeGUaOkw8lGhcfwefcHU=` for the `TXT` record and `abc123.dkim.amazonses.com` for a `CNAME` record.
   */

  /**
   * DNS records that the person adds at the DNS host of the saved domain, so that the domain is verified. The type,
   * the name and the value of each record are entered as they are given here.
   *
   * Empty if nothing was saved: the domain was to be copied from another business of the same franchise, and that
   * business removed it while the request ran.
   *
   * @post result
   * @type {Wl_Mail_Domain_DomainVerifyModel_a_dns_record[]}
   */
  this.a_dns_record = undefined;

  /**
   * Business key.
   *
   * @post post
   * @type {string}
   */
  this.k_business = "";

  /**
   * Domain name, for example `example.com`.
   *
   * @post post
   * @type {string}
   */
  this.text_domain = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Mail_Domain_DomainVerifyModel);

/**
 * @inheritDoc
 */
Wl_Mail_Domain_DomainVerifyModel.prototype.config=function()
{
  return {"a_field":{"a_dns_record":{"post":{"result":true}},"k_business":{"post":{"post":true}},"text_domain":{"post":{"post":true}}}};
};

/**
 * Saves the email domain of the business and returns the DNS records that verify it.
 *
 * The domain replaces the earlier domain of the business, if there is one. Where another business of the same
 * franchise already has this domain and its verification has not failed, its DNS records and its status are
 * copied; otherwise new records are requested from Amazon SES, and the domain waits for the verification, which is
 * checked in the background. A domain that a business outside the franchise has is refused.
 *
 * @function
 * @name Wl_Mail_Domain_DomainVerifyModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
