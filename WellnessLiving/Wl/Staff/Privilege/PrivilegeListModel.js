/**
 * Returns the list of privileges and the staff role of the user in the given business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Staff_Privilege_PrivilegeListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,uid";

  /**
   * List of privileges, if user is administrator.
   *
   * There is no certain list of admin privileges, as they are name-based.
   * If you need to check access to certain place contact WellnessLiving integration team.
   *
   * @get result
   * @type {{}}
   */
  this.a_privilege_passport = undefined;

  /**
   * List of privileges, if the given user is a staff member in the give business.
   *
   * @get result
   * @type {number[]}
   */
  this.a_privilege_staff = undefined;

  /**
   * ID of the default staff role of the user in the business.
   *
   *
   *
   * `null` if the user has no staff role in the business, or no default role is set for it.
   *
   * @get result
   * @see RsPrivilegeRoleSid
   * @type {?number}
   */
  this.id_privilege_role = null;

  /**
   * Whether this user is a super-administrator because he is a studio staff member.
   *
   * `true`, if this user is a super administrator because he is a studio staff member.
   * Super administrators have all privileges.
   *
   * `false` if this is an ordinary user.
   *
   * @get result
   * @type {boolean}
   */
  this.is_admin = undefined;

  /**
   * Key of business to get privileges for.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the staff role that the business set for the user.
   *
   *
   *
   * `null` if the user has no staff role in the business, or has a default role that the business has not changed.
   *
   * @get result
   * @type {?string}
   */
  this.k_business_role = null;

  /**
   * Title of the staff role of the user in the business.
   *
   * The title that the business set for the role, or the title of the default role if the business set none.
   *
   * `null` if the user has no staff role in the business, or the role has no title.
   *
   * @get result
   * @type {?string}
   */
  this.text_business_role = null;

  /**
   * User key to get privileges for.
   *
   * @get get
   * @type {string}
   */
  this.uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Staff_Privilege_PrivilegeListModel);

/**
 * @inheritDoc
 */
Wl_Staff_Privilege_PrivilegeListModel.prototype.config=function()
{
  return {"a_field":{"a_privilege_passport":{"get":{"result":true}},"a_privilege_staff":{"get":{"result":true}},"id_privilege_role":{"get":{"result":true}},"is_admin":{"get":{"result":true}},"k_business":{"get":{"get":true}},"k_business_role":{"get":{"result":true}},"text_business_role":{"get":{"result":true}},"uid":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Staff_Privilege_PrivilegeListModel.instanceGet
 * @param {string} k_business Key of business to get privileges for.
 * @param {string} uid User key to get privileges for.
 * @returns {Wl_Staff_Privilege_PrivilegeListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the list of privileges and the staff role of the user in the given business.
 *
 * Returns the access profile of the user for the given business: staff privileges by ID, named admin
 * privileges, a flag indicating super-admin status, and the staff role of the user in the business.
 *
 * The API can be called:
 * * by the signed-in user, to check their own privileges;
 * * by a `WellnessLiving` administrator , to check
 * the privileges of any user;
 * * by a staff member with the {@link Wl_Privilege_PrivilegeSid} privilege in the business, to check the
 * privileges of another active staff member of the same business.
 *
 * The named admin privileges are returned only when the user checks their own privileges, and are empty
 * otherwise.
 *
 * @function
 * @name Wl_Staff_Privilege_PrivilegeListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
