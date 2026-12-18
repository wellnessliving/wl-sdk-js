/**
 * List of actions that can be done when promotion expires.
 *
 * Last used ID: 5
 */
function Wl_Promotion_AfterExpireSid()
{
  // Empty constructor.
}

/**
 * After expiration promotion will be converted.
 *
 * @type {number}
 */
Wl_Promotion_AfterExpireSid.CONVERT = 3;

/**
 * After expiration does nothing.
 *
 * @type {number}
 */
Wl_Promotion_AfterExpireSid.NONE = 1;

/**
 * After expiration package will be auto-renewed.
 *
 * @type {number}
 */
Wl_Promotion_AfterExpireSid.PACKAGE_RENEW = 4;

/**
 * After expiration package will be auto-renewed and current contents will be cancelled.
 *
 * @type {number}
 */
Wl_Promotion_AfterExpireSid.PACKAGE_RENEW_CANCEL = 5;

/**
 * After expiration promotion will be auto-renewed.
 *
 * @type {number}
 */
Wl_Promotion_AfterExpireSid.RENEW = 2;
