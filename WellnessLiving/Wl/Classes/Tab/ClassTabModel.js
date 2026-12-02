/**
 * Hides the tab.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Classes_Tab_ClassTabModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * ID of class tab object. One of {@link Wl_Classes_Tab_TabSid} constants.
   * `null` to hide class tab.
   *
   * @post post
   * @see Wl_Classes_Tab_TabSid
   * @type {?number}
   */
  this.id_class_tab_object = null;

  /**
   * Id of class tab type if this class tab is system default. One of {@link Wl_Classes_Tab_TabSid} constants.
   * `null` to hide class tab or if class tab is not system default.
   *
   * @post post
   * @see Wl_Classes_Tab_TabSid
   * @type {?number}
   */
  this.id_class_tab_system = null;

  /**
   * Business key. 
   * `null` to hide class tab.
   *
   * Required for DELETE: the business to which the class tab must belong.
   *
   * @delete post
   * @post post
   * @type {?string}
   */
  this.k_business = null;

  /**
   * Class tab key. 
   * `null` to create new class tab.
   *
   * @delete get
   * @post get,result
   * @type {?string}
   */
  this.k_class_tab = null;

  /**
   * Key of the asset category that the tab shows. 
   * May be set only for tabs with {@link Wl_Classes_Tab_ClassTabModel.id_class_tab_object} {@link Wl_Classes_Tab_TabSid}.
   *
   * `null` if not sent: the stored category is kept (no category for a new tab).
   * Empty string to remove the category, so that the tab shows all asset categories.
   *
   * @post post
   * @type {?string}
   */
  this.k_resource_type = null;

  /**
   * Key of the appointment category that the tab shows. 
   * May be set only for tabs with {@link Wl_Classes_Tab_ClassTabModel.id_class_tab_object} {@link Wl_Classes_Tab_TabSid}.
   *
   * `null` if not sent: the stored category is kept (no category for a new tab).
   * Empty string to remove the category, so that the tab shows all appointment categories.
   *
   * @post post
   * @type {?string}
   */
  this.k_service_category = null;

  /**
   * Class tab title.
   * `null` to hide class tab.
   *
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Classes_Tab_ClassTabModel);

/**
 * @inheritDoc
 */
Wl_Classes_Tab_ClassTabModel.prototype.config=function()
{
  return {"a_field":{"id_class_tab_object":{"post":{"post":true}},"id_class_tab_system":{"post":{"post":true}},"k_business":{"delete":{"post":true},"post":{"post":true}},"k_class_tab":{"delete":{"get":true},"post":{"get":true,"result":true}},"k_resource_type":{"post":{"post":true}},"k_service_category":{"post":{"post":true}},"text_title":{"post":{"post":true}}}};
};

/**
 * Hides the tab.
 *
 * Hides the tab of the business, so that the Book Now page does not show it any more. A default tab can not be
 * hidden. The user must have the privilege to edit tabs of the business.
 *
 * @function
 * @name Wl_Classes_Tab_ClassTabModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Edits or creates new tab.
 *
 * Creates a tab of the Book Now page of the business, or edits the tab given in `k_class_tab`. An appointment tab
 * and an asset tab may show one category only. The user must have the privilege to edit tabs of the business.
 *
 * @function
 * @name Wl_Classes_Tab_ClassTabModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
