/**
 * Lists the default notifications of a business on one page.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Mail_Pattern_Edit_MailPatternChannelListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,id_mail_page";

  /**
   * @typedef {{}} Wl_Mail_Pattern_Edit_MailPatternChannelListModel_a_mail
   * @property {boolean} has_mail Whether the notification type has the email channel.
   * @property {boolean} has_push Whether the notification type has the push channel.
   * @property {boolean} has_sms Whether the notification type has the SMS channel.
   * @property {number} i_delay Delay of the variant, in the units of `id_duration_delay`. Only for a notification type with variants.
   * @property {number} id_duration_delay Unit of the delay of the variant. One of {@link ADurationSid} constants. `null` for a variant without a delay. Only for a notification type with variants.
   * @property {number} id_mail The notification type. One of {@link RsMailSid} constants.
   * @property {number} id_mail_group The group of the notification on the page. One of {@link RsMailGroupSid} constants.
   * @property {boolean} is_mail Whether the email channel is shown on. `false` also when the whole notification is off.
   * @property {boolean} is_off Whether the whole notification is off.
   * @property {boolean} is_push Whether the push channel is shown on. `false` also when the whole notification is off, and when the notification type has no push channel.
   * @property {boolean} is_sms Whether the SMS channel is shown on. `false` also when the whole notification is off, when the notification type has no SMS channel, and for a business on trial that has not changed the notification yet.
   * @property {string} k_mail_pattern Key of the settings of the notification: of the business, or of the system variant that the business sends. Pass it to {@link Wl_Mail_Pattern_Edit_MailPatternChannelModel} for a notification type with variants. Empty when the business has no settings of its own for a notification type without variants.
   * @property {string} text_mail_group Title of the group of the notification.
   * @property {string} text_title Title of the notification.
   */

  /**
   * The notifications of the page.
   *
   * One item for a notification type without variants. For a notification type with variants, one item for each
   * variant of the business; one item for the system variant when the business has none.
   *
   * Every element has the following keys:
   *
   * @get result
   * @type {Wl_Mail_Pattern_Edit_MailPatternChannelListModel_a_mail[]}
   */
  this.a_mail = undefined;

  /**
   * The page of the notifications.
   *
   * `ADMIN_BUSINESS` - the business notifications, `CLIENT_NOTIFICATION` - the client notifications,
   * `STAFF_NOTIFICATION` - the staff notifications.
   *
   * @get get
   * @see RsMailPageSid
   * @type {number}
   */
  this.id_mail_page = 0;

  /**
   * Key of the business.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Mail_Pattern_Edit_MailPatternChannelListModel);

/**
 * @inheritDoc
 */
Wl_Mail_Pattern_Edit_MailPatternChannelListModel.prototype.config=function()
{
  return {"a_field":{"a_mail":{"get":{"result":true}},"id_mail_page":{"get":{"get":true}},"k_business":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Mail_Pattern_Edit_MailPatternChannelListModel.instanceGet
 * @param {string} k_business Key of the business.
 * @param {number} id_mail_page The page of the notifications. `ADMIN_BUSINESS` - the business notifications, `CLIENT_NOTIFICATION` - the client notifications, `STAFF_NOTIFICATION` - the staff notifications.
 * @returns {Wl_Mail_Pattern_Edit_MailPatternChannelListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Lists the default notifications of a business on one page.
 *
 * Every item gives the notification type, its group, the channels that it has, and the state of the notification
 * and of its channels as the list of the notifications shows it. A business that has not changed a notification
 * gets the state that it sends: the system settings of the notification.
 *
 * @function
 * @name Wl_Mail_Pattern_Edit_MailPatternChannelListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
