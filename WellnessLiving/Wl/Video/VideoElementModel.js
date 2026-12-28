/**
 * Deletes the specified video.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Video_VideoElementModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_video,is_backend";

  /**
   * The keys of the locations where this video is available.
   *
   * In POST requests, on an edit the stored locations are kept if this field is not sent. To remove all the
   * locations, send an empty list (`a_location[]=` or `[]` in JSON). Empty items of the list are ignored.
   *
   * @get result
   * @post post
   * @type {string[]}
   */
  this.a_location = undefined;

  /**
   * The legacy staff keys associated with the video.
   *
   * For GET requests, this field is populated only for applications listed in
   * `APPS_USE_OLD_K_STAFF`; otherwise it is not returned.
   * For POST requests, applications outside the allow-list must use {@link Wl_Video_VideoElementModel.a_staff_uid}.
   *
   * @deprecated This property will be removed in the future. Use {@link Wl_Video_VideoElementModel.a_staff_uid} instead.
   * @get result
   * @post post
   * @type {string[]}
   */
  this.a_staff = undefined;

  /**
   * @typedef {{}} Wl_Video_VideoElementModel_a_staff_info
   * @property {string} k_staff <b>Deprecated</b> The optional staff member key returned only to legacy applications.
   * @property {string} text_name The staff member's full name.
   * @property {string} uid_staff The staff user ID.
   */

  /**
   * A list of staff members associated with the video. Every item has the following structure:
   *
   * @get result
   * @type {Wl_Video_VideoElementModel_a_staff_info}
   */
  this.a_staff_info = undefined;

  /**
   * The user IDs of the staff members who are on the video (authoritative list for who is assigned to the video).
   * Use this field instead of {@link Wl_Video_VideoElementModel.a_staff} in POST requests.
   *
   * In POST requests, on an edit the stored staff members are kept if neither this field nor
   * {@link Wl_Video_VideoElementModel.a_staff} is sent. To remove all the staff members, send an empty list
   * (`a_staff_uid[]=` or `[]` in JSON). Empty items of the list are ignored.
   * This will be `null` in a POST request that does not send this field.
   *
   * @get result
   * @post post
   * @type {?string[]}
   */
  this.a_staff_uid = null;

  /**
   * The video category keys where this video can be found.
   *
   * In POST requests, at least one category is required: on a create this field must be sent, on an edit the stored
   * categories are kept if this field is not sent. The list cannot be cleared. Empty items of the list are ignored.
   *
   * @get result
   * @post post
   * @type {string[]}
   */
  this.a_video_category = undefined;

  /**
   * The video tag keys.
   *
   * In POST requests, on an edit the stored tags are kept if this field is not sent. To remove all the tags, send an
   * empty list (`a_video_tag[]=` or `[]` in JSON). Empty items of the list are ignored.
   *
   * @get result
   * @post post
   * @type {string[]}
   */
  this.a_video_tag = undefined;

  /**
   * The date and time when the video was published.
   *
   * This will be `null` if the published date is not set yet.
   *
   * In POST requests, on an edit the stored date is kept if this field is not sent. An empty string clears the date.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.dtl_publish = null;

  /**
   * The date and time when the video was unpublished.
   *
   * This will be `null` if the unpublished date is not set yet.
   *
   * In POST requests, on an edit the stored date is kept if this field is not sent. An empty string clears the date.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.dtl_unpublish = null;

  /**
   * The date when the video was uploaded.
   *
   * @get result
   * @type {string}
   */
  this.dtl_upload = undefined;

  /**
   * Video file.
   *
   * @post post
   * @type {string}
   */
  this.file_video = "";

  /**
   * The video embed code.
   *
   * In POST requests, on an edit the stored embed code is kept if this field is not sent or is an empty string.
   *
   * @get result
   * @post post
   * @put post
   * @type {string}
   */
  this.html_embed = "";

  /**
   * The count of burned calories associated with the video.
   *
   * In POST requests, it may not be negative. On an edit the stored count is kept if this field is not sent, and
   * on a create it is `0`. An empty string sets `0`.
   * This will be `null` in a POST request that does not send this field.
   *
   * @get result
   * @post post
   * @type {?number}
   */
  this.i_calorie = null;

  /**
   * The current time as a percentage of the video duration at which the user is at in the video.
   *
   * @get result
   * @type {number}
   */
  this.i_current_percent = undefined;

  /**
   * The current time in seconds at which the user is at in the video.
   *
   * @get result
   * @type {number}
   */
  this.i_current_time = undefined;

  /**
   * The video duration in seconds.
   *
   * @get result
   * @post post
   * @type {number}
   */
  this.i_duration = 0;

  /**
   * The size of the uploaded file.
   *
   * If the file will be uploaded in parts, its size will be set.
   *
   * @post post
   * @type {number}
   */
  this.i_file_upload_size = 0;

  /**
   * The number of video views.
   *
   * @get result
   * @type {number}
   */
  this.i_watch = undefined;

  /**
   * Embedded video source.
   * One of {@link Wl_Video_VideoEmbedSourceSid} constants.
   *
   * `null` if video is uploaded.
   *
   * @get result
   * @put result
   * @see Wl_Video_VideoEmbedSourceSid
   * @type {?number}
   */
  this.id_embed_source = null;

  /**
   * {@link Core_Sid_YesNoSid} if the video is available in all locations.
   * {@link Core_Sid_YesNoSid} if the video is available only in certain locations.
   *
   * In POST requests, on an edit the stored value is kept if this field is not sent.
   *
   * @get result
   * @post post
   * @see Core_Sid_YesNoSid
   * @type {number}
   */
  this.id_location_select = 0;

  /**
   * Source of the video.
   *
   * One of {@link Wl_Video_VideoSourceSid} constants.
   *
   * In POST requests, on an edit the stored source is kept if this field is not sent, and on a create it is
   * {@link Wl_Video_VideoSourceSid}.
   * This will be `null` in a POST request that does not send this field, and in a GET request for a video whose
   * source is not stored.
   *
   * @get result
   * @post post
   * @see Wl_Video_VideoSourceSid
   * @type {number}
   */
  this.id_source = 0;

  /**
   * If `true`, the API is being used from backend. Otherwise, this will be `false`.
   *
   * @delete get
   * @get get
   * @post get
   * @type {boolean}
   */
  this.is_backend = false;

  /**
   * If `true`, the calorie count will be displayed on the video.
   * If `false`, the calorie count will be hidden on the video.
   *
   * In POST requests, on an edit the stored value is kept if this field is not sent.
   *
   * @get result
   * @post post
   * @type {boolean}
   */
  this.is_calorie = false;

  /**
   * If `true`, the video is converted.
   * If `false`, the video isn't converted.
   *
   * @get result
   * @post get
   * @type {boolean}
   */
  this.is_converted = false;

  /**
   * If `true`, the video is published. Otherwise, this will be `false`.
   *
   * @get result
   * @type {boolean}
   */
  this.is_published = undefined;

  /**
   * If `true`, the video level for the video is enabled.
   * If `false`, the video level for the video is disabled.
   *
   * In POST requests, on an edit the stored value is kept if this field is not sent.
   *
   * @get result
   * @post post
   * @type {boolean}
   */
  this.is_video_level = false;

  /**
   * Video.js media player initialization parameters in JSON format.
   *
   * Usage example:
   *      <script>
   *          videojs($('video'), {
   *              "techOrder": ["Vimeo"],
   *              "sources": [
   *                  {"type": "video/vimeo", "src": "https://vimeo.com/123456789"}
   *              ]
   *          });
   *      </script>
   *
   * @get result
   * @put result
   * @type {string}
   */
  this.json_setup = undefined;

  /**
   * The business key.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The video key.
   *
   * *Be careful, when use this property in code, use {@link Wl_Video_VideoElementModel.k_video_binary} instead.*
   * In this property can be key in next format:
   * * [Deprecated] String key in old format. 
   * * String key in new format.
   *
   * @delete get
   * @get get
   * @post get,result
   * @type {string}
   */
  this.k_video = "";

  /**
   * The binary string video key.
   *
   * @get result
   * @type {string}
   */
  this.k_video_binary = undefined;

  /**
   * The video category primary key.
   *
   * In POST requests, it must be one of {@link Wl_Video_VideoElementModel.a_video_category}. On an edit the stored primary
   * category is kept if this field is not sent.
   *
   * @get result
   * @post post
   * @type {string}
   */
  this.k_video_category_primary = "";

  /**
   * The video level key.
   * This will be `0` if `All Levels` is selected.
   *
   * In POST requests, on an edit the stored level is kept if this field is not sent. `0` or an empty string selects
   * `All Levels`.
   *
   * @get result
   * @post post
   * @type {string}
   */
  this.k_video_level = "";

  /**
   * The action that must be performed to the video thumbnail image.
   *
   * @post post
   * @type {string}
   */
  this.s_command = "";

  /**
   * ID of the uploaded file.
   * If the file will be uploaded in parts, upload ID will be set.
   *
   * In this case, the file will not be uploaded to this API.
   *
   * @post post
   * @type {string}
   */
  this.s_file_upload_id = "";

  /**
   * The real name of the uploaded file.
   *
   * If the file will be uploaded in parts, its name will be set.
   *
   * In this case, the file won't be uploaded to this API and the POST method won't
   * return the result.
   *
   * @post post
   * @type {string}
   */
  this.s_file_upload_name = "";

  /**
   * The string representation of the video's key.
   *
   * This will be `null` if the video doesn't have a thumbnail image.
   *
   * @get result
   * @type {?string}
   */
  this.s_preview_video_key = null;

  /**
   * The video thumbnail.
   *
   * @post post
   * @type {string}
   */
  this.s_thumbnail = "";

  /**
   * If `false`, the calorie count for videos is hidden. Otherwise, this will be `true`.
   *
   * @get result
   * @type {boolean}
   */
  this.show_calorie = undefined;

  /**
   * If `false`, video levels are hidden. Otherwise, this will be `true`.
   *
   * @get result
   * @type {boolean}
   */
  this.show_level = undefined;

  /**
   * If `false`, the number of views for videos is hidden. Otherwise, this will be `true`.
   *
   * @get result
   * @type {boolean}
   */
  this.show_view = undefined;

  /**
   * The video level name.
   *
   * @get result
   * @type {string}
   */
  this.text_level_title = undefined;

  /**
   * The video name.
   *
   * In POST requests, it is trimmed and must be 3 to 255 characters long and at most 255 bytes long in UTF-8. It is
   * required on a create. On an edit the stored name is kept if this field is not sent, and it cannot be cleared.
   * This will be `null` in a POST request that does not send this field, and in a GET request for a video that has
   * no name in any language.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  /**
   * The URL of the video thumbnail.
   *
   * @get result
   * @type {string}
   */
  this.url_thumbnail = undefined;

  /**
   * The URL of the video file.
   *
   * This URL return with domain which you use when you call this API.
   * In case when you make request to local domain and video is
   * {@link Wl_Video_VideoElementModel.is_converted} links in file will have global domain and for correct
   * work you must replace global domain to local.
   *
   * Example for `videojs` player you can override method `beforeRequest`: <code>
   *  videojs.Vhs.xhr.beforeRequest = function(options)
   *  {
   *    if (options.uri.startsWith('https://www.'))
   *    {
   *      options.uri = options.uri.replace('https://www.', 'https://us.');
   *    }
   *    return options;
   *  }
   * </code>
   *
   * @get result
   * @type {?string}
   */
  this.url_video = null;

  /**
   * The direct URL of the video.
   *
   * @get result
   * @type {string}
   */
  this.url_video_direct = undefined;

  /**
   * The direct URL of the video for iframe.
   *
   * @get result
   * @type {string}
   */
  this.url_video_frame = undefined;

  /**
   * The video description.
   *
   * In POST requests, it must be at most `DESCRIPTION_LENGTH_MAX` characters long. On an edit
   * the stored description is kept if this field is not sent, and on a create it is empty. An empty string clears
   * the description.
   * This will be `null` in a POST request that does not send this field, and in a GET request for a video that has
   * no name in any language.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.xml_description = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Video_VideoElementModel);

/**
 * @inheritDoc
 */
