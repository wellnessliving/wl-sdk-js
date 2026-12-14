/**
 * Removes an instance of an event with all its sessions.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Classes_Period_Edit_PeriodEditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Classes_Period_Edit_PeriodEditModel_a_class_period
   * @property {string} dt_time The start time of the sessions of the schedule, local, in MySQL format: `18:30:00`.
   * @property {number} i_day The day of the week of the sessions. One of {@link ADateWeekSid} constants.
   * @property {string} k_class_period Key of the schedule.
   */

  /**
   * The added schedules, one for every day of the week and every start time.
   *
   * Each schedule has the following structure:
   *
   * @post result
   * @type {Wl_Classes_Period_Edit_PeriodEditModel_a_class_period[]}
   */
  this.a_class_period = undefined;

  /**
   * Keys of the schedules of the removed instance.
   *
   * @delete result
   * @type {string[]}
   */
  this.a_class_period_remove = undefined;

  /**
   * Days of the week of the schedules. One of {@link ADateWeekSid} constants each.
   *
   * A schedule is added for every day and every start time of {@link Wl_Classes_Period_Edit_PeriodEditModel.a_start}. The days must fall
   * between {@link Wl_Classes_Period_Edit_PeriodEditModel.dl_start} and {@link Wl_Classes_Period_Edit_PeriodEditModel.dl_end}.
   *
   * @post post
   * @type {number[]}
   */
  this.a_day = undefined;

  /**
   * Keys of the assets that the sessions of the schedules take. Each asset is of the location of the schedules and of
   * a kind that the class may take.
   *
   * @post post
   * @type {string[]}
   */
  this.a_resource = undefined;

  /**
   * @typedef {{}} Wl_Classes_Period_Edit_PeriodEditModel_a_staff
   * @property {string} k_staff_pay Key of the pay rate of the staff member for the sessions. A pay rate of this staff member.
   * @property {string} uid_staff Key of the staff member. A staff member of the business who may lead the classes, or the events for an event.
   */

  /**
   * Staff members who lead the sessions. At least one.
   *
   * Each staff member has the following structure:
   *
   * @post post
   * @type {Wl_Classes_Period_Edit_PeriodEditModel_a_staff[]}
   */
  this.a_staff = undefined;

  /**
   * @typedef {{}} Wl_Classes_Period_Edit_PeriodEditModel_a_start
   * @property {string} dt_time The start time of the sessions, local, in MySQL format with zero seconds: `18:30:00`.
   * @property {number} i_duration The duration of the sessions in minutes, from 1 to `DURATION_MAX`: the form offers whole hours from 0 to 12 and minutes from 0 to 59.
   */

  /**
   * Start times of the sessions, with their durations. At least one.
   *
   * Each start time has the following structure:
   *
   * @post post
   * @type {Wl_Classes_Period_Edit_PeriodEditModel_a_start[]}
   */
  this.a_start = undefined;

  /**
   * Keys of the locations from which the clients may book the virtual sessions. Used for a virtual class with
   * {@link Wl_Classes_Period_Edit_PeriodEditModel.has_virtual_location} set. Each is a location of the business.
   *
   * @post post
   * @type {string[]}
   */
  this.a_virtual_location = undefined;

  /**
   * The last date of the schedules, local, in MySQL format: `2026-06-30`.
   *
   * `null` for a schedule of a class without an end. An event always has an end date: for a single date it is equal
   * to {@link Wl_Classes_Period_Edit_PeriodEditModel.dl_start}.
   *
   * @post post
   * @type {?string}
   */
  this.dl_end = null;

  /**
   * The first date of the schedules, local, in MySQL format: `2026-06-01`.
   *
   * @post post
   * @type {string}
   */
  this.dl_start = "";

  /**
   * The date and the time when the sessions are shown to the clients, local, in MySQL format: `2026-05-25 09:00:00`.
   *
   * `null` to show them at once.
   *
   * @post post
   * @type {?string}
   */
  this.dtl_publish = null;

  /**
   * The date and the time when the sessions are hidden from the clients, local, in MySQL format:
   * `2026-07-01 00:00:00`.
   *
   * `null` to not hide them.
   *
   * @post post
   * @type {?string}
   */
  this.dtl_unpublish = null;

  /**
   * Whether the clients of other locations, {@link Wl_Classes_Period_Edit_PeriodEditModel.a_virtual_location}, may book the virtual
   * sessions. Used for a virtual class.
   *
   * @post post
   * @type {boolean}
   */
  this.has_virtual_location = false;

  /**
   * The number of the spots of the sessions that are offered through `WellnessLiving` Promote, with
   * {@link Wl_Classes_Period_Edit_PeriodEditModel.is_prospect} set. It is not more than the capacity.
   *
   * @post post
   * @type {number}
   */
  this.i_available = 0;

  /**
   * The capacity of the sessions.
   *
   * `null` to take the capacity of the class, or the capacity of the event that new sessions get.
   *
   * @post post
   * @type {?number}
   */
  this.i_capacity = null;

  /**
   * How many periods of {@link Wl_Classes_Period_Edit_PeriodEditModel.id_repeat} the sessions repeat after: `2` with a week for every other
   * week. A schedule of one date always takes the default.
   *
   * @post post
   * @type {number}
   */
  this.i_repeat = 1;

  /**
   * The period that the sessions repeat by. One of {@link ADurationSid} constants.
   *
   * @post post
   * @see ADurationSid
   * @type {number}
   */
  this.id_repeat = 0;

  /**
   * Whether a new instance of the event {@link Wl_Classes_Period_Edit_PeriodEditModel.k_class} is added, a copy of it, and the schedules
   * are added to the new instance. Used for an event only.
   *
   * @post post
   * @type {boolean}
   */
  this.is_block_new = false;

  /**
   * Whether the sessions may be booked through `ClassPass`.
   *
   * @post post
   * @type {boolean}
   */
  this.is_class_pass = false;

  /**
   * Whether a schedule of one date on a closed day of the location is confirmed.
   *
   * Without it such a schedule is refused with the error `holiday`, and its message asks whether to schedule.
   *
   * @post post
   * @type {boolean}
   */
  this.is_confirm = false;

  /**
   * Whether the sessions may be booked through `GymPass`.
   *
   * @post post
   * @type {boolean}
   */
  this.is_gym_pass = false;

  /**
   * Whether the new sessions are not promoted to the clients by the automations of the business.
   *
   * @post post
   * @type {boolean}
   */
  this.is_notify_skip = false;

  /**
   * Whether the clients enrolled in the whole event are booked into the new sessions later, by a background task,
   * because there are too many of them.
   *
   * @post result
   * @type {boolean}
   */
  this.is_postpone = undefined;

  /**
   * Whether a part of the spots of the sessions is offered through `WellnessLiving` Promote, see
   * {@link Wl_Classes_Period_Edit_PeriodEditModel.i_available}.
   *
   * @post post
   * @type {boolean}
   */
  this.is_prospect = false;

  /**
   * Whether the new instance of the event is added, but it could not be linked to the tuition plan
   * {@link Wl_Classes_Period_Edit_PeriodEditModel.text_tuition_id}.
   *
   * @post result
   * @type {boolean}
   */
  this.is_tuition_fail = undefined;

  /**
   * Key of the business.
   *
   * @delete get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of a class or of an event instance of the business.
   *
   * On POST the schedules are added to it, or, with {@link Wl_Classes_Period_Edit_PeriodEditModel.is_block_new}, it is the instance that
   * the new instance copies. On DELETE it is the instance to remove: an instance of an event whose block has another
   * active instance.
   *
   * @delete get
   * @post get
   * @type {string}
   */
  this.k_class = "";

  /**
   * Key of the new instance of the event, with {@link Wl_Classes_Period_Edit_PeriodEditModel.is_block_new}.
   *
   *
   * `null` when no instance is added.
   *
   * @post result
   * @type {?string}
   */
  this.k_class_new = null;

  /**
   * Key of the instance of the event that took over the requirements of the visits of the removed instance.
   *
   * @delete result
   * @type {?string}
   */
  this.k_class_take = null;

  /**
   * Key of the location of the schedules. A location of the business.
   *
   * @post post
   * @type {string}
   */
  this.k_location = "";

  /**
   * The price of a session for a drop-in.
   *
   * `null` to take the price of the class. The price of a block event is always the price of the event.
   * The column of the price is `decimal(30,2)`, so a longer amount is refused.
   *
   * @post post
   * @type {?string}
   */
  this.m_price = null;

  /**
   * The amount that the business gets for a visit booked through `ClassPass`.
   *
   * @post post
   * @type {string}
   */
  this.m_revenue_class_pass = "";

  /**
   * The amount that the business gets for a visit booked through `GymPass`.
   *
   * @post post
   * @type {string}
   */
  this.m_revenue_gym_pass = "";

  /**
   * The room of the sessions. 1024 characters at most.
   *
   * @post post
   * @type {string}
   */
  this.s_room = "";

  /**
   * Special instructions for the clients of the sessions. 16384 characters at most.
   *
   * @post post
   * @type {string}
   */
  this.s_special = "";

  /**
   * Key of the tuition plan that the new instance of the event is linked to, with
   * {@link Wl_Classes_Period_Edit_PeriodEditModel.is_block_new}. An active plan of the business.
   *
   * An empty string to not link the instance.
   *
   * @post post
   * @type {string}
   */
  this.text_tuition_id = "";

  /**
   * The link to join the sessions of a virtual class of a service that is not integrated. 1024 characters at most.
   * Another class refuses a link.
   *
   * @post post
   * @type {string}
   */
  this.url_join = "";

  /**
   * The staff note of the schedules, which the staff sees on the attendance list. 600 visible characters at most.
   * An event has no staff note, and this field is ignored for it.
   *
   * It is the XML of the visual editor; the server cleans it before it is saved. A longer XML is refused before the
   * sanitizer reads it, because the limit of the visible text is checked only after the cleaning. 16383 characters
   * of 4 bytes of UTF-8 each fill the `blob` column of the note.
   *
   * @post post
   * @type {string}
   */
  this.xml_staff_note = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Classes_Period_Edit_PeriodEditModel);

