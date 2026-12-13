/**
 * Returns the Progress Log settings of a business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Member_Progress_Config_ConfigModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * Day of the month on which a period starts, from `1` to `31`.
   *
   * It is used only when {@link Wl_Member_Progress_Config_ConfigModel.id_duration} is {@link ADurationSid} and
   * {@link Wl_Member_Progress_Config_ConfigModel.id_date_month} is {@link Wl_Member_Progress_Config_MonthDateSid}. In the result it is `null` in the other
   * cases, and sent in them it is refused.
   *
   * `null` on `post()` means that the stored value is kept.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_day_month = null;

  /**
   * Number of days before the due date of a required update in which an update of a client already counts.
   *
   * `0` means that an update counts only from the due date. It is used only when {@link Wl_Member_Progress_Config_ConfigModel.is_require}
   * is `true`, and the result is `0` when it is `false`; a number other than `0` sent then is refused. A negative
   * number and a number greater than `2147483647` are refused.
   *
   * `null` on `post()` means that the stored value is kept. Not `null` in the result.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_day_prior = null;

  /**
   * Number of periods of {@link Wl_Member_Progress_Config_ConfigModel.id_duration} between two required updates, from `1` to `31`.
   *
   * `null` on `post()` means that the stored value is kept. Not `null` in the result.
   *
   * @get result
   * @post post,result
   * @type {?number}
   */
  this.i_duration = null;

  /**
   * Day of the month on which a period starts.
   *
   * It is used only when {@link Wl_Member_Progress_Config_ConfigModel.id_duration} is {@link ADurationSid}. In the result it is `null`
   * in the other cases, and when it is not set; sent with another period it is refused.
   *
   * `null` on `post()` means that the stored value is kept.
   *
   * @get result
   * @post post,result
   * @see Wl_Member_Progress_Config_MonthDateSid
   * @type {?number}
   */
  this.id_date_month = null;

  /**
   * Day of the week on which a period starts.
   *
   * It is used only when {@link Wl_Member_Progress_Config_ConfigModel.id_duration} is {@link ADurationSid}, and is required then: a
   * weekly period without it is refused. In the result it is `null` in the other cases, and sent with another
   * period it is refused.
   *
   * `null` on `post()` means that the stored value is kept.
   *
   * @get result
   * @post post,result
   * @see ADateWeekSid
   * @type {number}
   */
  this.id_date_week = 0;

  /**
   * Period between two required updates: a day, a week or a month.
   *
   * `null` on `post()` means that the stored value is kept. Not `null` in the result.
   *
   * @get result
   * @post post,result
   * @see ADurationSid
   * @type {number}
   */
  this.id_duration = 0;

  /**
   * `true` if clients can add their own measurements, `false` otherwise.
   *
   * `null` on `post()` means that the stored value is kept. Not `null` in the result.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_client = null;

  /**
   * `true` if clients must add updates, `false` otherwise.
   *
   * `null` on `post()` means that the stored value is kept. Not `null` in the result.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_require = null;

  /**
   * `true` if staff must verify the measurements that clients add, `false` otherwise.
   *
   * It works only when {@link Wl_Member_Progress_Config_ConfigModel.is_client} is `true`: the result is `false` when clients cannot add
   * measurements, and `true` sent then is refused.
   *
   * `null` on `post()` means that the stored value is kept. Not `null` in the result.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_staff = null;

  /**
   * Key of the business whose settings are read or saved.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Member_Progress_Config_ConfigModel);

/**
 * @inheritDoc
 */
Wl_Member_Progress_Config_ConfigModel.prototype.config=function()
{
  return {"a_field":{"i_day_month":{"get":{"result":true},"post":{"post":true,"result":true}},"i_day_prior":{"get":{"result":true},"post":{"post":true,"result":true}},"i_duration":{"get":{"result":true},"post":{"post":true,"result":true}},"id_date_month":{"get":{"result":true},"post":{"post":true,"result":true}},"id_date_week":{"get":{"result":true},"post":{"post":true,"result":true}},"id_duration":{"get":{"result":true},"post":{"post":true,"result":true}},"is_client":{"get":{"result":true},"post":{"post":true,"result":true}},"is_require":{"get":{"result":true},"post":{"post":true,"result":true}},"is_staff":{"get":{"result":true},"post":{"post":true,"result":true}},"k_business":{"get":{"get":true},"post":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Member_Progress_Config_ConfigModel.instanceGet
 * @param {string} k_business Key of the business whose settings are read or saved.
 * @returns {Wl_Member_Progress_Config_ConfigModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the Progress Log settings of a business.
 *
 * The caller must be a staff member of the business with the privilege to manage the Progress Log settings
 * there, or an administrator of the system. A business that has never saved its settings gets the defaults: an update every day, nothing required.
 *
 * @function
 * @name Wl_Member_Progress_Config_ConfigModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves the Progress Log settings of a business.
 *
 * Only the settings that are sent are changed, the others keep their stored values, with one exception: a
 * setting that works only together with another one is cleared when that one is switched off or changed. So
 * {@link Wl_Member_Progress_Config_ConfigModel.i_day_prior} is cleared when {@link Wl_Member_Progress_Config_ConfigModel.is_require} becomes `false`,
 * {@link Wl_Member_Progress_Config_ConfigModel.is_staff} when {@link Wl_Member_Progress_Config_ConfigModel.is_client} becomes `false`, and the day of the week and
 * of the month when {@link Wl_Member_Progress_Config_ConfigModel.id_duration} changes. Such a setting sent while the other one is off, or
 * is switched off in the same call, is refused.
 *
 * The settings are checked together after the change, and nothing is saved when any of them is wrong. The result
 * holds all the settings as they are saved.
 *
 * @function
 * @name Wl_Member_Progress_Config_ConfigModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
