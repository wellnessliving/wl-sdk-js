/**
 * Returns field data.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Member_Progress_Field_Edit_FieldModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * A list of field measurement. See {@link Wl_Member_Progress_Field_MeasurementSid}.
   *
   * @get result
   * @type {number[]}
   */
  this.a_measurement = undefined;

  /**
   * A list of field type. See {@link Wl_Member_Progress_Field_TypeSid}.
   *
   * @get result
   * @type {number[]}
   */
  this.a_type = undefined;

  /**
   * Field ID. One of the {@link Wl_Member_Progress_Field_ProgressFieldSid} constant.
   *
   * @get result
   * @see Wl_Member_Progress_Field_ProgressFieldSid
   * @type {number}
   */
  this.id_field = undefined;

  /**
   * Field measurement unit ID.
   *
   * One of the {@link Wl_Member_Progress_Field_MeasurementSid} constants.
   *
   * When the field is saved, a unit that is not sent or is empty keeps the saved unit.
   *
   * @get result
   * @post post
   * @see Wl_Member_Progress_Field_MeasurementSid
   * @type {number}
   */
  this.id_measurement_unit = 0;

  /**
   * Field type ID.
   *
   * One of the {@link Wl_Member_Progress_Field_TypeSid} constants.
   *
   * When the field is saved, a type that is not sent or is empty keeps the saved type.
   *
   * @get result
   * @post post
   * @see Wl_Member_Progress_Field_TypeSid
   * @type {number}
   */
  this.id_type = 0;

  /**
   * Whether field is active and should be displayed on page.
   *
   * When the field is saved, a value that is not sent keeps the saved value.
   *
   * @get result
   * @post post
   * @type {boolean}
   */
  this.is_active = false;

  /**
   * Whether this field is public. If this field is set to `false`, this field is not visible to clients.
   *
   * When the field is saved, a value that is not sent keeps the saved value.
   *
   * @get result
   * @post post
   * @type {boolean}
   */
  this.is_public = false;

  /**
   * Whether field value is required for clients.
   *
   * When the field is saved, a value that is not sent keeps the saved value.
   *
   * @get result
   * @post post
   * @type {boolean}
   */
  this.is_require = false;

  /**
   * Whether field value is required for staffs.
   *
   * When the field is saved, a value that is not sent keeps the saved value.
   *
   * @get result
   * @post post
   * @type {boolean}
   */
  this.is_require_staff = false;

  /**
   * Business key.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Field key.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_field = "";

  /**
   * Field title.
   * Only titles of the custom progress fields can be changed.
   *
   * When the field is saved and the title is sent for a custom field, it is required and must not be empty. A title
   * sent for a standard measurement is ignored.
   *
   * `null` if the title is not sent: the saved title is kept.
   *
   * @get result
   * @post post,result
   * @type {?string}
   */
  this.text_title = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Member_Progress_Field_Edit_FieldModel);

/**
 * @inheritDoc
 */
Wl_Member_Progress_Field_Edit_FieldModel.prototype.config=function()
{
  return {"a_field":{"a_measurement":{"get":{"result":true}},"a_type":{"get":{"result":true}},"id_field":{"get":{"result":true}},"id_measurement_unit":{"get":{"result":true},"post":{"post":true}},"id_type":{"get":{"result":true},"post":{"post":true}},"is_active":{"get":{"result":true},"post":{"post":true}},"is_public":{"get":{"result":true},"post":{"post":true}},"is_require":{"get":{"result":true},"post":{"post":true}},"is_require_staff":{"get":{"result":true},"post":{"post":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"k_field":{"get":{"get":true},"post":{"get":true}},"text_title":{"get":{"result":true},"post":{"post":true,"result":true}}}};
};

/**
 * Returns field data.
 *
 * Loads the configuration of the specified progress field for the given business, including its type,
 * measurement unit, visibility settings, and title, and populates the result properties accordingly.
 *
 * The user must be able to enter the backend of the business (a staff member or a user of the system allowed
 * there, from an allowed IP address, while the business is active and not removed) and have the privilege to
 * manage the Progress Log there, or be an administrator of the system.
 *
 * @function
 * @name Wl_Member_Progress_Field_Edit_FieldModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves field data.
 *
 * Updates the configuration of the specified progress field, validating measurement unit, type, and title
 * constraints before persisting the changes. Logs the change when the field data is modified.
 *
 * This is a partial update: only the values that are sent change. A value that is not sent keeps the saved one,
 * so a flag is switched off only by sending `false`.
 *
 * The user must be able to enter the backend of the business (a staff member or a user of the system allowed
 * there, from an allowed IP address, while the business is active and not removed) and have the privilege to
 * manage the Progress Log there, or be an administrator of the system.
 *
 * @function
 * @name Wl_Member_Progress_Field_Edit_FieldModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
