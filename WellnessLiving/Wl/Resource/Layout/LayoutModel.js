/**
 * Deletes an asset layout.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Resource_Layout_LayoutModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_resource_layout";

  /**
   * @typedef {{}} Wl_Resource_Layout_LayoutModel_a_resource_a_image_a_image
   * @property {number} i_height Actual height of thumbnail image.
   * @property {number} i_height_src Height of original image.
   * @property {number} i_rotate Angle on which image was rotated compared to the original.
   * @property {number} i_width Actual width of thumbnail image.
   * @property {number} i_width_src Width of original image.
   * @property {boolean} is-resize Whether thumbnail is a resized variant of original image. If `false`, `url-thumbnail` equals `url-view`.
   * @property {string} url-thumbnail URL to resized and rotated image in file storage. If the original is larger than the specified dimensions, a thumbnail is created and its link is returned. Otherwise, the link to the original image is returned here.
   * @property {string} url-view URL to original image in file storage.
   */

  /**
   * @typedef {{}} Wl_Resource_Layout_LayoutModel_a_resource_a_image
   * @property {Wl_Resource_Layout_LayoutModel_a_resource_a_image_a_image} a_image Image data.
   * @property {number} i_angle Angle of shape rotation. Is set only if `sid_image` equals to `shape`.
   * @property {number} i_height Height of image.
   * @property {number} i_width Width of image.
   * @property {boolean} is_empty Whether is empty.
   * @property {string} k_resource Resource key.
   * @property {string} sid_image Image kind. String representation of one of {@link Wl_Resource_Image_ImageSid} constants.
   * @property {string} sid_image_icon Icon name. String representation of one of {@link Wl_Resource_Image_ImageIconSid} constants. Is set only if `sid_image` equals to `image`.
   * @property {string} sid_image_shape Shape name. String representation of one of {@link Wl_Resource_Image_ImageShapeSid} constants. Is set only if `sid_image` equals to `shape`.
   * @property {string} url Path to image.
   */

  /**
   * @typedef {{}} Wl_Resource_Layout_LayoutModel_a_resource
   * @property {Wl_Resource_Layout_LayoutModel_a_resource_a_image} a_image The asset's appearance information.
   * @property {number} i_cell_x The vertical cell number. Not empty if assets are snapped to grid.
   * @property {number} i_cell_y The horizontal cell number. Not empty if assets are snapped to grid.
   * @property {number} i_index Asset number.
   * @property {number} i_left The horizontal offset in pixels. Not empty if assets aren't snapped to grid.
   * @property {number} i_top The vertical offset in pixels. Not empty if assets aren't snapped to grid.
   * @property {string} k_resource The asset key.
   * @property {string} s_name Asset name.
   * @property {string} s_title The asset title.
   */

  /**
   * The list of assets.
   *
   * For POST, the assets to place on the layout, replacing the stored list; `null` to keep the stored list. The keys
   * `a_image` and `s_title` are ignored. Every asset must be of the asset category and at the location of the
   * layout. Its position is `i_cell_x` and `i_cell_y` if the layout is snapped to the grid, `i_left` and `i_top`
   * otherwise. The stored assets that GET does not return, because the asset is inactive or its number is above
   * its quantity, are kept where their position fits the grid mode of the layout, unless the list holds the same
   * asset with the same number. A stored asset that does not exist any more, or is now of another category or at
   * another location, is dropped. The list may not be empty. `s_name` is a text of at most 65535 bytes, and may be
   * absent.
   *
   * Every element contains the following keys:
   *
   * @get result
   * @post post
   * @type {Wl_Resource_Layout_LayoutModel_a_resource[]}
   */
  this.a_resource = undefined;

  /**
   * @typedef {{}} Wl_Resource_Layout_LayoutModel_a_shape_custom
   * @property {number} f_height The height for the shape {@link Wl_Resource_Layout_Shape_LayoutShapeSid}. Empty for other shapes.
   * @property {number} f_width The width for the shape {@link Wl_Resource_Layout_Shape_LayoutShapeSid}. Empty for other shapes.
   * @property {number} i_degree_from The start angle for the shape {@link Wl_Resource_Layout_Shape_LayoutShapeSid}. Empty for other shapes.
   * @property {number} i_degree_to The start angle for shape {@link Wl_Resource_Layout_Shape_LayoutShapeSid}. Empty for other shapes.
   * @property {number} i_left The position of the shape by horizontal axis.
   * @property {number} i_radius The radius for shapes {@link Wl_Resource_Layout_Shape_LayoutShapeSid} and {@link Wl_Resource_Layout_Shape_LayoutShapeSid}. Empty for other shapes.
   * @property {number} i_top The position of the shape by vertical axis.
   * @property {number} id_resource_layout_shape The shape type ID. One of the {@link Wl_Resource_Layout_Shape_LayoutShapeSid} constants.
   * @property {string} k_resource_layout_shape The shape key.
   * @property {string} s_color_background The shape's background color.
   * @property {string} s_color_foreground The shape's foreground color.
   * @property {string} s_text The shape's title.
   */

  /**
   * A list of custom shapes.
   *
   * For POST, the custom shapes to place on the layout, replacing the stored list; `null` to keep the stored list,
   * without the shapes that were deleted since. Every shape must be of the business {@link Wl_Resource_Layout_LayoutModel.k_business},
   * and `f_height`, `f_width`, `i_left`, `i_radius` and `i_top` must be numbers. The other keys are ignored.
   *
   * Every element is an array with the following keys:
   *
   * @get result
   * @post post
   * @type {Wl_Resource_Layout_LayoutModel_a_shape_custom[]}
   */
  this.a_shape_custom = undefined;

  /**
   * @typedef {{}} Wl_Resource_Layout_LayoutModel_a_shape_icon
   * @property {number} i_cell_x The cell number, positioned by the horizontal axis. Empty if grid is turned off.
   * @property {number} i_cell_y The cell number, positioned by the vertical axis. Empty if grid is turned off.
   * @property {number} i_left The horizontal position in pixels. Empty if grid is turned on.
   * @property {number} i_top The vertical position in pixels. Empty if grid is turned on.
   * @property {number} id_shape_icon The icon ID. One of the {@link Wl_Resource_Image_ImageIconSid} constants.
   */

  /**
   * A list of shapes and icons.
   *
   * For POST, the shapes and icons to place on the layout, replacing the stored list; `null` to keep the stored
   * list. Their position is `i_cell_x` and `i_cell_y` if the layout is snapped to the grid, `i_left` and `i_top`
   * otherwise. Other keys are ignored.
   *
   * Every element is an array with the following keys:
   *
   * @get result
   * @post post
   * @type {Wl_Resource_Layout_LayoutModel_a_shape_icon[]}
   */
  this.a_shape_icon = undefined;

  /**
   * The ratio of the width of the layout to its height.
   *
   * For GET, `null` if the layout has no ratio stored.
   * For POST, `null` to keep the stored ratio, or `1` for a new layout.
   *
   * @get result
   * @post post
   * @type {?number}
   */
  this.f_resolution = null;

  /**
   * The grid size.
   *
   * For POST, from 1 to 100; is used if snap to grid is enabled. `null` to keep the stored size.
   *
   * @get result
   * @post post
   * @type {number}
   */
  this.i_grid = 0;

  /**
   * The size of the elements of the layout.
   *
   * For POST, `null` to keep the stored size, or {@link Wl_Resource_Layout_LayoutItemSizeSid} for a new layout.
   *
   * @get result
   * @post post
   * @see Wl_Resource_Layout_LayoutItemSizeSid
   * @type {?number}
   */
  this.id_resource_layout_item_size = null;

  /**
   * This will be `true` if snap to grid is enabled. Otherwise, this will be `false`.
   *
   * For POST, `null` to keep the stored value, or `false` for a new layout.
   *
   * @get result
   * @post post
   * @type {boolean}
   */
  this.is_grid = false;

  /**
   * The key of the business.
   *
   *
   * For GET, the business to which the location of the layout must belong: a layout of another business is
   * refused. `null` not to check it.
   * For POST and DELETE, the business whose layout is written; required. The current user must have the access to
   * edit the assets of this business.
   *
   * @delete get
   * @get get
   * @post get
   * @type {?string}
   */
  this.k_business = null;

  /**
   * The key of the location of the layout.
   *
   *
   * For POST, required: the location of the business {@link Wl_Resource_Layout_LayoutModel.k_business}. A category has one layout at
   * a location, so POST changes the layout of the category and the location if there is one, and creates it
   * otherwise.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.k_location = null;

  /**
   * The key of the layout.
   *
   * For GET and DELETE, the layout to show or to delete.
   * For POST, the result: the layout that was created or changed.
   *
   * @delete get
   * @get get
   * @post result
   * @type {string}
   */
  this.k_resource_layout = "";

  /**
   * The key of the asset category.
   *
   * For POST, required: the asset category of the business {@link Wl_Resource_Layout_LayoutModel.k_business}.
   *
   * @get result
   * @post post
   * @type {string}
   */
  this.k_resource_type = "";

  /**
   * The color for active assets. Hex encoding with prefix `#`.
   *
   * For POST, `null` to keep the stored color, or `#1763B2` for a new layout.
   *
   * @get result
   * @post post
   * @type {string}
   */
  this.s_color_active = "";

  /**
   * This will be `true` if asset names are displayed. Otherwise, this will be `false`.
   *
   * For POST, `null` to keep the stored value, or `true` for a new layout.
   *
   * @get result
   * @post post
   * @type {boolean}
   */
  this.show_name = false;

  /**
   * This will be `true` if asset numbers are displayed. Otherwise, this will be `false`.
   *
   * For POST, `null` to keep the stored value, or `true` for a new layout.
   *
   * @get result
   * @post post
   * @type {boolean}
   */
  this.show_number = false;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Resource_Layout_LayoutModel);

