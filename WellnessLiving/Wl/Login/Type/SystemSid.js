/**
 * System default client/member types.
 *
 * If user purchases any membership it becomes member.
 * If user purchases any pass it becomes client.
 *
 * Last ID: 3.
 */
function Wl_Login_Type_SystemSid()
{
  // Empty constructor.
}

/**
 * Active client or member.
 *
 * @type {number}
 */
Wl_Login_Type_SystemSid.ACTIVE = 1;

/**
 * Inactive client or member.
 *
 * @type {number}
 */
Wl_Login_Type_SystemSid.INACTIVE = 2;

/**
 * Newcomer, who has not bought anything that can make him a regular client of the business.
 *
 * @type {number}
 */
Wl_Login_Type_SystemSid.PROSPECT = 3;
