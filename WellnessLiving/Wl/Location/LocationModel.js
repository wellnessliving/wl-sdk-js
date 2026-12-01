/**
 * Creates new location or edits the existing location.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Location_LocationModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * The key of the business.
   * This field is required.
   *
   * @post post
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the city.
   * This field is required for creating a new location.
   *
   * @post post
   * @type {?string}
   */
  this.k_city = null;

  /**
   * The key of the location.
   * This will be `null` if it's being used to create a new location.
   *
   * @post post,result
   * @type {?string}
   */
  this.k_location = null;

  /**
   * The key of the time zone.
   * This field is optional.
   *
   * When the time zone of an existing location changes, the dates of its visits, appointments and staff and resource
   * busy times are converted to the new time zone, so that their local time stays the same. This can take long for a
   * big business.
   *
   * @post post
   * @type {?string}
   */
  this.k_timezone = null;

  /**
   * The address of the location.
   * This field is required for creating a new location.
   *
   * @post post
   * @type {?string}
   */
  this.text_address = null;

  /**
   * The mail address.
   * `null` if the field is not sent: an edit keeps the stored value, and a new location gets no mail address.
   * An empty string removes the stored value.
   *
   * @post post
   * @type {?string}
   */
  this.text_email = null;

  /**
   * The phone number.
   * `null` if the field is not sent: an edit keeps the stored value, and a new location gets no phone number.
   * An empty string removes the stored value.
   *
   * @post post
   * @type {?string}
   */
  this.text_phone = null;

  /**
   * The postal code.
   * `null` if the field is not sent: an edit keeps the stored value, and a new location gets no postal code.
   * An empty string removes the stored value.
   *
   * @post post
   * @type {?string}
   */
  this.text_postal = null;

  /**
   * The title of the location.
   * This field is required for creating a new location.
   *
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Location_LocationModel);

/**
 * @inheritDoc
 */
Wl_Location_LocationModel.prototype.config=function()
{
  return {"a_field":{"k_business":{"post":{"post":true}},"k_city":{"post":{"post":true}},"k_location":{"post":{"post":true,"result":true}},"k_timezone":{"post":{"post":true}},"text_address":{"post":{"post":true}},"text_email":{"post":{"post":true}},"text_phone":{"post":{"post":true}},"text_postal":{"post":{"post":true}},"text_title":{"post":{"post":true}}}};
};

/**
 * Creates new location or edits the existing location.
 *
 * When {@link Wl_Location_LocationModel.k_location} is omitted, creates a new location requiring {@link Wl_Location_LocationModel.k_city},
 * {@link Wl_Location_LocationModel.text_address}, and {@link Wl_Location_LocationModel.text_title}.
 * When {@link Wl_Location_LocationModel.k_location} is provided, updates only the supplied fields of the existing location.
 * Returns the key of the created or updated location.
 * An empty string in {@link Wl_Location_LocationModel.text_email}, {@link Wl_Location_LocationModel.text_phone} or
 * {@link Wl_Location_LocationModel.text_postal} removes the stored value of that field.
 * Changing or clearing the city, address, mail address, phone, postal code or title of an existing location needs
 * the privilege to manage the general information of locations.
 *
 * When {@link Wl_Location_LocationModel.k_timezone} of an existing location changes, the dates of its visits, appointments
 * and staff and resource busy times are converted to the new time zone, so that their local time stays the same.
 * This can take long for a big business. If the dates cannot be converted, the error `timezone-change-fail` is
 * returned and nothing is changed.
 *
 * @function
 * @name Wl_Location_LocationModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