/**
 * @inheritDoc
 */
Wl_Resource_Layout_LayoutModel.prototype.config=function()
{
  return {"a_field":{"a_resource":{"get":{"result":true},"post":{"post":true}},"a_shape_custom":{"get":{"result":true},"post":{"post":true}},"a_shape_icon":{"get":{"result":true},"post":{"post":true}},"f_resolution":{"get":{"result":true},"post":{"post":true}},"i_grid":{"get":{"result":true},"post":{"post":true}},"id_resource_layout_item_size":{"get":{"result":true},"post":{"post":true}},"is_grid":{"get":{"result":true},"post":{"post":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_location":{"get":{"result":true},"post":{"post":true}},"k_resource_layout":{"delete":{"get":true},"get":{"get":true},"post":{"result":true}},"k_resource_type":{"get":{"result":true},"post":{"post":true}},"s_color_active":{"get":{"result":true},"post":{"post":true}},"show_name":{"get":{"result":true},"post":{"post":true}},"show_number":{"get":{"result":true},"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Resource_Layout_LayoutModel.instanceGet
 * @param {string} k_resource_layout The key of the layout. For GET and DELETE, the layout to show or to delete. For POST, the result: the layout that was created or changed.
 * @returns {Wl_Resource_Layout_LayoutModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Deletes an asset layout.
 *
 * Deletes the layout {@link Wl_Resource_Layout_LayoutModel.k_resource_layout} of the business {@link Wl_Resource_Layout_LayoutModel.k_business}. The
 * assets and the custom shapes of the layout stay.
 *
 * @function
 * @name Wl_Resource_Layout_LayoutModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Returns information about the specified asset layout, including assets and custom shapes.
 *
 * Returns the full layout configuration including the asset list with positions and images, custom shapes with
 * coordinates and colors, and display settings such as grid dimensions and number visibility.
 * Only the assets of the asset category and of the location of the layout are returned, and only the custom shapes
 * of the business of the location. If {@link Wl_Resource_Layout_LayoutModel.k_business} is sent, a layout of another business is
 * refused. The result has every field that POST takes, under the same names.
 *
 * @function
 * @name Wl_Resource_Layout_LayoutModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Creates or changes an asset layout.
 *
 * Saves the layout of the asset category {@link Wl_Resource_Layout_LayoutModel.k_resource_type} at the location
 * {@link Wl_Resource_Layout_LayoutModel.k_location} of the business {@link Wl_Resource_Layout_LayoutModel.k_business}: creates it if the category has no
 * layout at the location yet, and changes it otherwise. A field that is not sent keeps its stored value, or takes
 * its default for a new layout. The result of GET may be sent back as it is: it changes nothing. A layout is never
 * deleted by POST: a layout without assets is refused. The key of the saved layout is returned in
 * {@link Wl_Resource_Layout_LayoutModel.k_resource_layout}.
 *
 * @function
 * @name Wl_Resource_Layout_LayoutModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
