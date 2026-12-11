/**
 * Reads the template of one notification of a business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Mail_Pattern_Edit_MailPatternEditorModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "id_mail,k_business,k_mail_pattern";

  /**
   * The settings of the notification type to change. Keys are the names of the settings, as
   * {@link Wl_Mail_Pattern_Edit_MailPatternEditorModel.a_template} returns them in `a_config`; a setting that is not sent keeps its value.
   *
   * A setting whose name starts with `a_` is a list. The setting `a_before` is the list of the reminders, each an
   * array with the integer `i_before` and the unit `id_duration_delay` (one of the constants `MINUTE`, `HOUR` and
   * `DAY` of {@link ADurationSid}). Any other setting is a string; `true` and `false` are taken as `'1'` and `'0'`.
   * A list may have at most `LIST_MAX` items, and a string at most 1024 bytes.
   *
   * `null` to keep all the settings.
   *
   * @post post
   * @type {?{}}
   */
  this.a_config = null;

  /**
   * The client types to whom the notification is sent, when {@link Wl_Mail_Pattern_Edit_MailPatternEditorModel.is_login_type} is
   * `true`. Each item is the key of an active client type of the business.
   *
   * `null` to keep the stored list.
   *
   * @post post
   * @type {?string[]}
   */
  this.a_login_type = null;

  /**
   * The client groups to whom the notification is sent, when {@link Wl_Mail_Pattern_Edit_MailPatternEditorModel.is_member_group} is
   * `true`. Each item is the key of a client group of the business.
   *
   * `null` to keep the stored list.
   *
   * @post post
   * @type {?string[]}
   */
  this.a_member_group = null;

  /**
   * @typedef {{}} Wl_Mail_Pattern_Edit_MailPatternEditorModel_a_template
   * @property {{}} a_config The settings of the notification type: keys are the names of the settings, values are their values. A setting that the template does not store has its default value. See {@link Wl_Mail_Pattern_Edit_MailPatternEditorModel.a_config} for the form of the values.
   * @property {string[]} a_login_type The keys of the client types to whom the notification is sent.
   * @property {string[]} a_member_group The keys of the client groups to whom the notification is sent.
   * @property {number} i_delay The delay of the sending, in the units of `id_duration_delay`.
   * @property {number} id_duration_delay The unit of the delay. One of {@link ADurationSid} constants. `0` if the delay has no unit.
   * @property {number} id_mail_copy_business How a copy of the email is sent to the business. One of {@link RsMailCopySid} constants. `0` if no copy is sent.
   * @property {number} id_mail_copy_staff How a copy of the email is sent to the staff member. One of {@link RsMailCopySid} constants. `0` if no copy is sent.
   * @property {boolean} is_login_type `true` if the notification is sent only to the client types of `a_login_type`.
   * @property {boolean} is_mail `true` if the notification is sent by email.
   * @property {boolean} is_member_group `true` if the notification is sent only to the client groups of `a_member_group`.
   * @property {boolean} is_push `true` if the notification is sent as a push notification.
   * @property {boolean} is_sms `true` if the notification is sent by SMS.
   * @property {string} s_business_mail The addresses that get the copy of the email for the business.
   * @property {string} s_business_name The name of the sender of the email.
   * @property {string} s_business_reply The address to which the client replies.
   * @property {string} s_describe The description of the notification.
   * @property {string} s_html The HTML of the email.
   * @property {string} s_push The text of the push notification.
   * @property {string} s_sms The text of the SMS.
   * @property {string} s_subject The subject of the email.
   * @property {string} s_text The plain text of the email.
   */

  /**
   * The template as it is stored, after the change for a POST request:
   *
   * @get result
   * @post result
   * @type {Wl_Mail_Pattern_Edit_MailPatternEditorModel_a_template}
   */
  this.a_template = undefined;

  /**
   * The delay of the sending, in the units of {@link Wl_Mail_Pattern_Edit_MailPatternEditorModel.id_duration_delay}.
   *
   * `null` to keep the stored delay.
   *
   * @post post
   * @type {?number}
   */
  this.i_delay = null;

  /**
   * The unit of the delay. One of {@link ADurationSid} constants. `0` if the delay has no unit.
   *
   * `null` to keep the stored unit.
   *
   * @post post
   * @see ADurationSid
   * @type {?number}
   */
  this.id_duration_delay = null;

  /**
   * The notification type. One of {@link RsMailSid} constants.
   *
   * Only a notification that the clients get is accepted: the notifications of the staff and of the automated
   * marketing are refused.
   *
   * `null` when it is not passed: the request is then refused.
   *
   * @get get
   * @post get
   * @see RsMailSid
   * @type {?number}
   */
  this.id_mail = 22;

  /**
   * How a copy of the email is sent to the business. One of {@link RsMailCopySid} constants. `0` if no copy is
   * sent.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @see RsMailCopySid
   * @type {?number}
   */
  this.id_mail_copy_business = null;

  /**
   * How a copy of the email is sent to the staff member. One of {@link RsMailCopySid} constants. `0` if no copy is
   * sent.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @see RsMailCopySid
   * @type {?number}
   */
  this.id_mail_copy_staff = null;

  /**
   * `true` if the notification is sent only to the client types of {@link Wl_Mail_Pattern_Edit_MailPatternEditorModel.a_login_type},
   * `false` if it is not limited by the client type.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_login_type = null;

  /**
   * `true` if the notification is sent by email, `false` otherwise.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_mail = null;

  /**
   * `true` if the notification is sent only to the client groups of {@link Wl_Mail_Pattern_Edit_MailPatternEditorModel.a_member_group},
   * `false` if it is not limited by the client group.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_member_group = null;

  /**
   * `true` if the notification is sent as a push notification, `false` otherwise.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_push = null;

  /**
   * `true` to apply the change also to the notifications that are already planned to be sent, `false` to apply it
   * only to the notifications planned after the change.
   *
   * `true` is accepted only for a template that the business already has, of a notification type that allows it.
   *
   * @post post
   * @type {boolean}
   */
  this.is_send_affected = false;

  /**
   * `true` if the notification is sent by SMS, `false` otherwise.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_sms = null;

  /**
   * `true` if the business agrees that the SMS of the notification may cost more: it is longer than one SMS or has
   * variables. `false` if the business did not agree: the change is then refused when the SMS may cost more and the
   * business pays for such messages.
   *
   * @post post
   * @type {boolean}
   */
  this.is_sms_confirm = false;

  /**
   * Key of the business whose template is read or changed.
   *
   * `null` when it is not passed: the request is then refused.
   *
   * @get get
   * @post get
   * @type {?string}
   */
  this.k_business = null;

  /**
   * Key of the template.
   *
   * Required for a notification type that may have several templates in one business: the key of a template of the
   * business, or of a template of the system, whose copy for the business is then read and changed. For any other
   * notification type it is either `null` or the key of the template of the business.
   *
   * @get get
   * @post get
   * @type {?string}
   */
  this.k_mail_pattern = null;

  /**
   * Key of the template of the business that holds {@link Wl_Mail_Pattern_Edit_MailPatternEditorModel.a_template}.
   *
   * `null` if the business has no template of its own yet: the result then holds the template that the business
   * uses now.
   *
   * @get result
   * @post result
   * @type {?string}
   */
  this.k_mail_pattern_business = null;

  /**
   * The addresses that get the copy of the email for the business, separated by commas.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?string}
   */
  this.s_business_mail = null;

  /**
   * The name of the sender of the email.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?string}
   */
  this.s_business_name = null;

  /**
   * The address to which the client replies.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?string}
   */
  this.s_business_reply = null;

  /**
   * The description of the notification. Accepted only from a user who edits the templates of the system. At most
   * 65535 bytes.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?string}
   */
  this.s_describe = null;

  /**
   * The HTML of the email. A change of the HTML clears the design of the email made in the visual editor.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?string}
   */
  this.s_html = null;

  /**
   * The text of the push notification.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?string}
   */
  this.s_push = null;

  /**
   * The text of the SMS.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?string}
   */
  this.s_sms = null;

  /**
   * The subject of the email.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?string}
   */
  this.s_subject = null;

  /**
   * The plain text of the email. At most 102400 bytes.
   *
   * `null` to keep the stored value.
   *
   * @post post
   * @type {?string}
   */
  this.s_text = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Mail_Pattern_Edit_MailPatternEditorModel);

