/**
 * Drops the note of a session.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Classes_StaffNote_StaffNoteModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "dtu_date,k_business,k_class_period";

  /**
   * Whether the user can change the note.
   *
   * @delete result
   * @get result
   * @post result
   * @type {boolean}
   */
  this.can_edit = undefined;

  /**
   * Start of the session, UTC, MySQL format.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.dtu_date = "";

  /**
   * HTML of the note the session shows, cleaned. On POST it is the note that was saved.
   *
   * @delete result
   * @get result
   * @post result
   * @type {string}
   */
  this.html_note = undefined;

  /**
   * Where the shown note comes from. One of {@link Wl_Classes_StaffNote_StaffNoteLayerEnum} values.
   *
   * @delete result
   * @get result
   * @post result
   * @see Wl_Classes_StaffNote_StaffNoteLayerEnum
   * @type {number}
   */
  this.id_layer = undefined;

  /**
   * Where the session takes its note from without a note of its own. One of {@link Wl_Classes_StaffNote_StaffNoteLayerEnum} values:
   * `SCHEDULE`, `CLASS_DEFAULT` or `NONE`. It equals `id_layer` when the session has no note of its own.
   *
   * @delete result
   * @get result
   * @post result
   * @see Wl_Classes_StaffNote_StaffNoteLayerEnum
   * @type {number}
   */
  this.id_layer_fallback = undefined;

  /**
   * Business key.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the session schedule.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_class_period = "";

  /**
   * XML of the note to save, as the visual editor produced it. The server cleans it and returns the result in
   * {@link Wl_Classes_StaffNote_StaffNoteModel.html_note}.
   *
   * A note of more than 600 visible characters is refused.
   *
   * @post post
   * @type {string}
   */
  this.xml_note = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Classes_StaffNote_StaffNoteModel);

/**
 * @inheritDoc
 */
Wl_Classes_StaffNote_StaffNoteModel.prototype.config=function()
{
  return {"a_field":{"can_edit":{"delete":{"result":true},"get":{"result":true},"post":{"result":true}},"dtu_date":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"html_note":{"delete":{"result":true},"get":{"result":true},"post":{"result":true}},"id_layer":{"delete":{"result":true},"get":{"result":true},"post":{"result":true}},"id_layer_fallback":{"delete":{"result":true},"get":{"result":true},"post":{"result":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_class_period":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"xml_note":{"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Classes_StaffNote_StaffNoteModel.instanceGet
 * @param {string} dtu_date Start of the session, UTC, MySQL format.
 * @param {string} k_business Business key.
 * @param {string} k_class_period Key of the session schedule.
 * @returns {Wl_Classes_StaffNote_StaffNoteModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Drops the note of a session.
 *
 * Deletes only the note of the session, an emptied one too, so that the session shows the note of its schedule or
 * of its class again. The schedule, its note and the default note of the class do not change. A session without a
 * note of its own is left as it is. Requires permission to edit sessions and attendance access. Returns the note
 * that the session shows after the change, in the same fields as `get()`.
 *
 * @function
 * @name Wl_Classes_StaffNote_StaffNoteModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Returns the note a session shows.
 *
 * Requires attendance access to the business and location. An own note, including an empty one, takes precedence
 * over the live class default. Notes are never available through client attendance tokens.
 *
 * @function
 * @name Wl_Classes_StaffNote_StaffNoteModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves the note of a session.
 *
 * Requires permission to edit sessions and attendance access. Accepts up to 600 visible Unicode characters.
 * Clearing an existing note saves an empty override; changing the class default does not replace that override.
 *
 * @function
 * @name Wl_Classes_StaffNote_StaffNoteModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
