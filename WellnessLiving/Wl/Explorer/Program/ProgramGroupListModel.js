/**
 * Gets the settings and the sets of schedules of the programs of the locations.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Explorer_Program_ProgramGroupListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "id_promote";

  /**
   * Keys of the locations to get the settings for.
   *
   * @get get
   * @type {string[]}
   */
  this.a_location = undefined;

  /**
   * The settings and the sets of schedules of the programs, for each requested location.
   *
   * Keys are location keys, as it was requested:  Every requested
   * location has an entry.
   *
   * @get result
   * @type {{}}
   */
  this.a_program = undefined;

  /**
   * Program to get the settings of. One of {@link Wl_Business_Promote_PromoteEnum} and {@link Wl_Business_Promote_PromoteEnum}, as a
   * value of the case. `0` to get both programs.
   *
   * @get get
   * @see Wl_Business_Promote_PromoteEnum
   * @type {number}
   */
  this.id_promote = 0;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Explorer_Program_ProgramGroupListModel);

/**
 * @inheritDoc
 */
Wl_Explorer_Program_ProgramGroupListModel.prototype.config=function()
{
  return {"a_field":{"a_location":{"get":{"get":true}},"a_program":{"get":{"result":true}},"id_promote":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Explorer_Program_ProgramGroupListModel.instanceGet
 * @param {number} id_promote Program to get the settings of. One of {@link Wl_Business_Promote_PromoteEnum} and {@link Wl_Business_Promote_PromoteEnum}, as a value of the case. `0` to get both programs.
 * @returns {Wl_Explorer_Program_ProgramGroupListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Gets the settings and the sets of schedules of the programs of the locations.
 *
 * Accepts a list of location keys and, optionally, a program, and gives for each location and program the settings
 * that the business made and, as classes, days of the week and start times, the sets of schedules that it chose. A
 * schedule of the location, of a chosen class, on a chosen day, at a chosen time is open to the program. The sets of
 * the classes that are events are not given: a program offers classes only. Without a program both are given. The saved settings are given only for the locations whose Explorer Listing is on; any other
 * location gets the defaults of a program.
 *
 * @function
 * @name Wl_Explorer_Program_ProgramGroupListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
