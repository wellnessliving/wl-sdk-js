/**
 * Moves an appointment type to another category, and sets the order of the appointment types of a category.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Service_Editor_AppointmentMoveModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * The keys of all the appointment types of the category {@link Wl_Service_Editor_AppointmentMoveModel.k_service_category_result},
   * in their order after the call.
   *
   * @post result
   * @type {string[]}
   */
  this.a_service = undefined;

  /**
   * The keys of the appointment types in their new order. 
   *
   * Every key is of an appointment type of the current category of the moved appointment type, or of the category
   * {@link Wl_Service_Editor_AppointmentMoveModel.k_service_category}, and no key is repeated. The given appointment types take the
   * positions that they hold now, in the order of this list, and the other appointment types keep theirs. A list of
   * one key changes nothing.
   *
   * `null` keeps the order.
   *
   * @post post
   * @type {?string[]}
   */
  this.a_sort = null;

  /**
   * The key of the business of the appointment type.
   *
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the appointment type to move, or whose category is sorted.
   *
   * @post get
   * @type {string}
   */
  this.k_service = "";

  /**
   * The key of the category of the business to move the appointment type to.
   *
   *
   * An active appointment type cannot be moved into an inactive category. An inactive one can be moved into any
   * category of the business.
   *
   * `null` keeps the category of the appointment type.
   *
   * @post post
   * @type {?string}
   */
  this.k_service_category = null;

  /**
   * The key of the category of the appointment type after the call.
   *
   * @post result
   * @type {string}
   */
  this.k_service_category_result = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Service_Editor_AppointmentMoveModel);

/**
 * @inheritDoc
 */
Wl_Service_Editor_AppointmentMoveModel.prototype.config=function()
{
  return {"a_field":{"a_service":{"post":{"result":true}},"a_sort":{"post":{"post":true}},"k_business":{"post":{"get":true}},"k_service":{"post":{"get":true}},"k_service_category":{"post":{"post":true}},"k_service_category_result":{"post":{"result":true}}}};
};

/**
 * @function
 * @name Wl_Service_Editor_AppointmentMoveModel.instanceGet
 * @param {string} k_business The key of the business of the appointment type.
 * @returns {Wl_Service_Editor_AppointmentMoveModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Moves an appointment type to another category, and sets the order of the appointment types of a category.
 *
 * Moves the appointment type to the category {@link Wl_Service_Editor_AppointmentMoveModel.k_service_category} when it is given, and
 * sets the order {@link Wl_Service_Editor_AppointmentMoveModel.a_sort} when it is given; at least one of them is required. A change
 * of the category or of the order turns the sorting of the appointment types of the business to the custom order,
 * and keeps the direction of the sorting that the business has. Returns the category of the appointment type after
 * the call and all the appointment types of that category in their order.
 *
 * @function
 * @name Wl_Service_Editor_AppointmentMoveModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
