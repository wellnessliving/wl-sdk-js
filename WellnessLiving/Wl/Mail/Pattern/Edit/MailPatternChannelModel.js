/**
 * Turns a default notification of a business, or one of its channels, on or off.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Mail_Pattern_Edit_MailPatternChannelModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,id_mail";

  /**
   * The notification type.
   *
   * One of {@link RsMailSid} constants. It must be a type of the pages of the client notifications, of the staff
   * notifications or of the business notifications.
   *
   * @post post
   * @see RsMailSid
   * @type {number}
   */
  this.id_mail = 22;

  /**
   * What to turn on or off.
   *
   * `ALL` - the whole notification, `MAIL` - the email channel, `PUSH` - the push channel, `SMS` - the SMS channel.
   * A channel that the notification type does not have is not accepted.
   *
   * @post post
   * @see RsMailFormSid
   * @type {number}
   */
  this.id_mail_form = 0;

  /**
   * `true` to turn on, `false` to turn off.
   *
   * @post post
   * @type {boolean}
   */
  this.is_active = false;

  /**
   * Whether the email channel is shown on.
   *
   * `false` also when the whole notification is off.
   *
   * @post result
   * @type {boolean}
   */
  this.is_mail = undefined;

  /**
   * Whether the whole notification is off.
   *
   * @post result
   * @type {boolean}
   */
  this.is_off = undefined;

  /**
   * Whether the push channel is shown on.
   *
   * `false` also when the whole notification is off, and when the notification type has no push channel.
   *
   * @post result
   * @type {boolean}
   */
  this.is_push = undefined;

  /**
   * Whether the SMS channel is shown on.
   *
   * `false` also when the whole notification is off, when the notification type has no SMS channel, and for a
   * business on trial that has not changed the notification yet.
   *
   * @post result
   * @type {boolean}
   */
  this.is_sms = undefined;

  /**
   * Whether the user has confirmed turning the SMS channel on.
   *
   * Read only when the SMS channel is turned on. See {@link Wl_Mail_Pattern_Edit_MailPatternChannelModel.is_sms_need_attention}.
   *
   * @post post
   * @type {boolean}
   */
  this.is_sms_confirm = false;

  /**
   * Whether turning the SMS channel on needs a confirmation of the user.
   *
   * `true` when the text of the SMS is longer than one message or holds a variable, so that it may be charged as
   * several messages, and {@link Wl_Mail_Pattern_Edit_MailPatternChannelModel.is_sms_confirm} is `false`. Nothing is saved then: send
   * the request again with {@link Wl_Mail_Pattern_Edit_MailPatternChannelModel.is_sms_confirm} set to `true` after the user agrees.
   *
   * @post result
   * @type {boolean}
   */
  this.is_sms_need_attention = undefined;

  /**
   * Key of the business.
   *
   * @post post
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the settings of the notification.
   *
   * On the input: key of the variant of the notification, as {@link Wl_Mail_Pattern_Edit_MailPatternChannelListModel} gives it. Required
   * for a notification type with variants and not read for other types.
   *
   * On the output: key of the settings of the notification of the business. Empty when the business has no
   * settings of its own for the notification, because nothing was saved.
   *
   * @post post,result
   * @type {string}
   */
  this.k_mail_pattern = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Mail_Pattern_Edit_MailPatternChannelModel);

/**
 * @inheritDoc
 */
Wl_Mail_Pattern_Edit_MailPatternChannelModel.prototype.config=function()
{
  return {"a_field":{"id_mail":{"post":{"post":true}},"id_mail_form":{"post":{"post":true}},"is_active":{"post":{"post":true}},"is_mail":{"post":{"result":true}},"is_off":{"post":{"result":true}},"is_push":{"post":{"result":true}},"is_sms":{"post":{"result":true}},"is_sms_confirm":{"post":{"post":true}},"is_sms_need_attention":{"post":{"result":true}},"k_business":{"post":{"post":true}},"k_mail_pattern":{"post":{"post":true,"result":true}}}};
};

/**
 * @function
 * @name Wl_Mail_Pattern_Edit_MailPatternChannelModel.instanceGet
 * @param {string} k_business Key of the business.
 * @param {number} id_mail The notification type. One of {@link RsMailSid} constants. It must be a type of the pages of the client notifications, of the staff notifications or of the business notifications.
 * @returns {Wl_Mail_Pattern_Edit_MailPatternChannelModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Turns a default notification of a business, or one of its channels, on or off.
 *
 * Changes one setting: the whole notification or one channel. The other channels stay as they are stored. A
 * channel changed while the whole notification is off stays shown off until the notification is turned on.
 * A request that does not change the stored setting saves nothing and returns the state.
 *
 * Turning the SMS channel on may need a confirmation of the user, see `is_sms_need_attention`.
 *
 * Returns the state of the notification as the list of the notifications shows it.
 *
 * @function
 * @name Wl_Mail_Pattern_Edit_MailPatternChannelModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
