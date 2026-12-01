/**
 * Returns the look of the staff back office of the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Business_Skin_BusinessSkinEditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * Style of the advanced search. One of {@link RsBusinessPanelSid} constants.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @see RsBusinessPanelSid
   * @type {?number}
   */
  this.id_advanced_search = null;

  /**
   * Style of the left panel on the schedule. One of {@link RsBusinessPanelSid} constants.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @see RsBusinessPanelSid
   * @type {?number}
   */
  this.id_business_panel = null;

  /**
   * Size of the icons of the buttons of the top navigation bar. One of {@link Wl_Page_Backend_Header_ButtonSizeSid} constants.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @see Wl_Page_Backend_Header_ButtonSizeSid
   * @type {?number}
   */
  this.id_header_button_size = null;

  /**
   * Placement of the labels of the buttons of the top navigation bar. One of {@link Wl_Page_Backend_Header_ButtonTypeSid} constants.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @see Wl_Page_Backend_Header_ButtonTypeSid
   * @type {?number}
   */
  this.id_header_button_type = null;

  /**
   * Theme of the left panel. One of {@link Wl_Page_Backend_LeftPanelThemeSid} constants.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @see Wl_Page_Backend_LeftPanelThemeSid
   * @type {?number}
   */
  this.id_left_theme = null;

  /**
   * Theme of the top navigation bar and of the application drawer. One of {@link Wl_Page_Backend_NavMenuThemeSid} constants.
   *
   * The colors {@link Wl_Business_Skin_BusinessSkinEditModel.s_navmenu_backgroundcolor_one} and
   * {@link Wl_Business_Skin_BusinessSkinEditModel.s_navmenu_backgroundcolor_two} are used with the custom theme.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @see Wl_Page_Backend_NavMenuThemeSid
   * @type {?number}
   */
  this.id_navmenu_theme = null;

  /**
   * Whether the name of the business is shown in the header of the staff back office.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_business_name = null;

  /**
   * Whether the daily tracker of the dashboard shows the upcoming services only.
   *
   * `true` to show the upcoming services only, `false` to show all the services of the day.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @type {?boolean}
   */
  this.is_daily_tracker_upcoming = null;

  /**
   * Key of the business.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The first background color of the top navigation bar, used with the custom theme of
   * {@link Wl_Business_Skin_BusinessSkinEditModel.id_navmenu_theme}. A `#` and six hexadecimal digits, for example `#282828`.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.s_navmenu_backgroundcolor_one = null;

  /**
   * The second background color of the top navigation bar, used with the custom theme of
   * {@link Wl_Business_Skin_BusinessSkinEditModel.id_navmenu_theme}. A `#` and six hexadecimal digits, for example `#282828`.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.s_navmenu_backgroundcolor_two = null;

  /**
   * Color of the icons and of the text of the top navigation bar. A `#` and six hexadecimal digits, for example
   * `#ffffff`.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.s_navmenu_icontext_color = null;

  /**
   * Color of the icons and of the text of the left panel. A `#` and six hexadecimal digits, for example `#ffffff`.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.s_page_map_color = null;

  /**
   * Background color of an item of the left panel under the mouse pointer. A `#` and six hexadecimal digits, for
   * example `#282828`.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.s_page_map_colorbackground = null;

  /**
   * Color of the icon and of the text of an item of the left panel under the mouse pointer. A `#` and six
   * hexadecimal digits, for example `#ffffff`.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.s_page_map_hover = null;

  /**
   * Name of the business shown in the header of the staff back office, 256 characters at most. An empty string
   * means that the title of the business is shown.
   *
   * The header uses this name only for a business with one location.
   *
   * `null` in a request of `post()` keeps the value that the business has. The result
   * always has a value.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.text_business_name = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Business_Skin_BusinessSkinEditModel);

/**
 * @inheritDoc
 */
Wl_Business_Skin_BusinessSkinEditModel.prototype.config=function()
{
  return {"a_field":{"id_advanced_search":{"get":{"result":true},"post":{"post":true,"result":true}},"id_business_panel":{"get":{"result":true},"post":{"post":true,"result":true}},"id_header_button_size":{"get":{"result":true},"post":{"post":true,"result":true}},"id_header_button_type":{"get":{"result":true},"post":{"post":true,"result":true}},"id_left_theme":{"get":{"result":true},"post":{"post":true,"result":true}},"id_navmenu_theme":{"get":{"result":true},"post":{"post":true,"result":true}},"is_business_name":{"get":{"result":true},"post":{"post":true,"result":true}},"is_daily_tracker_upcoming":{"get":{"result":true},"post":{"post":true,"result":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"s_navmenu_backgroundcolor_one":{"get":{"result":true},"post":{"post":true,"result":true}},"s_navmenu_backgroundcolor_two":{"get":{"result":true},"post":{"post":true,"result":true}},"s_navmenu_icontext_color":{"get":{"result":true},"post":{"post":true,"result":true}},"s_page_map_color":{"get":{"result":true},"post":{"post":true,"result":true}},"s_page_map_colorbackground":{"get":{"result":true},"post":{"post":true,"result":true}},"s_page_map_hover":{"get":{"result":true},"post":{"post":true,"result":true}},"text_business_name":{"get":{"result":true},"post":{"post":true,"result":true}}}};
};

/**
 * @function
 * @name Wl_Business_Skin_BusinessSkinEditModel.instanceGet
 * @param {string} k_business Key of the business.
 * @returns {Wl_Business_Skin_BusinessSkinEditModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the look of the staff back office of the business.
 *
 * Every field of the result has a value: a setting that the business has never changed comes with its default
 * value. The current user needs access to the business and the privilege to edit the look of the staff back
 * office.
 *
 * @function
 * @name Wl_Business_Skin_BusinessSkinEditModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves the look of the staff back office of the business.
 *
 * Only the fields that are sent are changed: a field that is not sent, or is `null`, keeps the value that the
 * business has, and a request that sends no field changes nothing. The result holds the whole look after the
 * change, the same fields that `get()` returns. The current user needs access to the
 * business and the privilege to edit the look of the staff back office, and the plan of the business must
 * include the setting of the look.
 *
 * @function
 * @name Wl_Business_Skin_BusinessSkinEditModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
