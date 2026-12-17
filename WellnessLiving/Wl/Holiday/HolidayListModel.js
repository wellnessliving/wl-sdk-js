/**
 * Lists the closed days of the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Holiday_HolidayListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Holiday_HolidayListModel_a_count
   * @property {number} i_all The number of every closed day that matches the search.
   * @property {number} i_past The number of the closed days that match the search and ended before today in the time zones of all their locations.
   * @property {number} i_upcoming The number of the closed days that match the search and end today or later in the time zone of at least one of their locations, those that are running now included. The locations of a closed day of all the locations are the locations of the business.
   */

  /**
   * The numbers of the closed days of each quick filter that match the search
   * {@link Wl_Holiday_HolidayListModel.text_search}, whatever filter {@link Wl_Holiday_HolidayListModel.id_filter} is chosen.
   *
   * @get result
   * @type {Wl_Holiday_HolidayListModel_a_count}
   */
  this.a_count = undefined;

  /**
   * @typedef {{}} Wl_Holiday_HolidayListModel_a_holiday_a_create
   * @property {?string} dtu_create The date and the time when the closed day was added, in UTC. `null` if it is not known, as for some   closed days of old.
   * @property {string} text_name The name of the staff member who added the closed day, the word "Admin" for an administrator of   WellnessLiving when the user is not one. An empty string if it is not known.
   */

  /**
   * @typedef {{}} Wl_Holiday_HolidayListModel_a_holiday_a_edit
   * @property {string} dtu_edit The date and the time of the last save, in UTC.
   * @property {string} text_name The name of the staff member who saved the closed day last, the word "Admin" for an administrator of   WellnessLiving when the user is not one. An empty string if it is not known.
   */

  /**
   * @typedef {{}} Wl_Holiday_HolidayListModel_a_holiday_a_location
   * @property {string} k_location The key of the location.
   * @property {string} text_title The name of the location.
   */

  /**
   * @typedef {{}} Wl_Holiday_HolidayListModel_a_holiday
   * @property {Wl_Holiday_HolidayListModel_a_holiday_a_create} a_create Who added the closed day and when.
   * @property {?Wl_Holiday_HolidayListModel_a_holiday_a_edit} a_edit Who saved the closed day last and when. `null` if the closed day was never saved again after it was added.
   * @property {Wl_Holiday_HolidayListModel_a_holiday_a_location} a_location The locations that the closed day closes, in alphabetical order. Empty for a closed day of all the locations. A location that was removed since is listed too.
   * @property {boolean} can_edit Whether the user may edit the closed day: the user has the access to every location of it, and to all the locations for a closed day of all the locations or of selected locations none of which is left.
   * @property {boolean} can_remove Whether the user may remove the closed day, by the same rule as the removal itself: the user has the access to every location of it, and for a closed day of all the locations or of selected locations none of which is left also the access to all the locations and the privilege to edit the business.
   * @property {string} dl_end The last date of the closed day, in the time zone of its locations. For example `2026-12-31`.
   * @property {string} dl_start The first date of the closed day, in the time zone of its locations. For example `2026-12-24`.
   * @property {boolean} is_location_all Whether the closed day closes all the locations of the business, the ones added later included.
   * @property {string} k_holiday The key of the closed day.
   * @property {string} text_title The message of the closed day that the clients see on the schedule.
   */

  /**
   * The closed days of the requested page, in the requested order.
   *
   * @get result
   * @type {Wl_Holiday_HolidayListModel_a_holiday[]}
   */
  this.a_holiday = undefined;

  /**
   * The number of the page to read, the first page is 1. A page after the last one is empty.
   *
   * @get get
   * @type {number}
   */
  this.i_page = 1;

  /**
   * The number of the closed days on a page.
   *
   * @get get
   * @type {number}
   */
  this.i_page_size = 25;

  /**
   * The number of the closed days of the chosen filter that match the search, on all the pages.
   *
   * @get result
   * @type {number}
   */
  this.i_total = undefined;

  /**
   * The quick filter of the list. One of the {@link Wl_Holiday_HolidayListFilterEnum} cases.
   *
   * @get get
   * @see Wl_Holiday_HolidayListFilterEnum
   * @type {number}
   */
  this.id_filter = 1;

  /**
   * The sort of the list. One of the {@link Wl_Holiday_HolidayListSortEnum} cases.
   *
   * `null` sorts by the first date: the nearest first for the upcoming closed days, the newest first for the past
   * ones and for all of them. {@link Wl_Holiday_HolidayListModel.is_sort_desc} is not taken into account then. The closed days
   * of equal values go in the order of their keys.
   *
   * @get get
   * @see Wl_Holiday_HolidayListSortEnum
   * @type {?number}
   */
  this.id_sort = null;

  /**
   * Whether the list is sorted from the last to the first. Taken into account only when
   * {@link Wl_Holiday_HolidayListModel.id_sort} is sent.
   *
   * @get get
   * @type {boolean}
   */
  this.is_sort_desc = false;

  /**
   * The key of the business whose closed days are listed.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The text to search in the messages of the closed days and in the names of their locations, the case of the
   * letters ignored. A closed day of all the locations matches the name of any location of the business. `null` or
   * an empty string to list every closed day.
   *
   * @get get
   * @type {?string}
   */
  this.text_search = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Holiday_HolidayListModel);

/**
 * @inheritDoc
 */
Wl_Holiday_HolidayListModel.prototype.config=function()
{
  return {"a_field":{"a_count":{"get":{"result":true}},"a_holiday":{"get":{"result":true}},"i_page":{"get":{"get":true}},"i_page_size":{"get":{"get":true}},"i_total":{"get":{"result":true}},"id_filter":{"get":{"get":true}},"id_sort":{"get":{"get":true}},"is_sort_desc":{"get":{"get":true}},"k_business":{"get":{"get":true}},"text_search":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Holiday_HolidayListModel.instanceGet
 * @param {string} k_business The key of the business whose closed days are listed.
 * @returns {Wl_Holiday_HolidayListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Lists the closed days of the business.
 *
 * Returns a page of the closed days of the business that were not removed: those of the chosen quick filter that
 * match the search, in the chosen order. Also returns the numbers of the closed days of each quick filter that
 * match the search, for the counters of the filters. A closed day is listed whatever the access of the user to
 * its locations, and its fields `can_edit` and `can_remove` tell whether the user may edit and remove it.
 *
 * @function
 * @name Wl_Holiday_HolidayListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
