/**
 * Saves the design of the Client Web App of the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Business_Design_BusinessDesignEditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * Website domains of the business, for example `example.com`.
   *
   * Each domain becomes an allowed origin over `http` and over `https` of the React applications, for example
   * `https://example.com`. A domain that is removed from the list stays an allowed origin. A leading `*.` is kept
   * (`*.example.com` covers all the subdomains), and a domain that comes twice is saved once. An empty list removes
   * all the domains.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string[]}
   */
  this.a_website_domains = null;

  /**
   * Whether the clients see only the sessions of today and of the days to come.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.hide_past_days = null;

  /**
   * How the background image is repeated. One of {@link AImageRepeatSid} constants.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @see AImageRepeatSid
   * @type {?number}
   */
  this.id_background_repeat = null;

  /**
   * Layout of the header. One of {@link RsPageFrontendHeaderLayoutSid} constants.
   *
   * The logo may be in the center only in the layouts {@link RsPageFrontendHeaderLayoutSid} and
   * {@link RsPageFrontendHeaderLayoutSid}, see {@link Wl_Business_Design_BusinessDesignEditModel.id_logo_position}.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @see RsPageFrontendHeaderLayoutSid
   * @type {?number}
   */
  this.id_layout = null;

  /**
   * Position of the logo in the header. One of {@link RsBusinessDesignLogoPositionSid} constants.
   *
   * {@link RsBusinessDesignLogoPositionSid} is refused with the layouts
   * {@link RsPageFrontendHeaderLayoutSid} and {@link RsPageFrontendHeaderLayoutSid} of
   * {@link Wl_Business_Design_BusinessDesignEditModel.id_layout}.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @see RsBusinessDesignLogoPositionSid
   * @type {?number}
   */
  this.id_logo_position = null;

  /**
   * Style of the logo in the header. One of {@link RsBusinessDesignLogoStyleSid} constants.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @see RsBusinessDesignLogoStyleSid
   * @type {?number}
   */
  this.id_logo_style = null;

  /**
   * How the duration of a service is shown on the schedule. One of {@link Wl_Schedule_ScheduleList_ShowDurationSid} constants.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @see Wl_Schedule_ScheduleList_ShowDurationSid
   * @type {?number}
   */
  this.id_show_duration = null;

  /**
   * How the name of a staff member is shown on the schedule. One of {@link Wl_Schedule_Design_StaffNameSid} constants.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @see Wl_Schedule_Design_StaffNameSid
   * @type {?number}
   */
  this.id_show_staff_name = null;

  /**
   * The first day of the week of the schedule. One of {@link Wl_Schedule_Design_WeekDaySid} constants.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @see Wl_Schedule_Design_WeekDaySid
   * @type {?number}
   */
  this.id_start_day = null;

  /**
   * Whether the capacity of an appointment and the number of the clients booked for it are shown.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_appointment_capacity = null;

  /**
   * Whether the clients may check in by themselves in the Client Web App and in the Achieve Web App.
   *
   * A setting of the business that this API does not change.
   *
   * @post result
   * @type {boolean}
   */
  this.is_attend_self = undefined;

  /**
   * Whether the clients may check in through the Attendance Web App.
   *
   * A setting of the business that this API does not change.
   *
   * @post result
   * @type {boolean}
   */
  this.is_attend_self_reception = undefined;

  /**
   * Whether the background image is shown.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_background_image = null;

  /**
   * Whether the capacity of a class and the number of the clients booked for it are shown.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_class_capacity = null;

  /**
   * Whether the quick filter of the classes is shown.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_class_quick = null;

  /**
   * Whether only the available spots of a class are shown.
   *
   * `true` to show only the available spots, for example "3 spots left"; `false` to show the available spots and the
   * capacity, for example "3 spots left of 10".
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_class_spot_only = null;

  /**
   * Whether the business has an access token of the Meta Conversions API.
   *
   * The token itself is never returned, see {@link Wl_Business_Design_BusinessDesignEditModel.s_fb_capi_access_token}.
   *
   * @post result
   * @type {boolean}
   */
  this.is_fb_capi_access_token = undefined;

  /**
   * Whether all the locations are selected on the schedule by default.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_location_all = null;

  /**
   * Whether the clients may check in through the Self Check-In Kiosk.
   *
   * A setting of the business that this API does not change.
   *
   * @post result
   * @type {boolean}
   */
  this.is_self_reception = undefined;

  /**
   * Whether the clients may share a service on Facebook.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_share_facebook = null;

  /**
   * Whether the clients may share a service on Twitter.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_share_twitter = null;

  /**
   * Whether the lifetime totals of the visits of a client are shown.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_show_lifetime_visit_totals = null;

  /**
   * Whether the name of the business is shown in the header.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.is_show_name = null;

  /**
   * Key of the business.
   *
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Background color of the page. Six hexadecimal digits without `#`, for example `302b63`.
   *
   * An empty string or `transparent` makes the color transparent; the result gives `transparent` then.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color_background = null;

  /**
   * Color of the header. Six hexadecimal digits without `#`, for example `053742`.
   *
   * An empty string or `transparent` makes the color transparent; the result gives `transparent` then.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color_header = null;

  /**
   * Color of the border of the menu. Six hexadecimal digits without `#`, for example `02272f`.
   *
   * An empty string or `transparent` makes the color transparent; the result gives `transparent` then.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color_menu_border = null;

  /**
   * Color of an item of the menu. Six hexadecimal digits without `#`, for example `a2dbfa`.
   *
   * An empty string or `transparent` makes the color transparent; the result gives `transparent` then.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color_menu_element = null;

  /**
   * Color of an item of the menu under the mouse pointer. Six hexadecimal digits without `#`, for example `053742`.
   *
   * An empty string or `transparent` makes the color transparent; the result gives `transparent` then.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color_menu_hover = null;

  /**
   * Background color of an item of the menu under the mouse pointer. Six hexadecimal digits without `#`, for example
   * `a2dbfa`.
   *
   * An empty string or `transparent` makes the color transparent; the result gives `transparent` then.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color_menu_hover_background = null;

  /**
   * Color of an item of the menu that is pressed. Six hexadecimal digits without `#`, for example `053742`.
   *
   * An empty string or `transparent` makes the color transparent; the result gives `transparent` then.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color_menu_press = null;

  /**
   * Color of the name of the business in the header. Six hexadecimal digits without `#`, for example `ffffff`.
   *
   * An empty string or `transparent` makes the color transparent; the result gives `transparent` then.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color_name = null;

  /**
   * Color of the submenu. Six hexadecimal digits without `#`, for example `39a2db`.
   *
   * An empty string or `transparent` makes the color transparent; the result gives `transparent` then.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color_submenu = null;

  /**
   * Color of an item of the submenu. Six hexadecimal digits without `#`, for example `ffffff`.
   *
   * An empty string or `transparent` makes the color transparent; the result gives `transparent` then.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color_submenu_element = null;

  /**
   * Color of an item of the submenu under the mouse pointer. Six hexadecimal digits without `#`, for example
   * `ffffff`.
   *
   * An empty string or `transparent` makes the color transparent; the result gives `transparent` then.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color_submenu_hover = null;

  /**
   * Color of an item of the submenu that is pressed. Six hexadecimal digits without `#`, for example `ffffff`.
   *
   * An empty string or `transparent` makes the color transparent; the result gives `transparent` then.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_color_submenu_press = null;

  /**
   * Command for the background image.
   *
   * `delete` removes the image. `upload` with the parameters of the crop saves the image that was uploaded before by
   * {@link Core_Drive_ImageUpload_ImageUploadTemporaryModel}, with `s_class`=`RsBusinessDesignBackgroundLogo` and `k_id` equal to the key of
   * the business, in the same session. The parameters are the left offset, the top offset, the width, the height
   * and the angle of the rotation, separated by spaces, for example `upload 0 0 1200 400 0`.
   *
   * `null` keeps the image that the business has.
   *
   * @post post
   * @type {?string}
   */
  this.s_command_background = null;

  /**
   * Command for the logo shown in the header.
   *
   * `delete` removes the logo. `upload` with the parameters of the crop saves the image that was uploaded before by
   * {@link Core_Drive_ImageUpload_ImageUploadTemporaryModel}, with `s_class`=`RsBusinessDesignFrontendLogo` and `k_id` equal to the key of
   * the business, in the same session. The parameters are the left offset, the top offset, the width, the height
   * and the angle of the rotation, separated by spaces, for example `upload 0 0 300 300 0`.
   *
   * `null` keeps the logo that the business has.
   *
   * @post post
   * @type {?string}
   */
  this.s_command_logo = null;

  /**
   * Access token of the Meta Conversions API, 255 characters at most.
   *
   * The token is never returned: the result tells only whether the business has one, by
   * {@link Wl_Business_Design_BusinessDesignEditModel.is_fb_capi_access_token}. An empty string removes the token.
   *
   * `null` keeps the token that the business has.
   *
   * @post post
   * @type {?string}
   */
  this.s_fb_capi_access_token = null;

  /**
   * Test event code of the Meta Conversions API, 255 characters at most. It is used to check the events in the
   * Events Manager of Meta. An empty string if it is not used.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_fb_capi_test_event_code = null;

  /**
   * ID of Meta Pixel: 15 to 20 digits, for example `123456789012345`. An empty string turns the tracking off.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_fb_pixel_id = null;

  /**
   * ID of Google Analytics: a measurement ID, for example `G-AB12CD34EF`, or an old tracking ID, for example
   * `UA-1234567-1`. An empty string turns the tracking off.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_ga_tracking_id = null;

  /**
   * ID of the container of Google Tag Manager, for example `GTM-AB12CD3`. An empty string turns the tracking off.
   *
   * The container must be published: Google Tag Manager is asked for it at every save while the ID is not empty.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?string}
   */
  this.s_gtm_container_id = null;

  /**
   * Whether the days without services are shown on the schedule.
   *
   * `null` in a request keeps the value that the business has. The result always has a value.
   *
   * @post post,result
   * @type {?boolean}
   */
  this.show_days_no_services = null;

  /**
   * URL of the background image. `null` if the business has no background image.
   *
   * @post result
   * @type {?string}
   */
  this.url_background = null;

  /**
   * URL of the logo shown in the header. The main logo of the business if the header has no logo of its own. `null`
   * if the business has no logo at all.
   *
   * @post result
   * @type {?string}
   */
  this.url_logo = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Business_Design_BusinessDesignEditModel);

