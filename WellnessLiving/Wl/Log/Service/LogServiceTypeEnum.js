/**
 * Types of the values that a microservice writes to Edit Log.
 *
 * A type decides how the value of a field of {@link Wl_Log_Service_LogServiceAbstract} is checked and which class shows it. A
 * microservice that needs anything else sends it as {@link Wl_Log_Service_LogServiceTypeEnum}.
 *
 * Last used ID: 11.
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
 * A value that only says that it changed, for example a hash of an image or of a style sheet. The value is any text:
 * the page of Edit Log shows the word "Changed" instead of it, and the text export shows the value as it is, so a
 * hash is sent, never the content itself.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceTypeEnum.CHANGED = 9;

/**
 * A colour. The value is six hexadecimal digits with or without `#` before them, for example `#ff0000`, or
 * `transparent`; the log shows a swatch of the colour.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceTypeEnum.COLOR = 8;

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
 * One of the options of a choice. The value is the identifier of the option, lowercase Latin letters, digits and
 * underscores that begin with a letter, for example `all_day`; the log shows the word of the identifier from
 * `a_label` of the field.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceTypeEnum.OPTION = 11;

/**
 * A percent from 0 to 100. The value is a numeric string, for example `55.5`, and the log shows it with `%`.
 *
 * @type {number}
 */
Wl_Log_Service_LogServiceTypeEnum.PERCENT = 10;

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
