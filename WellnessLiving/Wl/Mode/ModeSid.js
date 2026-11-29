/**
 * The source of a visit.
 *
 * Last used ID: 36.
 */
function Wl_Mode_ModeSid()
{
  // Empty constructor.
}

/**
 * Action made via Api Endpoint. Default for leads created via API, unless overridden.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.API = 28;

/**
 * Registered through `Azure`.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.AZURE = 21;

/**
 * Visit has been checked-in by Brivo Door Access.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.BRIVO_DOOR_ACCESS = 31;

/**
 * Purchase created by a bulk billing batch charge.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.BULK_BILLING = 33;

/**
 * Visit has been created by `CENTRED`.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.CENTRED = 23;

/**
 * Visit has been created by `ClassPass`.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.CLASSPASS_BOOKING = 8;

/**
 * Debt paid via collections.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.COLLECTIONS = 22;

/**
 * Debt paid via collections.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.COLLECTIONS_FUTURE = 26;

/**
 * Action from Concerto.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.CONCERTO = 27;

/**
 * Action made via email.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.EMAIL = 18;

/**
 * The booking is made by the application of Explorer.
 *
 * The mode is not sent by the application: it is told by the application itself, see
 * {@link Wl_Mode_ModeSid.getIdByApplication()}: the application of Explorer is in {@link Wl_Mode_ModeSid.APPLICATION_LIST} with this mode.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.EXPLORER = 36;

/**
 * Indicating that the source is Facebook.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.FACEBOOK = 20;

/**
 * Indicating that the source is Google.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.GOOGLE = 19;

/**
 * Visit has been created by Google Booking Service.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.GOOGLE_BOOKING = 7;

/**
 * Action from Go High Level.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.GO_HIGH_LEVEL = 30;

/**
 * Visit has been created by `GymPass`.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.GYMPASS_BOOKING = 14;

/**
 * Visit was created during import.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.IMPORT = 5;

/**
 * Action made via microsite.
 *
 * It is also names as directory listing.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.MICROSITE = 12;

/**
 * Indicating that the source is Microsoft.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.MICROSOFT = 24;

/**
 * Client booked session on My Presence Site.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.MY_PRESENCE_SITE = 13;

/**
 * Visit has been created by `Passport Door Access`.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.PASSPORT_DOOR_ACCESS = 32;

/**
 * Action made via SMS.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.SMS = 17;

/**
 * Staff booked session from spa backend.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.SPA_BACKEND = 4;

/**
 * Client booked session from spa frontend.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.SPA_FRONTEND = 3;

/**
 * Staff member checked the client in at the staff check-in kiosk.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.STAFF_KIOSK = 35;

/**
 * Created by system.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.SYSTEM = 10;

/**
 * Means that we did not define mode.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.UNDEFINED = 6;

/**
 * Sale made automatically on wait list promotion.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.WAIT_LIST_PROMOTION = 34;

/**
 * Client booked session from Attendance Web App.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.WEB_APP_ATTENDANCE = 16;

/**
 * Client checked-in for the session through Check-In Web App.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.WEB_APP_CHECK_IN = 15;

/**
 * Staff booked session for client from website backend.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.WEB_BACKEND = 2;

/**
 * Client booked session from website frontend.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.WEB_FRONTEND = 1;

/**
 * Action made via widget (purchase, book etc).
 *
 * @type {number}
 */
Wl_Mode_ModeSid.WIDGET = 11;

/**
 * Action from Zapier.
 *
 * @type {number}
 */
Wl_Mode_ModeSid.ZAPIER = 25;