/**
 * @inheritDoc
 */
Wl_Business_Design_BusinessDesignEditModel.prototype.config=function()
{
  return {"a_field":{"a_website_domains":{"post":{"post":true,"result":true}},"hide_past_days":{"post":{"post":true,"result":true}},"id_background_repeat":{"post":{"post":true,"result":true}},"id_layout":{"post":{"post":true,"result":true}},"id_logo_position":{"post":{"post":true,"result":true}},"id_logo_style":{"post":{"post":true,"result":true}},"id_show_duration":{"post":{"post":true,"result":true}},"id_show_staff_name":{"post":{"post":true,"result":true}},"id_start_day":{"post":{"post":true,"result":true}},"is_appointment_capacity":{"post":{"post":true,"result":true}},"is_attend_self":{"post":{"result":true}},"is_attend_self_reception":{"post":{"result":true}},"is_background_image":{"post":{"post":true,"result":true}},"is_class_capacity":{"post":{"post":true,"result":true}},"is_class_quick":{"post":{"post":true,"result":true}},"is_class_spot_only":{"post":{"post":true,"result":true}},"is_fb_capi_access_token":{"post":{"result":true}},"is_location_all":{"post":{"post":true,"result":true}},"is_self_reception":{"post":{"result":true}},"is_share_facebook":{"post":{"post":true,"result":true}},"is_share_twitter":{"post":{"post":true,"result":true}},"is_show_lifetime_visit_totals":{"post":{"post":true,"result":true}},"is_show_name":{"post":{"post":true,"result":true}},"k_business":{"post":{"get":true}},"s_color_background":{"post":{"post":true,"result":true}},"s_color_header":{"post":{"post":true,"result":true}},"s_color_menu_border":{"post":{"post":true,"result":true}},"s_color_menu_element":{"post":{"post":true,"result":true}},"s_color_menu_hover":{"post":{"post":true,"result":true}},"s_color_menu_hover_background":{"post":{"post":true,"result":true}},"s_color_menu_press":{"post":{"post":true,"result":true}},"s_color_name":{"post":{"post":true,"result":true}},"s_color_submenu":{"post":{"post":true,"result":true}},"s_color_submenu_element":{"post":{"post":true,"result":true}},"s_color_submenu_hover":{"post":{"post":true,"result":true}},"s_color_submenu_press":{"post":{"post":true,"result":true}},"s_command_background":{"post":{"post":true}},"s_command_logo":{"post":{"post":true}},"s_fb_capi_access_token":{"post":{"post":true}},"s_fb_capi_test_event_code":{"post":{"post":true,"result":true}},"s_fb_pixel_id":{"post":{"post":true,"result":true}},"s_ga_tracking_id":{"post":{"post":true,"result":true}},"s_gtm_container_id":{"post":{"post":true,"result":true}},"show_days_no_services":{"post":{"post":true,"result":true}},"url_background":{"post":{"result":true}},"url_logo":{"post":{"result":true}}}};
};

/**
 * @function
 * @name Wl_Business_Design_BusinessDesignEditModel.instanceGet
 * @param {string} k_business Key of the business.
 * @returns {Wl_Business_Design_BusinessDesignEditModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Saves the design of the Client Web App of the business.
 *
 * Only the fields that are sent are changed: a field that is not sent, or is `null`, keeps the value that the
 * business has. The checks are the ones of the page "Client Web App" of the setup of the business: besides the
 * format of each field, the position of the logo must fit the layout, every website domain must be a valid domain
 * name, the crop of an uploaded image must fit the image, and a container of Google Tag Manager must be published.
 * A stored value that does not pass these checks has to be sent anew. The result holds the whole design after the
 * change, under the names that {@link Wl_Business_Design_BusinessDesignModel} uses. The current user needs the privilege to edit the
 * design of the Client Web App in the business.
 *
 * @function
 * @name Wl_Business_Design_BusinessDesignEditModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
