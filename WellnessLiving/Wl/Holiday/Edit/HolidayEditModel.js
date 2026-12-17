/**
 * Removes a closed day.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Holiday_Edit_HolidayEditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_holiday";

  /**
   * The classes that the closed day cancels, a list of keys. Taken into account only when
   * {@link Wl_Holiday_Edit_HolidayEditModel.is_all_class} is `false`.
   *
   * `get()` returns the stored list. For `post()` a sent list replaces
   * the stored one, and sets {@link Wl_Holiday_Edit_HolidayEditModel.is_all_class} to `false` when that field is not sent. `null`
   * keeps the stored list of an edited closed day, and gives a new closed day an empty one.
   *
   * @get result
   * @post post
   * @type {?string[]}
   */
  this.a_class = null;

  /**
   * The events that the closed day cancels, a list of keys. Taken into account only when
   * {@link Wl_Holiday_Edit_HolidayEditModel.is_all_event} is `false`.
   *
   * `get()` returns the stored list. For `post()` a sent list replaces
   * the stored one, and sets {@link Wl_Holiday_Edit_HolidayEditModel.is_all_event} to `false` when that field is not sent. `null`
   * keeps the stored list of an edited closed day, and gives a new closed day an empty one.
   *
   * @get result
   * @post post
   * @type {?string[]}
   */
  this.a_event = null;

  /**
   * The clients to inform about the cancellation of their visits, a list of keys of users.
   *
   * Each client must be one of the clients whose visits the closed day cancels, as {@link Wl_Holiday_Edit_HolidayAffectModel} lists
   * them. When every way to inform ({@link Wl_Holiday_Edit_HolidayEditModel.is_inform_mail}, {@link Wl_Holiday_Edit_HolidayEditModel.is_inform_push},
   * {@link Wl_Holiday_Edit_HolidayEditModel.is_inform_sms}) is switched off, nobody is informed. When a way to inform is switched on,
   * only the clients of the list are informed; `null` informs every client whose visit the closed day cancels, and an
   * empty list is refused.
   *
   * `get()` always returns `null`: the list is not stored with the closed day.
   *
   * @get result
   * @post post
   * @type {?string[]}
   */
  this.a_inform_client = null;

  /**
   * The locations that the closed day closes, a list of keys. Taken into account only when
   * {@link Wl_Holiday_Edit_HolidayEditModel.is_business_scale} is `false`. Each location is closed on the dates of the closed day in
   * its own time zone.
   *
   * `get()` returns the stored list, and an empty list for a closed day of the whole business
   * and for a new closed day. For `post()` a list that is not empty replaces the stored
   * locations and makes the closed day one of the listed locations; `null` or an empty list means that the locations
   * are not sent, see {@link Wl_Holiday_Edit_HolidayEditModel.is_business_scale}. Must not be sent together with
   * {@link Wl_Holiday_Edit_HolidayEditModel.k_location}.
   *
   * @get result
   * @post post
   * @type {?string[]}
   */
  this.a_location = null;

  /**
   * The services that the closed day cancels, a list of keys. Taken into account only when
   * {@link Wl_Holiday_Edit_HolidayEditModel.is_all_service} is `false`.
   *
   * `get()` returns the stored list. For `post()` a sent list replaces
   * the stored one, and sets {@link Wl_Holiday_Edit_HolidayEditModel.is_all_service} to `false` when that field is not sent. `null`
   * keeps the stored list of an edited closed day, and gives a new closed day an empty one.
   *
   * @get result
   * @post post
   * @type {?string[]}
   */
  this.a_service = null;

  /**
   * Whether the current user may close the whole business, all of its locations.
   *
   * `false` if the business has several locations and the user may not manage all of them: such a user closes the
   * selected locations only, and `post()` refuses a closed day of the whole business. `null`
   * only in a request that is not a `get`: `get()` always sets it.
   *
   * @get result
   * @type {?boolean}
   */
  this.can_business_scale = null;

  /**
   * The last date of the closed day, in the time zone of each of its locations or, for the whole business, of the
   * business. For example `2026-12-31`.
   *
   * `get()` returns today for a new closed day. Required to create a closed day. `null` keeps
   * the stored date of an edited closed day.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.dl_end = null;

  /**
   * The first date of the closed day, in the time zone of each of its locations or, for the whole business, of the
   * business. For example `2026-12-24`.
   *
   * `get()` returns today for a new closed day. Required to create a closed day. `null` keeps
   * the stored date of an edited closed day.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.dl_start = null;

  /**
   * The HTML of the email that informs the clients, at most 1048576 bytes.
   *
   * `get()` returns the default text of the email about a visit canceled by the staff. `null`
   * uses that default text. Required not to be empty when {@link Wl_Holiday_Edit_HolidayEditModel.is_inform_mail} is `true`.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.html_mail = null;

  /**
   * The kind of the copy of the email that informs the clients, sent to the address of the business: one of
   * {@link RsMailCopySid} constants, or `0` for no copy.
   *
   * `get()` returns `0`. `null` sends no copy.
   *
   * @get result
   * @post post
   * @see RsMailCopySid
   * @type {number}
   */
  this.id_mail_copy_business = 0;

  /**
   * Whether the closed day cancels all the classes.
   *
   * `true` cancels all the classes, `false` only the ones of {@link Wl_Holiday_Edit_HolidayEditModel.a_class}.
   *
   * For `post()`, `null` keeps the stored value of an edited closed day, or sets `false` when
   * {@link Wl_Holiday_Edit_HolidayEditModel.a_class} is sent. For a new closed day `null` means `true` unless
   * {@link Wl_Holiday_Edit_HolidayEditModel.a_class} is sent.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_all_class = null;

  /**
   * Whether the closed day cancels all the events.
   *
   * `true` cancels all the events, `false` only the ones of {@link Wl_Holiday_Edit_HolidayEditModel.a_event}.
   *
   * For `post()`, `null` keeps the stored value of an edited closed day, or sets `false` when
   * {@link Wl_Holiday_Edit_HolidayEditModel.a_event} is sent. For a new closed day `null` means `true` unless
   * {@link Wl_Holiday_Edit_HolidayEditModel.a_event} is sent.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_all_event = null;

  /**
   * Whether the closed day cancels all the services.
   *
   * `true` cancels all the services, `false` only the ones of {@link Wl_Holiday_Edit_HolidayEditModel.a_service}.
   *
   * For `post()`, `null` keeps the stored value of an edited closed day, or sets `false` when
   * {@link Wl_Holiday_Edit_HolidayEditModel.a_service} is sent. For a new closed day `null` means `true` unless
   * {@link Wl_Holiday_Edit_HolidayEditModel.a_service} is sent.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_all_service = null;

  /**
   * Whether the closed day closes the whole business: all of its locations, the ones added later included.
   *
   * `true` closes the whole business: {@link Wl_Holiday_Edit_HolidayEditModel.a_location} and {@link Wl_Holiday_Edit_HolidayEditModel.k_location}
   * must not be sent then. `false` closes the selected locations: the sent ones, or the stored locations of an
   * edited closed day.
   *
   * For `post()`, `null` keeps the scale of an edited closed day, and closes the whole
   * business by a new closed day unless locations are sent. Only the staff that may manage all the locations may
   * close a whole business that has several locations, and only the staff with the access to every selected
   * location may close the selected locations.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_business_scale = null;

  /**
   * Whether the clients of {@link Wl_Holiday_Edit_HolidayEditModel.a_inform_client} are informed by email.
   *
   * `get()` returns `false`. `null` does not inform by email.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_inform_mail = null;

  /**
   * Whether the clients of {@link Wl_Holiday_Edit_HolidayEditModel.a_inform_client} are informed by a push notification.
   *
   * `get()` returns `false`. `null` does not inform by a push notification.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_inform_push = null;

  /**
   * Whether the clients of {@link Wl_Holiday_Edit_HolidayEditModel.a_inform_client} are informed by SMS.
   *
   * `get()` returns `false`. `null` does not inform by SMS.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_inform_sms = null;

  /**
   * The key of the business of the closed day.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the closed day to show, to edit or to remove.
   *
   * `null` for `get()` returns the values of a new closed day, and for
   * `post()` creates a new closed day. `delete()` requires the key.
   *
   * @delete get
   * @get get
   * @post get
   * @type {?string}
   */
  this.k_holiday = null;

  /**
   * The key of the saved closed day: the key of the new closed day when a closed day is created.
   *
   * @post result
   * @type {?string}
   */
  this.k_holiday_save = null;

  /**
   * The key of the one location that the closed day closes.
   *
   * `get()` returns the location of a closed day of exactly one location, and `null` for a
   * closed day of the whole business or of several locations. For `post()` a sent location is
   * the same as {@link Wl_Holiday_Edit_HolidayEditModel.a_location} of that one location; `null` or an empty string means that the
   * location is not sent, see {@link Wl_Holiday_Edit_HolidayEditModel.is_business_scale}. Must not be sent together with
   * {@link Wl_Holiday_Edit_HolidayEditModel.a_location}.
   *
   * @deprecated Use {@link Wl_Holiday_Edit_HolidayEditModel.a_location} instead.
   * @get result
   * @post post
   * @type {?string}
   */
  this.k_location = null;

  /**
   * The addresses that receive the copy of the email that informs the clients, separated by commas, at most 65535
   * bytes.
   *
   * `get()` returns an empty string. `null` means an empty string.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_business_mail = null;

  /**
   * The name of the sender of the email that informs the clients, at most 65535 bytes.
   *
   * `get()` returns an empty string. `null` means an empty string: the name of the business.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_business_name = null;

  /**
   * The address for the replies to the email that informs the clients, at most 65535 bytes.
   *
   * `get()` returns an empty string. `null` means an empty string.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_business_reply = null;

  /**
   * The name of the campaign that tracks the email that informs the clients, at most 1024 bytes.
   *
   * `get()` returns an empty string. `null` means an empty string: no campaign.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_campaign = null;

  /**
   * The plain text of the email that informs the clients, at most 1048576 bytes.
   *
   * `get()` returns the default text of the email about a visit canceled by the staff. `null`
   * uses that default text. Required not to be empty when {@link Wl_Holiday_Edit_HolidayEditModel.is_inform_mail} is `true`.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_mail = null;

  /**
   * The subject of the email that informs the clients, at most 65535 bytes.
   *
   * `get()` returns the default subject of the email about a visit canceled by the staff.
   * `null` uses that default subject.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_mail_subject = null;

  /**
   * The text of the push notification that informs the clients, at most 65535 bytes.
   *
   * `get()` returns the default text of the notification about a visit canceled by the staff.
   * `null` uses that default text. Required not to be empty when {@link Wl_Holiday_Edit_HolidayEditModel.is_inform_push} is `true`.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_push = null;

  /**
   * The text of the SMS that informs the clients, at most 65535 bytes.
   *
   * `get()` returns the default text of the SMS about a visit canceled by the staff. `null`
   * uses that default text. Required not to be empty when {@link Wl_Holiday_Edit_HolidayEditModel.is_inform_sms} is `true`.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_sms = null;

  /**
   * The title of the closed day, at most 1024 characters. The spaces at its start and at its end are removed.
   *
   * `get()` returns an empty string for a new closed day. Required to create a closed day.
   * `null` keeps the stored title of an edited closed day.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Holiday_Edit_HolidayEditModel);

/**
 * @inheritDoc
 */
