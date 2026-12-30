/**
 * Manages mails groups.
 *
 * Last used ID: 50.
 */
function RsMailGroupSid()
{
  // Empty constructor.
}

/**
 * Abandoned checkout automation mails.
 *
 * @type {number}
 */
RsMailGroupSid.ABANDONED_CHECKOUT = 45;

/**
 * Notification mails for administrator.
 *
 * @type {number}
 */
RsMailGroupSid.ADMIN = 1;

/**
 * AI Agent–triggered notifications.
 *
 * @type {number}
 */
RsMailGroupSid.AI_AGENT = 41;

/**
 * Appointment notification mails for client.
 *
 * @type {number}
 */
RsMailGroupSid.APPOINTMENT_CLIENT = 2;

/**
 * Appointment notification mails for staff.
 *
 * @type {number}
 */
RsMailGroupSid.APPOINTMENT_STAFF = 3;

/**
 * Attendance list notification mail.
 *
 * @type {number}
 */
RsMailGroupSid.ATTENDANCE = 4;

/**
 * Automation mails.
 *
 * @type {number}
 */
RsMailGroupSid.AUTOMATION = 5;

/**
 * Belt notification mails for staff.
 *
 * The title says "Belts", never "Levels": the custom terms turn it into the word of the business, "Levels" by
 * default.
 *
 * @type {number}
 */
RsMailGroupSid.BELT_STAFF = 50;

/**
 * Billing mails fo client.
 *
 * @type {number}
 */
RsMailGroupSid.BILLING_CLIENT = 7;

/**
 * Billing memberships mails for staff.
 *
 * @type {number}
 */
RsMailGroupSid.BILLING_MEMBERSHIP = 40;

/**
 * Billing mails for staff.
 *
 * @type {number}
 */
RsMailGroupSid.BILLING_STAFF = 8;

/**
 * Notification mails for business.
 *
 * @type {number}
 */
RsMailGroupSid.BUSINESS = 6;

/**
 * Business message chat notifications.
 *
 * @type {number}
 */
RsMailGroupSid.BUSINESS_SMS_CHAT = 30;

/**
 * Class notification mails for client.
 *
 * @type {number}
 */
RsMailGroupSid.CLASS_CLIENT = 9;

/**
 * Group of emails with a type {@link RsMailSid.CLASSES_PROMOTE}.
 *
 * @type {number}
 */
RsMailGroupSid.CLASS_PROMOTE = 25;

/**
 * Class notification mails for staff.
 *
 * @type {number}
 */
RsMailGroupSid.CLASS_STAFF = 10;

/**
 * Client Birthday automation mails.
 *
 * @type {number}
 */
RsMailGroupSid.CLIENT_BIRTHDAY = 46;

/**
 * Custom templates.
 *
 * @type {number}
 */
RsMailGroupSid.CUSTOM = 21;

/**
 * Review notification for client.
 *
 * @type {number}
 */
RsMailGroupSid.CUSTOMER_REVIEW_CLIENT = 11;

/**
 * Review notification for staff.
 *
 * @type {number}
 */
RsMailGroupSid.CUSTOMER_REVIEW_STAFF = 12;

/**
 * Deprecated emails.
 *
 * @type {number}
 */
RsMailGroupSid.DEPRECATED = 37;

/**
 * Enrollment notification mails for client.
 *
 * @type {number}
 */
RsMailGroupSid.ENROLLMENT_CLIENT = 13;

/**
 * Enrollment notification mails for staff.
 *
 * @type {number}
 */
RsMailGroupSid.ENROLLMENT_STAFF = 14;

/**
 * Group of emails with a type {@link RsMailSid.EVENT_PROMOTE}.
 *
 * @type {number}
 */
RsMailGroupSid.EVENT_PROMOTE = 31;

/**
 * Fitbuilder.
 *
 * @type {number}
 */
RsMailGroupSid.FITBUILDER = 38;

/**
 * Forms group for clients.
 *
 * @type {number}
 */
RsMailGroupSid.FORM_CLIENT = 34;

