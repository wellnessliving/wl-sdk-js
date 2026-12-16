/**
 * The sorts of the list of the closed days of a business, one a column of the list.
 *
 * Last used ID: 6.
 */
function Wl_Holiday_HolidayListSortEnum()
{
  // Empty constructor.
}

/**
 * By the name of the staff member who added the closed day, then by the date when it was added.
 *
 * @type {number}
 */
Wl_Holiday_HolidayListSortEnum.CREATE = 5;

/**
 * By the name of the staff member who saved the closed day last, then by the date of that save. The closed days
 * that were never saved again go first in the ascending order.
 *
 * @type {number}
 */
Wl_Holiday_HolidayListSortEnum.EDIT = 6;

/**
 * By the last date of the closed day.
 *
 * @type {number}
 */
Wl_Holiday_HolidayListSortEnum.END = 3;

/**
 * By the locations of the closed day: the closed days of all the locations first, then by the names of the
 * locations in alphabetical order.
 *
 * @type {number}
 */
Wl_Holiday_HolidayListSortEnum.LOCATION = 4;

/**
 * By the first date of the closed day.
 *
 * @type {number}
 */
Wl_Holiday_HolidayListSortEnum.START = 2;

/**
 * By the message of the closed day, the case of the letters ignored.
 *
 * @type {number}
 */
Wl_Holiday_HolidayListSortEnum.TITLE = 1;