/**
 * @inheritDoc
 */
Wl_Classes_Period_Edit_PeriodEditModel.prototype.config=function()
{
  return {"a_field":{"a_class_period":{"post":{"result":true}},"a_class_period_remove":{"delete":{"result":true}},"a_day":{"post":{"post":true}},"a_resource":{"post":{"post":true}},"a_staff":{"post":{"post":true}},"a_start":{"post":{"post":true}},"a_virtual_location":{"post":{"post":true}},"dl_end":{"post":{"post":true}},"dl_start":{"post":{"post":true}},"dtl_publish":{"post":{"post":true}},"dtl_unpublish":{"post":{"post":true}},"has_virtual_location":{"post":{"post":true}},"i_available":{"post":{"post":true}},"i_capacity":{"post":{"post":true}},"i_repeat":{"post":{"post":true}},"id_repeat":{"post":{"post":true}},"is_block_new":{"post":{"post":true}},"is_class_pass":{"post":{"post":true}},"is_confirm":{"post":{"post":true}},"is_gym_pass":{"post":{"post":true}},"is_notify_skip":{"post":{"post":true}},"is_postpone":{"post":{"result":true}},"is_prospect":{"post":{"post":true}},"is_tuition_fail":{"post":{"result":true}},"k_business":{"delete":{"get":true},"post":{"get":true}},"k_class":{"delete":{"get":true},"post":{"get":true}},"k_class_new":{"post":{"result":true}},"k_class_take":{"delete":{"result":true}},"k_location":{"post":{"post":true}},"m_price":{"post":{"post":true}},"m_revenue_class_pass":{"post":{"post":true}},"m_revenue_gym_pass":{"post":{"post":true}},"s_room":{"post":{"post":true}},"s_special":{"post":{"post":true}},"text_tuition_id":{"post":{"post":true}},"url_join":{"post":{"post":true}},"xml_staff_note":{"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Classes_Period_Edit_PeriodEditModel.instanceGet
 * @param {string} k_business Key of the business.
 * @returns {Wl_Classes_Period_Edit_PeriodEditModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Removes an instance of an event with all its sessions.
 *
 * Removes an instance of an event whose enrollment block has another active instance, as the Remove button of the
 * list of the schedules of an event does. The requirements of the visits of the instance pass to another active
 * instance, which is returned. An instance with a visit that is not cancelled is refused with the error `visit-x`,
 * and a class that is not an event and the last active instance of an event with the error `instance-last`.
 * Requires the access to the backend of the business and the right to edit the class or the event.
 *
 * @function
 * @name Wl_Classes_Period_Edit_PeriodEditModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Adds schedules of a class or of an event, with their sessions.
 *
 * Adds a schedule for every day of the week and every start time, as the form that adds a schedule in the back
 * office does, with the same checks and the same effects: the clients enrolled in the whole event are booked into
 * the new sessions of a block event, and the new sessions are promoted by the automations of the business, unless
 * `is_notify_skip` is set. With `is_block_new` a new instance of the event is added, and the schedules are added
 * to it. A schedule of one date on a closed day of the location needs the confirmation `is_confirm`: without it
 * the request is refused with the error `holiday`. Requires the access to the backend of the business and the
 * right to schedule the class; during an import of the schedules the business is refused with the error `import`.
 * Returns the added schedules.
 *
 * @function
 * @name Wl_Classes_Period_Edit_PeriodEditModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
