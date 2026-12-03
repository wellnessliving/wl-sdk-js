/**
 * Places a staff note shown for a class session can come from.
 *
 * Last used ID: 4.
 */
function Wl_Classes_StaffNote_StaffNoteLayerEnum()
{
  // Empty constructor.
}

/**
 * The default note of the class, shown by every session of the class that has no other note.
 *
 * @type {number}
 */
Wl_Classes_StaffNote_StaffNoteLayerEnum.CLASS_DEFAULT = 4;

/**
 * There is no note to show.
 *
 * @type {number}
 */
Wl_Classes_StaffNote_StaffNoteLayerEnum.NONE = 1;

/**
 * The note of the schedule of the session, shown by every session of the schedule that has no note of its own.
 *
 * @type {number}
 */
Wl_Classes_StaffNote_StaffNoteLayerEnum.SCHEDULE = 3;

/**
 * The note of the session itself, even an empty one.
 *
 * @type {number}
 */
Wl_Classes_StaffNote_StaffNoteLayerEnum.SESSION = 2;
