/**
 * The reason a health-offer eligibility check returned not eligible (WL-95593).
 *
 * One reason is recorded with every not-eligible answer, so support and the funnel can tell why a client did not see
 * an offer. State and business-category reasons are kept apart on purpose (WL-95593, Part C, requirement 12).
 */
function Wl_Achieve_Eligibility_EligibilityReasonEnum()
{
  // Empty constructor.
}

/**
 * The account holder is below the offer policy's minimum age for their state.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.AGE_UNDER = 1;

/**
 * The account holder has no usable date of birth, so their age cannot be evaluated.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.AGE_UNKNOWN = 2;

/**
 * An in-app request named no business the client is currently viewing.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.BUSINESS_NOT_PROVIDED = 3;

/**
 * The viewed business has not been a paying customer long enough for the offer policy.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.BUSINESS_TOO_NEW = 4;

/**
 * The viewed business has no classified category, so it cannot be on the allowlist.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.CATEGORY_UNCLASSIFIED = 5;

/**
 * No client record could be found for the request.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.CLIENT_NOT_FOUND = 6;

/**
 * The client has already converted on the offer and is in the program.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.CONVERTED = 7;

/**
 * A dependency the check needs was unavailable, so the answer is fail-closed.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.DEPENDENCY_UNAVAILABLE = 8;

/**
 * The offer policy excludes enterprise businesses and the viewed business is one.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.ENTERPRISE_BUSINESS = 9;

/**
 * The client has been shown the offer as many times as the offer policy allows.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.EXPOSURE_LIMIT = 10;

/**
 * The request acts on behalf of a profile linked beneath the account holder, never eligible.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.LINKED_PROFILE = 11;

/**
 * The offer policy requires named-business scope and the viewed business is not in scope.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.NOT_IN_NAMED_SCOPE = 12;

/**
 * The offer policy has a category allowlist and the viewed business is not on it.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.NOT_ON_ALLOWLIST = 13;

/**
 * A promotional send requires promotional-push consent and the client has not given it.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.NO_CONSENT = 14;

/**
 * The client is a member of no business.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.NO_MEMBERSHIP = 15;

/**
 * The account holder has not accepted the current Achieve terms of use.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.NO_TERMS = 16;

/**
 * The offer is switched off: its policy's kill switch is off, so no client is eligible (AH-9). Its value is 22,
 * the next free number, and stays, because the identifier is recorded and returned; only its name sorts it here.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.OFFER_DISABLED = 22;

/**
 * The client's state is recorded but is outside the United States.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.OUTSIDE_US = 17;

/**
 * The client closed the slide-out for this offer within the offer policy's hidden period.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.SLIDEOUT_CLOSED = 18;

/**
 * The client's state is not on the offer policy's list of operating states.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.STATE_NOT_OPERATING = 19;

/**
 * The client's state could not be determined from their record.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.STATE_UNKNOWN = 20;

/**
 * The viewed business is of a type on the offer policy's exclusion list.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_EligibilityReasonEnum.TYPE_EXCLUDED = 21;
