/**
 * The unit that an attendance limit of a Purchase Option counts in (WL-97026).
 *
 * The unit is the key `id_limit_unit` of a row of the packed visit limits of a Purchase Option (`z_visit_limit`, see
 * {@link Wl_Promotion_Restriction_LimitUnitEnum}). A row without the key counts visits. A row that counts time keeps `i_limit` and
 * `i_roll_over_cap` in minutes, whatever the unit that staff see on the page.
 *
 * Last used ID: 3.
 */
function Wl_Promotion_Restriction_LimitUnitEnum()
{
  // Empty constructor.
}

/**
 * The limit counts hours. The row keeps minutes, the page shows hours.
 *
 * @type {number}
 */
Wl_Promotion_Restriction_LimitUnitEnum.HOUR = 3;

/**
 * The limit counts minutes.
 *
 * @type {number}
 */
Wl_Promotion_Restriction_LimitUnitEnum.MINUTE = 2;

/**
 * The limit counts visits. The unit of a row that has no unit.
 *
 * @type {number}
 */
Wl_Promotion_Restriction_LimitUnitEnum.VISIT = 1;
