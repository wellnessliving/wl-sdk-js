/**
 * Saves the settings of the Attendance Web App.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel_a_image
   * @property {number} i_height Requested image height.
   * @property {number} i_height_src Original image height.
   * @property {number} i_width Requested image width.
   * @property {number} i_width_src Original image width.
   * @property {number} id_type_src Image type ID. One of {@link Core_Drive_DriveTypeSid} constants.  Will be present only for \Core\Drive\Drive images.
   * @property {boolean} is-resize Whether image was resized to satisfy specified  `i_width` and `i_height`.
   * @property {string} url-thumbnail Url to requested image.
   * @property {string} url-view Url to original image.
   */

  /**
   * Image that is displayed in the Attendance Web App, the same as {@link Wl_Reception_Roster_Design_ReceptionRosterDesignModel.a_image}.
   *
   * @post result
   * @type {Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel_a_image}
   */
  this.a_image = undefined;

  /**
   * Whether to hide the profile images of the clients.
   * `true` if the profile images of the clients are hidden, `false` otherwise.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.hide_profile_images = null;

  /**
   * Number of seconds of inactivity before the automatic redirect. A positive number.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?number}
   */
  this.i_attendance_direct_delay = null;

  /**
   * Number of minutes for the client check-in window after a session has started.
   * `0` turns off the check-in to the sessions in progress: {@link Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel.is_book_open}
   * becomes `false`.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?number}
   */
  this.i_book_open = null;

  /**
   * Size of the look ahead window of the Attendance Web App, in the units of
   * {@link Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel.id_book_quick_app}. The window may not be longer than a day.
   * `0` turns the window off: {@link Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel.is_book_quick_app} becomes `false`, and
   * {@link Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel.id_book_quick_app} is reset to minutes.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?number}
   */
  this.i_book_quick_app = null;

  /**
   * Delay in seconds on the confirmation screen of the Attendance Web App before the redirect to the login screen.
   * A positive number.
   *
   * Ignored while the confirmation screen is off ({@link Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel.show_confirm_screen} is
   * `false`): the stored value is kept then.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?number}
   */
  this.i_confirm_delay = null;

  /**
   * ID of the action to take on the automatic redirect. One of {@link Wl_Reception_Roster_DirectSid} constants.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @see Wl_Reception_Roster_DirectSid
   * @type {?number}
   */
  this.id_attendance_direct = 1;

  /**
   * Unit of time of the look ahead window of the Attendance Web App: minutes or hours.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @see ADurationSid
   * @type {?number}
   */
  this.id_book_quick_app = null;

  /**
   * Whether the clients are allowed to check in unpaid.
   * `true` if the clients are allowed to check in unpaid, `false` otherwise.
   *
   * The same setting is used by the business policies and by the Self Check-In.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_attend_free = null;

  /**
   * Whether the clients are allowed to check in to the sessions in progress.
   * `true` if {@link Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel.i_book_open} is a positive number, `false` otherwise.
   *
   * @post result
   * @type {boolean}
   */
  this.is_book_open = undefined;

  /**
   * Whether the clients are allowed to check in without a prior booking.
   * `true` if the clients are allowed to check in without a prior booking, `false` otherwise.
   *
   * The same setting is used by the business policies and by the Self Check-In.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_book_optional = null;

  /**
   * Whether the clients are allowed to check in before a session has started, in the look ahead window.
   * `true` if {@link Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel.i_book_quick_app} is a positive number, `false` otherwise.
   *
   * @post result
   * @type {boolean}
   */
  this.is_book_quick_app = undefined;

  /**
   * Key of the business.
   *
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Code of the background color of the Attendance Web App: a hex code without `#`, for example `b3d2e3`.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color = null;

  /**
   * Whether to show the name of the business in the Attendance Web App.
   * `true` to show the name of the business, `false` not to show.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.show_business_name = null;

  /**
   * Whether to show the confirmation screen in the Attendance Web App.
   * `true` to show the confirmation screen, `false` not to show.
   *
   * `null` keeps the stored value. In the result: the saved value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.show_confirm_screen = null;

  /**
   * Name of the business to display in the Attendance Web App, 64 characters at most.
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

WlSdk_ModelAbstract.extend(Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel);

/**
 * @inheritDoc
 */
Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel.prototype.config=function()
{
  return {"a_field":{"a_image":{"post":{"result":true}},"hide_profile_images":{"post":{"post":true,"result":true}},"i_attendance_direct_delay":{"post":{"post":true,"result":true}},"i_book_open":{"post":{"post":true,"result":true}},"i_book_quick_app":{"post":{"post":true,"result":true}},"i_confirm_delay":{"post":{"post":true,"result":true}},"id_attendance_direct":{"post":{"post":true,"result":true}},"id_book_quick_app":{"post":{"post":true,"result":true}},"is_attend_free":{"post":{"post":true,"result":true}},"is_book_open":{"post":{"result":true}},"is_book_optional":{"post":{"post":true,"result":true}},"is_book_quick_app":{"post":{"result":true}},"k_business":{"post":{"get":true}},"s_color":{"post":{"post":true,"result":true}},"show_business_name":{"post":{"post":true,"result":true}},"show_confirm_screen":{"post":{"post":true,"result":true}},"text_business_name":{"post":{"post":true,"result":true}}}};
};

/**
 * @function
 * @name Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel.instanceGet
 * @param {string} k_business Key of the business.
 * @returns {Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Saves the settings of the Attendance Web App.
 *
 * The caller must be a staff member with the access to the skin of the business. A setting that is not sent keeps
 * its stored value; the other settings of the business are not changed. The settings are checked as on the page
 * of the Attendance Web App in the back office, and the first refused value stops the request. The result holds
 * the settings as they are saved.
 *
 * @function
 * @name Wl_Reception_Roster_Design_ReceptionRosterDesignEditModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
