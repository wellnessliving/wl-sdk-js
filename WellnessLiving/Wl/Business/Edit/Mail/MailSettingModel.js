/**
 * Returns the email settings of a business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Business_Edit_Mail_MailSettingModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * Key of the business.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Email domain of the business, for example `example.com`.
   *
   * `null` if the business has no email domain.
   *
   * @get result
   * @post result
   * @type {?string}
   */
  this.text_domain = null;

  /**
   * Sender address on the email domain of the business: the part before `@`, for example `info` for
   * `info@example.com`.
   *
   * In a POST request: the new part before `@`, at most 64 characters, and at most 255 characters together with `@`
   * and the email domain. The email domain of the business must be verified. An empty string removes the sender
   * address. `null` if it is not sent: the sender address is kept.
   *
   * In the result: the saved part before `@`. `null` if the business has no email domain, or no sender address
   * on it.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.text_domain_mail = null;

  /**
   * Reply-to email address of the business.
   *
   * In a POST request: the new address, at most 255 characters. A valid email address, or an empty string while
   * the business has no address yet: an address that is set cannot be removed. `null` if it is not sent: the
   * address is kept.
   *
   * In the result: the saved address. An empty string if the business has no address.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.text_reply_mail = null;

  /**
   * Sender name of the email that the business sends (the name in the "From" field).
   *
   * In a POST request: the new name, at most 255 characters. An empty string is allowed. `null` if it is not sent:
   * the name is kept.
   *
   * In the result: the saved name. An empty string if the business has no sender name.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.text_reply_name = null;

  /**
   * Email signature of the business in the current language, in the markup of the visual editor. The emails of the
   * business show it converted to HTML.
   *
   * In a POST request: the new signature, at most 402400 characters. `null` if it is not sent: the signature is
   * kept.
   *
   * In the result: the saved signature. An empty string if the business has no signature.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.xml_signature = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Business_Edit_Mail_MailSettingModel);

/**
 * @inheritDoc
 */
Wl_Business_Edit_Mail_MailSettingModel.prototype.config=function()
{
  return {"a_field":{"k_business":{"get":{"get":true},"post":{"get":true}},"text_domain":{"get":{"result":true},"post":{"result":true}},"text_domain_mail":{"get":{"result":true},"post":{"post":true,"result":true}},"text_reply_mail":{"get":{"result":true},"post":{"post":true,"result":true}},"text_reply_name":{"get":{"result":true},"post":{"post":true,"result":true}},"xml_signature":{"get":{"result":true},"post":{"post":true,"result":true}}}};
};

/**
 * Returns the email settings of a business.
 *
 * Returns the sender name, the reply-to email address, the email signature in the current language, and the
 * sender address on the email domain of the business with the name of that domain. The values are returned as
 * they are saved: an empty sender name or an empty signature stays empty.
 *
 * @function
 * @name Wl_Business_Edit_Mail_MailSettingModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves the email settings of a business.
 *
 * Saves only the properties that are sent: a property that is not sent keeps its value. Nothing is saved if any
 * of the sent properties is invalid. If the reply-to email address was verified, or was being verified, a new
 * address ends that verification, and the new address has to be verified again. Returns the saved values, as the
 * GET request does.
 *
 * @function
 * @name Wl_Business_Edit_Mail_MailSettingModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