/**
 * @inheritDoc
 */
Wl_Mail_Pattern_Edit_MailPatternEditorModel.prototype.config=function()
{
  return {"a_field":{"a_config":{"post":{"post":true}},"a_login_type":{"post":{"post":true}},"a_member_group":{"post":{"post":true}},"a_template":{"get":{"result":true},"post":{"result":true}},"i_delay":{"post":{"post":true}},"id_duration_delay":{"post":{"post":true}},"id_mail":{"get":{"get":true},"post":{"get":true}},"id_mail_copy_business":{"post":{"post":true}},"id_mail_copy_staff":{"post":{"post":true}},"is_login_type":{"post":{"post":true}},"is_mail":{"post":{"post":true}},"is_member_group":{"post":{"post":true}},"is_push":{"post":{"post":true}},"is_send_affected":{"post":{"post":true}},"is_sms":{"post":{"post":true}},"is_sms_confirm":{"post":{"post":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"k_mail_pattern":{"get":{"get":true},"post":{"get":true}},"k_mail_pattern_business":{"get":{"result":true},"post":{"result":true}},"s_business_mail":{"post":{"post":true}},"s_business_name":{"post":{"post":true}},"s_business_reply":{"post":{"post":true}},"s_describe":{"post":{"post":true}},"s_html":{"post":{"post":true}},"s_push":{"post":{"post":true}},"s_sms":{"post":{"post":true}},"s_subject":{"post":{"post":true}},"s_text":{"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Mail_Pattern_Edit_MailPatternEditorModel.instanceGet
 * @param {?number} id_mail The notification type. One of {@link RsMailSid} constants. Only a notification that the clients get is accepted: the notifications of the staff and of the automated marketing are refused. `null` when it is not passed: the request is then refused.
 * @param {?string} k_business Key of the business whose template is read or changed. `null` when it is not passed: the request is then refused.
 * @param {?string} k_mail_pattern Key of the template. Required for a notification type that may have several templates in one business: the key of a template of the business, or of a template of the system, whose copy for the business is then read and changed. For any other notification type it is either `null` or the key of the template of the business.
 * @returns {Wl_Mail_Pattern_Edit_MailPatternEditorModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Reads the template of one notification of a business.
 *
 * Returns every field that a POST request changes, as the template stores it. When the business has no template
 * of its own, the result holds the template that the business uses now: the template of the system or the default
 * one, with the name and the address of the business as the sender.
 *
 * A notification type that may have several templates in one business is read by the key of one of them. The
 * caller is a system administrator, or a staff member of the business with the privilege to manage the emails of
 * the marketing.
 *
 * @function
 * @name Wl_Mail_Pattern_Edit_MailPatternEditorModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Changes the template of one notification of a business.
 *
 * A field that is not sent, or is `null`, keeps its stored value. The checks are the ones of the editor of the
 * templates: the subject, the HTML, the SMS and the push notification that are turned on must not be empty, the
 * texts must fit their limits, the delay and the settings must be valid for the notification type, and the client
 * types and the client groups must be of the business. A field that the notification type does not have is
 * refused.
 *
 * When the business has no template of its own, the template is created from the template that the business uses
 * now. A template of the system of a notification type that may have several templates is copied for the business.
 * The result holds the saved template.
 *
 * The business needs a paid plan of the level Standard or higher, and it must not be in its trial. The caller is a
 * system administrator, or a staff member of the business with the privilege to manage the emails of the
 * marketing.
 *
 * @function
 * @name Wl_Mail_Pattern_Edit_MailPatternEditorModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
