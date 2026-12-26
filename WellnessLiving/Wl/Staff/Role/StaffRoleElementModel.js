/**
 * Returns a staff role of a business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Staff_Role_StaffRoleElementModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_business_role,id_privilege_role";

  /**
   * @typedef {{}} Wl_Staff_Role_StaffRoleElementModel_a_privilege
   * @property {number} id_privilege The permission. One of {@link Wl_Privilege_PrivilegeSid} constants.
   * @property {boolean} is_on `true` if the role grants the permission, `false` if it does not.
   */

  /**
   * The permissions of the role.
   *
   * In the result: every permission once, except the ones that {@link Wl_Staff_Role_StaffRoleElementModel.id_service_apply} and
   * {@link Wl_Staff_Role_StaffRoleElementModel.id_form_amend} store.
   *
   * In a POST request: the permissions to change. A permission that is not sent keeps its value. A change of a
   * permission that the user may not change on the staff role page is refused, and so is a permission turned on that
   * the user does not have, unless the user is an administrator. The permissions that
   * {@link Wl_Staff_Role_StaffRoleElementModel.id_service_apply} and {@link Wl_Staff_Role_StaffRoleElementModel.id_form_amend} store are refused
   * here.
   *
   * Every item:
   *
   * @get result
   * @post post
   * @type {Wl_Staff_Role_StaffRoleElementModel_a_privilege[]}
   */
  this.a_privilege = undefined;

  /**
   * @typedef {{}} Wl_Staff_Role_StaffRoleElementModel_a_report
   * @property {number[]} a_report_id The IDs of the reports of the category that the role may open.
   * @property {number} id_report_category The report category. One of {@link RsReportCategorySid} constants.
   */

  /**
   * The reports that the role may open, for every report category.
   *
   * In the result: every category. A category of a permission that the role does not have still lists its reports.
   *
   * In a POST request: the categories to change. A category that is not sent keeps its reports. A category that is
   * sent while the role has its permission must have at least one report of the category, unless the category has no
   * report for the business; the reports that the category does not have are left out.
   *
   * Every item:
   *
   * @get result
   * @post post
   * @type {Wl_Staff_Role_StaffRoleElementModel_a_report[]}
   */
  this.a_report = undefined;

  /**
   * @typedef {{}} Wl_Staff_Role_StaffRoleElementModel_a_staff_move
   * @property {string} text_name Name of the staff member.
   * @property {string} uid_staff User key of the staff member.
   */

  /**
   * The staff members who had the role and were moved to the role of
   * {@link Wl_Staff_Role_StaffRoleElementModel.k_business_role_substitute} or
   * {@link Wl_Staff_Role_StaffRoleElementModel.id_privilege_role_substitute}, because the role is turned off.
   *
   * Empty when the role stays active, or nobody had the role. Every item:
   *
   * @post result
   * @type {Wl_Staff_Role_StaffRoleElementModel_a_staff_move[]}
   */
  this.a_staff_move = undefined;

  /**
   * The choice of Amending forms: which completed forms the staff of the role may amend.
   *
   * {@link Wl_Privilege_ButtonTypeSid} - the forms of their own clients, {@link Wl_Privilege_ButtonTypeSid} - the forms of the
   * clients of their locations, {@link Wl_Privilege_ButtonTypeSid} - all the forms.
   *
   * In a POST request: `null` if it is not sent: the choice is kept.
   *
   * @get result
   * @post post
   * @see Wl_Privilege_ButtonTypeSid
   * @type {?number}
   */
  this.id_form_amend = null;

  /**
   * ID of a default role that the business never changed.
   *
   * When the business has a copy of this default role, the copy is the role. When it has none, a POST request makes
   * the copy. Ignored when {@link Wl_Staff_Role_StaffRoleElementModel.k_business_role} is sent. `null` when a role is named by its
   * key, or a POST request creates a custom role.
   *
   * @get get
   * @post get
   * @see RsPrivilegeRoleSid
   * @type {?number}
   */
  this.id_privilege_role = null;

  /**
   * ID of the default role to move the staff members of the role to, when the role is turned off and that default
   * role was never changed by the business.
   *
   * Ignored when {@link Wl_Staff_Role_StaffRoleElementModel.k_business_role_substitute} is sent. `null` if it is not sent.
   *
   * @post post
   * @see RsPrivilegeRoleSid
   * @type {?number}
   */
  this.id_privilege_role_substitute = null;

  /**
   * The choice of Services and schedules: whose schedules the staff of the role work with.
   *
   * {@link Wl_Privilege_ButtonTypeSid} - their own schedules, {@link Wl_Privilege_ButtonTypeSid} - all the schedules,
   * {@link Wl_Privilege_ButtonTypeSid} - the choice is made for every permission of the schedules apart.
   *
   * In a POST request: `null` if it is not sent: the choice is kept.
   *
   * @get result
   * @post post
   * @see Wl_Privilege_ButtonTypeSid
   * @type {?number}
   */
  this.id_service_apply = null;

  /**
   * Whether the role is active.
   *
   * `true` if the role is active, `false` if it is turned off. To turn off a role that staff members have, send also
   * the role to move them to: {@link Wl_Staff_Role_StaffRoleElementModel.k_business_role_substitute} or
   * {@link Wl_Staff_Role_StaffRoleElementModel.id_privilege_role_substitute}.
   *
   * In a POST request: `null` if it is not sent: the value is kept, and a new role is active.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_active = null;

  /**
   * Key of the business.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the role.
   *
   *
   * `null` when a default role is named by {@link Wl_Staff_Role_StaffRoleElementModel.id_privilege_role}, or a POST request creates
   * a custom role.
   *
   * @get get
   * @post get
   * @type {?string}
   */
  this.k_business_role = null;

  /**
   * Key of the saved role: the key of the new role when a POST request creates a role or makes the copy of a
   * default role.
   *
   * @post result
   * @type {string}
   */
  this.k_business_role_save = undefined;

  /**
   * Key of the role to move the staff members of the role to, when the role is turned off.
   *
   *
   * An active role of the business, not the role itself. `null` if it is not sent.
   *
   * @post post
   * @type {?string}
   */
  this.k_business_role_substitute = null;

  /**
   * Description of the role.
   *
   * In a POST request: at most 4128 characters. `null` if it is not sent: the description is kept.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_description = null;

  /**
   * Title of the role.
   *
   * In a POST request: at most 255 characters, the spaces around it are removed, and an empty title is refused.
   * `null` if it is not sent: the title is kept; a new role must have a title.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Staff_Role_StaffRoleElementModel);

/**
 * @inheritDoc
 */
