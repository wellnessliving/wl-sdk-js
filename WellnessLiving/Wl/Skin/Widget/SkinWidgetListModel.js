/**
 * Returns widget skins grouped by widget type for the given business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Skin_Widget_SkinWidgetListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Skin_Widget_SkinWidgetListModel_a_widget_skin
   * @property {string} k_skin Skin key.
   * @property {string} s_foreign_id ID of the widget in the widget service: the `k_schema` of its shareable link. An empty string for a skin made in `WellnessLiving`, and for a caller who is neither a `WellnessLiving` administrator nor a staff member who may view or edit the widgets of the business.
   * @property {string} text_widget_name Widget name.
   */

  /**
   * List of Widget skins grouped by widget type.
   *
   * Skin type, one of {@link RsSkinSid} constants.
   *
   * The array structure:
   * Keys - Skin type, one of {@link RsSkinSid} constants.
   * Values - arrays with next keys:
   *
   * @get result
   * @type {Wl_Skin_Widget_SkinWidgetListModel_a_widget_skin[]}
   */
  this.a_widget_skin = undefined;

  /**
   * Business key.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Skin_Widget_SkinWidgetListModel);

/**
 * @inheritDoc
 */
Wl_Skin_Widget_SkinWidgetListModel.prototype.config=function()
{
  return {"a_field":{"a_widget_skin":{"get":{"result":true}},"k_business":{"get":{"get":true}}}};
};

/**
 * Returns widget skins grouped by widget type for the given business.
 *
 * Returns all configured widget skins for the business, organized by widget type. Used to
 * populate the widget management list so administrators can select and edit existing skins.
 *
 * The ID of a widget in the widget service, `s_foreign_id` of {@link Wl_Skin_Widget_SkinWidgetListModel.a_widget_skin}, is
 * returned only to a `WellnessLiving` administrator and to a staff member of the business who may view or edit
 * its widgets ({@link Wl_Privilege_PrivilegeSid} or {@link Wl_Privilege_PrivilegeSid}).
 * Every other caller gets the same list with an empty string in that key.
 *
 * @function
 * @name Wl_Skin_Widget_SkinWidgetListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
