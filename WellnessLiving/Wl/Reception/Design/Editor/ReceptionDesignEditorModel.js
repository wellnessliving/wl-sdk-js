/**
 * Saves the settings of the Self Check-In kiosk.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Reception_Design_Editor_ReceptionDesignEditorModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * Whether to hide the profile images of the clients after a client signs in on the kiosk.
   * `true` if the profile images of the clients are hidden, `false` otherwise.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.hide_profile_images = null;

  /**
   * Number of minutes for the client check-in window after a session has started, 255 at most.
   * `0` turns off the check-in to the sessions in progress: {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.is_book_open} becomes
   * `false`.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?number}
   */
  this.i_book_open = null;

  /**
   * Size of the look ahead window, in the units of {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.id_book_quick}.
   * `0` turns the window off, and {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.id_book_quick} is reset to minutes then.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?number}
   */
  this.i_book_quick = null;

  /**
   * Delay in seconds on the check-in confirmation screen before the redirect to the login screen, from 1 to 255.
   *
   * Ignored while the confirmation screen is off ({@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.show_confirm_screen} is
   * `false`): the stored value is kept then.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?number}
   */
  this.i_confirm_delay = null;

  /**
   * Delay in seconds on the schedule screen before the redirect to the login screen, from 1 to 255.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?number}
   */
  this.i_schedule_delay = null;

  /**
   * Unit of time of the look ahead window: minutes or hours.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @see ADurationSid
   * @type {?number}
   */
  this.id_book_quick = null;

  /**
   * ID of the sound for a failed check-in. One of {@link Wl_Reception_Design_CheckInSoundSid} constants.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @see Wl_Reception_Design_CheckInSoundSid
   * @type {?number}
   */
  this.id_failed_sound = null;

  /**
   * ID of the sound for a successful check-in. One of {@link Wl_Reception_Design_CheckInSoundSid} constants.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @see Wl_Reception_Design_CheckInSoundSid
   * @type {?number}
   */
  this.id_success_sound = null;

  /**
   * Whether the clients are allowed to check in unpaid.
   * `true` if the clients are allowed to check in unpaid, `false` otherwise.
   *
   * The same setting is used by the business policies and by the Attendance Web App.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_attend_free = null;

  /**
   * Whether the clients are allowed to check in to the sessions in progress.
   * `true` if {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.i_book_open} is a positive number, `false` otherwise.
   *
   * @post result
   * @type {boolean}
   */
  this.is_book_open = undefined;

  /**
   * Whether the clients are allowed to check in without a prior booking.
   * `true` if the clients are allowed to check in without a prior booking, `false` otherwise.
   *
   * The same setting is used by the business policies and by the Attendance Web App.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_book_optional = null;

  /**
   * Whether the clients may check in by their client ID.
   * `true` if the clients may check in by their client ID, `false` otherwise.
   *
   * At least one of {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.is_client_id}, {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.is_mail}
   * and {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.is_phone} must be `true` after the save.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_client_id = null;

  /**
   * Whether the clients may check in by their email.
   * `true` if the clients may check in by their email, `false` otherwise.
   *
   * At least one of {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.is_client_id}, {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.is_mail}
   * and {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.is_phone} must be `true` after the save.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_mail = null;

  /**
   * Whether the clients must enter their password to check in.
   * `true` if the password is required, `false` otherwise.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_password = null;

  /**
   * Whether the clients may check in by their phone number.
   * `true` if the clients may check in by their phone number, `false` otherwise.
   *
   * At least one of {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.is_client_id}, {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.is_mail}
   * and {@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.is_phone} must be `true` after the save.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_phone = null;

  /**
   * Whether the unpaid visits are reconciled automatically upon the check-in.
   * `true` if the unpaid visits are reconciled automatically, `false` otherwise.
   *
   * Always saved as `false` while the clients are not allowed to check in unpaid
   * ({@link Wl_Reception_Design_Editor_ReceptionDesignEditorModel.is_attend_free} is `false`).
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_reconcile_auto = null;

  /**
   * Key of the business.
   *
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Whether to show the name of the business on the kiosk.
   * `true` to show the name of the business, `false` not to show.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.show_business_name = null;

  /**
   * Whether to show the confirmation screen after a client checks in on the kiosk.
   * `true` to show the confirmation screen, `false` not to show.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.show_confirm_screen = null;

  /**
   * Name of the business to display on the kiosk, not empty and 64 characters at most.
   * Saved in the language of the request.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?string}
   */
  this.text_business_name = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Reception_Design_Editor_ReceptionDesignEditorModel);

/**
 * @inheritDoc
 */
Wl_Reception_Design_Editor_ReceptionDesignEditorModel.prototype.config=function()
{
  return {"a_field":{"hide_profile_images":{"post":{"post":true,"result":true}},"i_book_open":{"post":{"post":true,"result":true}},"i_book_quick":{"post":{"post":true,"result":true}},"i_confirm_delay":{"post":{"post":true,"result":true}},"i_schedule_delay":{"post":{"post":true,"result":true}},"id_book_quick":{"post":{"post":true,"result":true}},"id_failed_sound":{"post":{"post":true,"result":true}},"id_success_sound":{"post":{"post":true,"result":true}},"is_attend_free":{"post":{"post":true,"result":true}},"is_book_open":{"post":{"result":true}},"is_book_optional":{"post":{"post":true,"result":true}},"is_client_id":{"post":{"post":true,"result":true}},"is_mail":{"post":{"post":true,"result":true}},"is_password":{"post":{"post":true,"result":true}},"is_phone":{"post":{"post":true,"result":true}},"is_reconcile_auto":{"post":{"post":true,"result":true}},"k_business":{"post":{"get":true}},"show_business_name":{"post":{"post":true,"result":true}},"show_confirm_screen":{"post":{"post":true,"result":true}},"text_business_name":{"post":{"post":true,"result":true}}}};
};

/**
 * @function
 * @name Wl_Reception_Design_Editor_ReceptionDesignEditorModel.instanceGet
 * @param {string} k_business Key of the business.
 * @returns {Wl_Reception_Design_Editor_ReceptionDesignEditorModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Saves the settings of the Self Check-In kiosk.
 *
 * The caller must be a staff member with the access to the skin of the business. A setting that is not sent keeps
 * its stored value; the other settings of the business are not changed. The sent settings are put over the stored
 * ones, and the result is checked as on the page of the Self Check-In kiosk in the back office. Every refused value
 * is reported on its own field in one error, and nothing is saved then. The result holds the settings as they are
 * saved.
 *
 * @function
 * @name Wl_Reception_Design_Editor_ReceptionDesignEditorModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