Wl_Video_VideoElementModel.prototype.config=function()
{
  return {"a_field":{"a_location":{"get":{"result":true},"post":{"post":true}},"a_staff":{"get":{"result":true},"post":{"post":true}},"a_staff_info":{"get":{"result":true}},"a_staff_uid":{"get":{"result":true},"post":{"post":true}},"a_video_category":{"get":{"result":true},"post":{"post":true}},"a_video_tag":{"get":{"result":true},"post":{"post":true}},"dtl_publish":{"get":{"result":true},"post":{"post":true}},"dtl_unpublish":{"get":{"result":true},"post":{"post":true}},"dtl_upload":{"get":{"result":true}},"file_video":{"post":{"post":true}},"html_embed":{"get":{"result":true},"post":{"post":true},"put":{"post":true}},"i_calorie":{"get":{"result":true},"post":{"post":true}},"i_current_percent":{"get":{"result":true}},"i_current_time":{"get":{"result":true}},"i_duration":{"get":{"result":true},"post":{"post":true}},"i_file_upload_size":{"post":{"post":true}},"i_watch":{"get":{"result":true}},"id_embed_source":{"get":{"result":true},"put":{"result":true}},"id_location_select":{"get":{"result":true},"post":{"post":true}},"id_source":{"get":{"result":true},"post":{"post":true}},"is_backend":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"is_calorie":{"get":{"result":true},"post":{"post":true}},"is_converted":{"get":{"result":true},"post":{"get":true}},"is_published":{"get":{"result":true}},"is_video_level":{"get":{"result":true},"post":{"post":true}},"json_setup":{"get":{"result":true},"put":{"result":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_video":{"delete":{"get":true},"get":{"get":true},"post":{"get":true,"result":true}},"k_video_binary":{"get":{"result":true}},"k_video_category_primary":{"get":{"result":true},"post":{"post":true}},"k_video_level":{"get":{"result":true},"post":{"post":true}},"s_command":{"post":{"post":true}},"s_file_upload_id":{"post":{"post":true}},"s_file_upload_name":{"post":{"post":true}},"s_preview_video_key":{"get":{"result":true}},"s_thumbnail":{"post":{"post":true}},"show_calorie":{"get":{"result":true}},"show_level":{"get":{"result":true}},"show_view":{"get":{"result":true}},"text_level_title":{"get":{"result":true}},"text_title":{"get":{"result":true},"post":{"post":true}},"url_thumbnail":{"get":{"result":true}},"url_video":{"get":{"result":true}},"url_video_direct":{"get":{"result":true}},"url_video_frame":{"get":{"result":true}},"xml_description":{"get":{"result":true},"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Video_VideoElementModel.instanceGet
 * @param {string} k_business The business key.
 * @param {string} k_video The video key. *Be careful, when use this property in code, use {@link Wl_Video_VideoElementModel.k_video_binary} instead.* In this property can be key in next format: * [Deprecated] String key in old format. * String key in new format.
 * @param {boolean} is_backend If `true`, the API is being used from backend. Otherwise, this will be `false`.
 * @returns {Wl_Video_VideoElementModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Deletes the specified video.
 *
 * Permanently removes the video, its localized CMS records, and all category associations
 * from the business library. Also deletes the video file and thumbnail from storage.
 * Requires backend access with the video library management privilege.
 *
 * @function
 * @name Wl_Video_VideoElementModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Returns the data for the specified video.
 *
 * Returns detailed information about a single video, including title, description, duration,
 * categories, tags, difficulty level, assigned staff, virtual session settings, and playback
 * progress for the current user. In frontend mode, access is restricted to videos the current
 * user is allowed to watch based on their membership and login type.
 *
 * The query of the video is old and holds a subquery that finds the last watch of the user, so the rule of the
 * subqueries is off in this method alone.
 *
 * @function
 * @name Wl_Video_VideoElementModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Creates or updates a video for the specified business.
 *
 * Saves a video record with its title, description, categories, tags, difficulty level,
 * staff assignments, and access settings. When no video key is provided, a new record is
 * created; otherwise the existing record is updated. Requires backend access with the
 * video library management privilege and an active video subscription.
 *
 * On an edit, a field that is not sent keeps its stored value, and the checks run on the values that are saved.
 * An empty string clears a scalar field: the publish dates, the description, the calories (to `0`) and the level
 * (to all levels). A list is cleared by an empty list: `name[]=` in a form or `[]` in JSON; empty items of a list
 * are ignored. The categories and the name cannot be cleared, and an empty embed code keeps the stored one.
 *
 * The error codes: a missing name on a create is `title-empty`; a name shorter than 3 characters is
 * `value-too-short`; a name or a description that is too long is `value-too-long` (`value-byte-too-long` for a
 * name longer than 255 bytes); a missing or empty list of the categories is `category-empty`; a negative number of
 * calories is `rule-value-min`. An edit that sends the description without the name is refused with `title-empty`
 * when the video has no name in the language of the request.
 *
 * @function
 * @name Wl_Video_VideoElementModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */

/**
 * Validates video embed code.
 *
 * Checks that the provided embed snippet conforms to the supported embed code format. Throws
 * if the snippet is malformed or uses an unsupported source. Call this before saving to give
 * the user an immediate validation error without persisting the video record.
 *
 * @function
 * @name Wl_Video_VideoElementModel.put
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.put()
 */
