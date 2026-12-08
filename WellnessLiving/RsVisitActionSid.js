/**
 * Manages types of users action.
 */
function RsVisitActionSid()
{
  // Empty constructor.
}

/**
 * User action undefined and must be set manually.
 *
 * @type {number}
 */
RsVisitActionSid.PENDING = 3;

/**
 * User no show on visit.
 *
 * @type {number}
 */
RsVisitActionSid.TRUANCY = 2;

/**
 * User made visit.
 *
 * @type {number}
 */
RsVisitActionSid.VISIT = 1;
