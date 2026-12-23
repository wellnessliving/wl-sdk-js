/**
 * The types of Purchase Options that the dialog "Create a Purchase Option" of the list offers (WL-97153).
 *
 * The type is what staff choose in the first step of the dialog. It is not a program: the program of a new Purchase Option
 * is decided by the type and the service category together ({@link Wl_Promotion_Editor_List_ListModel.a_create}).
 *
 * Last used ID: 4.
 */
function Wl_Promotion_Editor_List_ListCreateTypeEnum()
{
  // Empty constructor.
}

/**
 * A guest pass: a pass that lets a client bring a guest.
 *
 * @type {number}
 */
Wl_Promotion_Editor_List_ListCreateTypeEnum.GUEST_PASS = 4;

/**
 * A membership: recurring access, billed on a set schedule, such as monthly.
 *
 * @type {number}
 */
Wl_Promotion_Editor_List_ListCreateTypeEnum.MEMBERSHIP = 1;

/**
 * A package: Purchase Options and products sold together. It has no service category.
 *
 * @type {number}
 */
Wl_Promotion_Editor_List_ListCreateTypeEnum.PACKAGE = 2;

/**
 * A session pass: a set number of visits.
 *
 * @type {number}
 */
Wl_Promotion_Editor_List_ListCreateTypeEnum.SESSION_PASS = 3;
