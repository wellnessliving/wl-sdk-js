/**
 * Base class for the logs that a microservice writes to Edit Log.
 *
 * The monolith keeps only a subclass of this class with its CID: one subclass is one option of the Activity filter.
 * The fields of the log are not in the code. A microservice sends them with the entry, and they are stored once for
 * the subclass: {@link Wl_Log_Service_LogServiceAbstract} reads them by the CID of the subclass. 
 *
 * The old and the new values of the fields stand in one strict comparison group `==a_change`: only a value that is
 * missing counts as no value, so `0` and an empty text are shown. The English title of an entry
 * and of a field is required, and the translations are optional: the reader sees the translation of their language,
 * or English where there is none.
 */
function Wl_Log_Service_LogServiceAbstract()
{
  // Empty constructor.
}

/**
 * Log of the skins of the React widgets (Schedule, Appointments, Store, Lead Capture, Events, Assets, Forms).
 *
 * The skins of the React widgets are kept by the widget service, outside the monolith, and the widget service writes
 * the entries of this log itself through {@link Wl_Log_Service_LogServiceElementModel}: the monolith keeps only the
 * CID. The entries are searched by the checkbox of {@link \Wl\Skin\Widget\Log\SkinWidgetLog} in the Activity filter of Edit Log, so that
 * the changes of the legacy and of the React widget skins are one option there.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceAbstract.SkinWidgetServiceLog = 2582;

/**
 * Log of the changes of the tuition plans, which the Tuitions microservice writes to Edit Log.
 *
 * The class holds nothing but its CID: the title, the fields and the values of an entry come from the microservice
 * ({@link Wl_Log_Service_LogServiceElementModel}). The CID makes one option of the Activity filter, `Tuition Plans`,
 * whose title is the translation of the name of this class in the context `wl.report.filter.log.class`.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceAbstract.TuitionPlanLog = 2568;