Wl_Staff_Role_StaffRoleElementModel.prototype.config=function()
{
  return {"a_field":{"a_privilege":{"get":{"result":true},"post":{"post":true}},"a_report":{"get":{"result":true},"post":{"post":true}},"a_staff_move":{"post":{"result":true}},"id_form_amend":{"get":{"result":true},"post":{"post":true}},"id_privilege_role":{"get":{"get":true},"post":{"get":true}},"id_privilege_role_substitute":{"post":{"post":true}},"id_service_apply":{"get":{"result":true},"post":{"post":true}},"is_active":{"get":{"result":true},"post":{"post":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"k_business_role":{"get":{"get":true},"post":{"get":true}},"k_business_role_save":{"post":{"result":true}},"k_business_role_substitute":{"post":{"post":true}},"text_description":{"get":{"result":true},"post":{"post":true}},"text_title":{"get":{"result":true},"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Staff_Role_StaffRoleElementModel.instanceGet
 * @param {string} k_business Key of the business.
 * @param {?string} k_business_role Key of the role. `null` when a default role is named by {@link Wl_Staff_Role_StaffRoleElementModel.id_privilege_role}, or a POST request creates a custom role.
 * @param {?number} id_privilege_role ID of a default role that the business never changed. When the business has a copy of this default role, the copy is the role. When it has none, a POST request makes the copy. Ignored when {@link Wl_Staff_Role_StaffRoleElementModel.k_business_role} is sent. `null` when a role is named by its key, or a POST request creates a custom role.
 * @returns {Wl_Staff_Role_StaffRoleElementModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns a staff role of a business.
 *
 * Returns the title, the description, whether the role is active, every permission with its value, the choices of
 * Services and schedules and of Amending forms, and the reports of every report category that the role may open.
 * A default role that the business never changed is returned with its default values. The role is named by its key
 * or, for a default role, by its ID.
 *
 * @function
 * @name Wl_Staff_Role_StaffRoleElementModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Creates or changes a staff role of a business.
 *
 * Without the key and the ID of a role, creates a custom role, which is active unless the request says otherwise
 * and must have a title. With the key, changes that role; with the ID of a default role, changes the copy of the
 * default role that the business has, or makes the copy when the business has none. Only the fields that are sent
 * are changed: a permission and a report category that are not sent keep their values. Nothing is saved if a check
 * fails. A role that staff members have is turned off only together with the role to move them to; the staff
 * members who are moved are returned. Returns the key of the saved role.
 *
 * @function
 * @name Wl_Staff_Role_StaffRoleElementModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
