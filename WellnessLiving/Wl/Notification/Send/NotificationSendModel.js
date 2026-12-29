/**
 * Schedules or immediately sends a notification to clients of the specified business or location, or to its staff
 * members when the notification is meant for them and {@link Wl_Notification_Send_NotificationSendModel.s_uid} is empty.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Notification_Send_NotificationSendModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * Custom array with information which can be used to generate notification.
   *
   * Use {@link Wl_Notification_Send_NotificationInfoModel} for more information about available fields.
   *
   * The field `uid` must be empty when {@link Wl_Notification_Send_NotificationSendModel.s_uid} is empty: recipients are set by {@link Wl_Notification_Send_NotificationSendModel.s_uid}.
   *
   * @post post
   * @type {*[]}
   */
  this.a_data = undefined;

  /**
   * Date and time in UTC, when notification should be sent. Empty string means to send immediately.
   *
   * If date and time are set, it should be reasonable. If it's too far in the future, API returns an error.
   *
   * @post post
   * @type {string}
   */
  this.dtu_send = "";

  /**
   * ID of the notification. See {@link RsMailSid}.
   *
   * Contact with WellnessLiving support to get the list of available notifications.
   *
   * @post post
   * @see RsMailSid
   * @type {number}
   */
  this.id_notification = 22;

  /**
   * Key of the business where notification should be sent.
   *
   * @post post
   * @type {string}
   */
  this.k_business = "";

  /**
   * Key of the location.
   * If it's not empty, only clients from this location will get notification. A notification that is meant for staff
   * members is sent only to staff members who have access to this location.
   * `null` to not limit recipients with a certain location.
   *
   * @post post
   * @type {?string}
   */
  this.k_location = null;

  /**
   * List of UIDs joined with comma, if notification should be sent to certain recipients.
   * Empty string means to send to all clients of the business or location with proper subscription level. For a
   * notification that is meant for staff members it means to send to all active staff members of the business or
   * location.
   *
   * Every UID must be an active client of the business, otherwise API returns an error.
   * No more than 1000 UIDs are allowed (`RECIPIENT_MAX`).
   *
   * @post post
   * @type {string}
   */
  this.s_uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Notification_Send_NotificationSendModel);

/**
 * @inheritDoc
 */
Wl_Notification_Send_NotificationSendModel.prototype.config=function()
{
  return {"a_field":{"a_data":{"post":{"post":true}},"dtu_send":{"post":{"post":true}},"id_notification":{"post":{"post":true}},"k_business":{"post":{"post":true}},"k_location":{"post":{"post":true}},"s_uid":{"post":{"post":true}}}};
};

/**
 * Schedules or immediately sends a notification to clients of the specified business or location, or to its staff
 * members when the notification is meant for them and {@link Wl_Notification_Send_NotificationSendModel.s_uid} is empty.
 *
 * Validates the business, optional location, and notification ID, then either dispatches the notification
 * immediately or schedules it at the UTC date and time provided in `$dtu_send` (must be within 7 days).
 * Optionally restricts recipients to specific UIDs via `$s_uid`. Requires the `rs.profile` privilege.
 *
 * <p>Besides, API returns an error (`sid_exception`) when:</p>
 * <ul>
 * <li>`uid-conflict`: {@link Wl_Notification_Send_NotificationSendModel.s_uid} is empty, but {@link Wl_Notification_Send_NotificationSendModel.a_data} has
 * `uid`;</li>
 * <li>`notification-unavailable`: the notification cannot be sent for the business (it is disabled, the business
 * is a lost customer, or no delivery channel works);</li>
 * <li>`recipient-empty`: {@link Wl_Notification_Send_NotificationSendModel.s_uid} is empty and the business or location has no active
 * clients, or no active staff members for a notification that is meant for staff members;</li>
 * <li>`recipient-invalid`: a UID of {@link Wl_Notification_Send_NotificationSendModel.s_uid} is not an active client of the business;
 * </li>
 * <li>`recipient-syntax`: a UID of {@link Wl_Notification_Send_NotificationSendModel.s_uid} is not a key;</li>
 * <li>`recipient-many`: {@link Wl_Notification_Send_NotificationSendModel.s_uid} has more than 1000 UIDs
 * (`RECIPIENT_MAX`);</li>
 * <li>`staff-uid-syntax`, `staff-key-syntax`, `staff-uid-nx`, `staff-key-nx`, `staff-key-mismatch`: a key of the
 * staff member in {@link Wl_Notification_Send_NotificationSendModel.a_data} of a notification to a staff member is not a key, no
 * staff member has it, or `k_staff` and `uid_staff` (`k_staff_old` and `uid_staff_old`) name different staff
 * members. </li>
 * <li>`appointment-syntax`, `class-syntax`, `enrollment-syntax`, `location-syntax`, `pattern-syntax`,
 * `pattern-live-syntax`, `resource-syntax`, `service-syntax`, `task-syntax`, `visit-syntax`: a key of a record
 * in {@link Wl_Notification_Send_NotificationSendModel.a_data} of a notification to a staff member is not a key.
 * </li>
 * <li>`appointment-business`, `class-business`, `enrollment-business`, `location-business`, `pattern-business`,
 * `pattern-live-business`, `resource-business`, `service-business`, `staff-business`, `task-business`,
 * `visit-business`: the business
 * has no record of a key in {@link Wl_Notification_Send_NotificationSendModel.a_data} of a notification to a staff member.
 * </li>
 * <li>`location-syntax`, `location-business`, `pattern-syntax`, `pattern-live-syntax`, `pattern-business`,
 * `pattern-live-business`: the same for `k_location` and the keys of the pattern, `k_mail_pattern` and
 * `k_mail_pattern_live`, in {@link Wl_Notification_Send_NotificationSendModel.a_data} of every notification; a pattern of the system
 * passes. </li>
 * </ul>
 *
 * @function
 * @name Wl_Notification_Send_NotificationSendModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
