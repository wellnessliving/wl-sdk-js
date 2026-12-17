/**
 * The quick filters of the list of the closed days of a business.
 *
 * Last used ID: 3.
 */
function Wl_Holiday_HolidayListFilterEnum()
{
  // Empty constructor.
}

/**
 * Every closed day of the business.
 *
 * @type {number}
 */
Wl_Holiday_HolidayListFilterEnum.ALL = 1;

/**
 * The closed days that ended before today in the time zones of all their locations.
 *
 * @type {number}
 */
Wl_Holiday_HolidayListFilterEnum.PAST = 3;

/**
 * The closed days that end today or later in the time zone of at least one of their locations, those that are
 * running now included. The locations of a closed day of all the locations are the locations of the business.
 *
 * @type {number}
 */
Wl_Holiday_HolidayListFilterEnum.UPCOMING = 2;