Wl_Holiday_Edit_HolidayEditModel.prototype.config=function()
{
  return {"a_field":{"a_class":{"get":{"result":true},"post":{"post":true}},"a_event":{"get":{"result":true},"post":{"post":true}},"a_inform_client":{"get":{"result":true},"post":{"post":true}},"a_location":{"get":{"result":true},"post":{"post":true}},"a_service":{"get":{"result":true},"post":{"post":true}},"can_business_scale":{"get":{"result":true}},"dl_end":{"get":{"result":true},"post":{"post":true}},"dl_start":{"get":{"result":true},"post":{"post":true}},"html_mail":{"get":{"result":true},"post":{"post":true}},"id_mail_copy_business":{"get":{"result":true},"post":{"post":true}},"is_all_class":{"get":{"result":true},"post":{"post":true}},"is_all_event":{"get":{"result":true},"post":{"post":true}},"is_all_service":{"get":{"result":true},"post":{"post":true}},"is_business_scale":{"get":{"result":true},"post":{"post":true}},"is_inform_mail":{"get":{"result":true},"post":{"post":true}},"is_inform_push":{"get":{"result":true},"post":{"post":true}},"is_inform_sms":{"get":{"result":true},"post":{"post":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_holiday":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_holiday_save":{"post":{"result":true}},"k_location":{"get":{"result":true},"post":{"post":true}},"text_business_mail":{"get":{"result":true},"post":{"post":true}},"text_business_name":{"get":{"result":true},"post":{"post":true}},"text_business_reply":{"get":{"result":true},"post":{"post":true}},"text_campaign":{"get":{"result":true},"post":{"post":true}},"text_mail":{"get":{"result":true},"post":{"post":true}},"text_mail_subject":{"get":{"result":true},"post":{"post":true}},"text_push":{"get":{"result":true},"post":{"post":true}},"text_sms":{"get":{"result":true},"post":{"post":true}},"text_title":{"get":{"result":true},"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Holiday_Edit_HolidayEditModel.instanceGet
 * @param {string} k_business The key of the business of the closed day.
 * @param {?string} k_holiday The key of the closed day to show, to edit or to remove. `null` for `get()` returns the values of a new closed day, and for `post()` creates a new closed day. `delete()` requires the key.
 * @returns {Wl_Holiday_Edit_HolidayEditModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Removes a closed day.
 *
 * Removes the closed day of the business. The visits that the closed day canceled stay canceled. The user must have
 * the access to every location of the closed day, and for a closed day of all the locations also the access to
 * all the locations and the privilege to edit the business.
 *
 * @function
 * @name Wl_Holiday_Edit_HolidayEditModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Returns a closed day.
 *
 * Returns the dates, the title, the locations and the classes, the events and the services of the closed day, and
 * the default texts that inform the clients about the cancellation of their visits, and whether the user may close
 * the whole business. Without the key of a closed day returns the values of a new closed day: today, for the whole
 * business, cancelling all the classes, the events and the services.
 *
 * @function
 * @name Wl_Holiday_Edit_HolidayEditModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Creates or edits a closed day.
 *
 * Creates a new closed day of the business when no key of a closed day is sent, and edits the closed day
 * otherwise. An edit changes only the fields that are sent and keeps the stored values of the others. The saving
 * cancels the visits of the dates of the closed day and informs the clients of
 * {@link Wl_Holiday_Edit_HolidayEditModel.a_inform_client} in the ways that are switched on. Returns the key of the saved closed
 * day in the field {@link Wl_Holiday_Edit_HolidayEditModel.k_holiday_save}.
 *
 * @function
 * @name Wl_Holiday_Edit_HolidayEditModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
