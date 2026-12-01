/**
 * Types of the values that a microservice writes to Edit Log.
 *
 * A type decides how the value of a field of {@link Wl_Log_Service_LogServiceAbstract} is checked and which class shows it. A
 * microservice that needs anything else sends it as {@link Wl_Log_Service_LogServiceTypeEnum}.
 */
function Wl_Log_Service_LogServiceTypeEnum()
{
  // Empty constructor.
}

/**
 * An amount of money, always in the currency of the business. The value is a decimal string, for example `10.00`.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceTypeEnum.AMOUNT = 3;

/**
 * A boolean value.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceTypeEnum.BOOL = 4;

/**
 * A date without a time, always local. The value is a date in the MySQL format, for example `2026-12-01`.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceTypeEnum.DATE = 5;

/**
 * A date and a time, always in UTC. The value is a date and a time in the MySQL format, for example
 * `2026-12-01 10:00:00`.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceTypeEnum.DATETIME = 6;

/**
 * A number. The value is a numeric string, for example `5`.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceTypeEnum.NUMBER = 2;

/**
 * A text. Any other value is sent as a text.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceTypeEnum.TEXT = 1;

/**
 * A list of plain strings.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceTypeEnum.TEXT_LIST = 7;