/**
 * Forms group for staff.
 *
 * @type {number}
 */
RsMailGroupSid.FORM_STAFF = 33;

/**
 * The mails of the automations started by the trigger "Form submitted"
 * ({@link Wl_Marketing_Automation_TriggerSid.FORM_SUBMITTED}).
 *
 * A group of its own on the page of the automated marketing: the mails of {@link RsMailGroupSid.FORM_CLIENT} are
 * client notifications and stay on the page of the client notifications.
 *
 * @type {number}
 */
RsMailGroupSid.FORM_SUBMITTED = 48;

/**
 * Guest Pass notifications group for clients.
 *
 * @type {number}
 */
RsMailGroupSid.GUEST_PASS_NOTIFICATIONS = 44;

/**
 * Isaac AI Assistant.
 *
 * @type {number}
 */
RsMailGroupSid.ISAAC = 39;

/**
 * Lead capture group.
 *
 * @type {number}
 */
RsMailGroupSid.LEAD_CAPTURE = 20;

/**
 * Lead capture group staff.
 *
 * @type {number}
 */
RsMailGroupSid.LEAD_CAPTURE_STAFF = 32;

/**
 * Members groups for clients.
 *
 * @type {number}
 */
RsMailGroupSid.MEMBER_GROUP_CLIENT = 42;

/**
 * Notify staff automation action group.
 *
 * @type {number}
 */
RsMailGroupSid.NOTIFY_STAFF = 47;

/**
 * Online Store Group.
 *
 * @type {number}
 */
RsMailGroupSid.ONLINE_STORE = 23;

/**
 * Other notifications for client
 *
 * @type {number}
 */
RsMailGroupSid.PROFILE_NOTIFICATION = 15;

/**
 * Purchases for staff.
 *
 * @type {number}
 */
RsMailGroupSid.PURCHASES_STAFF = 29;

/**
 * Purchase campaign group.
 *
 * @type {number}
 */
RsMailGroupSid.PURCHASE_CAMPAIGN = 19;

/**
 * The mails of the automations started by the triggers "Client was referred" and "Client made a referral"
 * ({@link Wl_Marketing_Automation_TriggerSid.CLIENT_REFERRED}, {@link Wl_Marketing_Automation_TriggerSid.CLIENT_MADE_REFERRAL}).
 *
 * @type {number}
 */
RsMailGroupSid.REFERRAL = 49;

/**
 * Group of mails that been used in registration
 *
 * @type {number}
 */
RsMailGroupSid.REGISTRATION = 16;

/**
 * Retention mails.
 *
 * @type {number}
 */
RsMailGroupSid.RETENTION = 17;

/**
 * Client review group.
 *
 * @type {number}
 */
RsMailGroupSid.REVIEW_CLIENT = 43;

/**
 * Client reward points group.
 *
 * @type {number}
 */
RsMailGroupSid.REWARD_POINTS_CLIENT = 27;

/**
 * Staff reward points group.
 *
 * @type {number}
 */
RsMailGroupSid.REWARD_POINTS_STAFF = 28;

/**
 * Staff tasks.
 *
 * @type {number}
 */
RsMailGroupSid.STAFF_TASK = 24;

/**
 * For emails from Wellnessliving to businesses on the issues of conducting their business with the help of our software.
 *
 * @type {number}
 */
RsMailGroupSid.SUPPORT = 36;

/**
 * System emails about businesses and subscriptions.
 *
 * @type {number}
 */
RsMailGroupSid.SYSTEM_NOTIFICATION = 35;

/**
 * Group for {@link RsMailSid.USER_CAMPAIGN} emails.
 *
 * @type {number}
 */
RsMailGroupSid.USER_CAMPAIGN = 26;

/**
 * Visit campaign group.
 *
 * @type {number}
 */
RsMailGroupSid.VISIT_CAMPAIGN = 22;

/**
 * Win bach group of mails.
 *
 * @type {number}
 */
RsMailGroupSid.WIN_BACK = 18;
