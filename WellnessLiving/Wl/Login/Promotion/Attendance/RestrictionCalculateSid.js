/**
 * Types of the attendance restrictions.
 *
 * Last used ID: 2.
 */
function Wl_Login_Promotion_Attendance_RestrictionCalculateSid()
{
  // Empty constructor.
}

/**
 * Based on calendar. Start of the period is always start of the week, month, year.
 * End of the period is end of the week, month, year.
 *
 * @type {number}
 */
Wl_Login_Promotion_Attendance_RestrictionCalculateSid.CALENDAR = 1;

/**
 * Based on membership payment periods.
 *
 * @type {number}
 */
Wl_Login_Promotion_Attendance_RestrictionCalculateSid.PAYMENT = 2;
