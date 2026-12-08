/**
 * Deletes a custom shape.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Resource_Layout_Shape_LayoutShapeModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * The start angle of the cut sector of the shape {@link Wl_Resource_Layout_Shape_LayoutShapeSid}, from 0 to 360 degrees.
   * Is not stored for other shapes.
   *
   * For POST, `null` for `0`. For PUT, `null` to keep the stored angle.
   *
   * @post post
   * @put post
   * @see Wl_Resource_Layout_Shape_LayoutShapeSid
   * @type {?number}
   */
  this.i_degree_from = null;

  /**
   * The end angle of the cut sector of the shape {@link Wl_Resource_Layout_Shape_LayoutShapeSid}, from 0 to 360 degrees.
   * Is not stored for other shapes.
   *
   * For POST, `null` for `0`. For PUT, `null` to keep the stored angle.
   *
   * @post post
   * @put post
   * @see Wl_Resource_Layout_Shape_LayoutShapeSid
   * @type {?number}
   */
  this.i_degree_to = null;

  /**
   * The type of the new shape. Required.
   *
   * @post post
   * @see Wl_Resource_Layout_Shape_LayoutShapeSid
   * @type {?number}
   */
  this.id_resource_layout_shape = null;

  /**
   * The key of the business of the shape. Required.
   *
   *
   * The current user must have the access to edit the assets of this business. For PUT and DELETE, a shape of
   * another business is refused.
   *
   * @delete get
   * @post get
   * @put get
   * @type {?string}
   */
  this.k_business = null;

  /**
   * The key of the shape.
   *
   *
   * For PUT and DELETE, the shape to change or to delete. For POST, the result: the new shape.
   *
   * @delete get
   * @post result
   * @put get
   * @type {?string}
   */
  this.k_resource_layout_shape = null;

  /**
   * The color of the shape, in hex with the leading `#`.
   *
   * For POST, `null` for the default color. For PUT, `null` to keep the stored color.
   *
   * @post post
   * @put post
   * @type {?string}
   */
  this.s_color_background = null;

  /**
   * The color of the label of the shape, in hex with the leading `#`.
   *
   * For POST, `null` for the default color. For PUT, `null` to keep the stored color.
   *
   * @post post
   * @put post
   * @type {?string}
   */
  this.s_color_foreground = null;

  /**
   * The label of the shape, at most 65535 bytes.
   *
   * For POST, `null` for no label. For PUT, `null` to keep the stored label.
   *
   * @post post
   * @put post
   * @type {?string}
   */
  this.s_text = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Resource_Layout_Shape_LayoutShapeModel);

/**
 * @inheritDoc
 */
Wl_Resource_Layout_Shape_LayoutShapeModel.prototype.config=function()
{
  return {"a_field":{"i_degree_from":{"post":{"post":true},"put":{"post":true}},"i_degree_to":{"post":{"post":true},"put":{"post":true}},"id_resource_layout_shape":{"post":{"post":true}},"k_business":{"delete":{"get":true},"post":{"get":true},"put":{"get":true}},"k_resource_layout_shape":{"delete":{"get":true},"post":{"result":true},"put":{"get":true}},"s_color_background":{"post":{"post":true},"put":{"post":true}},"s_color_foreground":{"post":{"post":true},"put":{"post":true}},"s_text":{"post":{"post":true},"put":{"post":true}}}};
};

/**
 * Deletes a custom shape.
 *
 * Deletes the shape {@link Wl_Resource_Layout_Shape_LayoutShapeModel.k_resource_layout_shape} of the business
 * {@link Wl_Resource_Layout_Shape_LayoutShapeModel.k_business}. The asset layouts that hold the shape keep its position until they are saved
 * again: the saving drops it, and GET of a layout does not return it.
 *
 * @function
 * @name Wl_Resource_Layout_Shape_LayoutShapeModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Creates a custom shape.
 *
 * Creates a shape of the type {@link Wl_Resource_Layout_Shape_LayoutShapeModel.id_resource_layout_shape} for the business
 * {@link Wl_Resource_Layout_Shape_LayoutShapeModel.k_business}, and returns its key in {@link Wl_Resource_Layout_Shape_LayoutShapeModel.k_resource_layout_shape}.
 * The colors that are not sent take the default colors, the label is empty if it is not sent, and the angles are
 * `0` if they are not sent.
 *
 * @function
 * @name Wl_Resource_Layout_Shape_LayoutShapeModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */

/**
 * Changes a custom shape.
 *
 * Changes the shape {@link Wl_Resource_Layout_Shape_LayoutShapeModel.k_resource_layout_shape} of the business
 * {@link Wl_Resource_Layout_Shape_LayoutShapeModel.k_business}. A field that is not sent keeps its stored value. The angles are stored for
 * the shape {@link Wl_Resource_Layout_Shape_LayoutShapeSid} only.
 *
 * @function
 * @name Wl_Resource_Layout_Shape_LayoutShapeModel.put
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.put()
 */
