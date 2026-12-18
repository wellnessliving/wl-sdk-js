/**
 * Redemption status of the gift card.
 */
function Wl_Report_Filter_GiftCard_Redemption_CouponStatusSid()
{
  // Empty constructor.
}

/**
 * Redemption date is null and is not active.
 *
 * @type {number}
 */
Wl_Report_Filter_GiftCard_Redemption_CouponStatusSid.DEACTIVATED = 3;

/**
 * Redemption date is null and end date is before today.
 *
 * @type {number}
 */
Wl_Report_Filter_GiftCard_Redemption_CouponStatusSid.EXPIRED = 4;

/**
 * Redemption date is null and end date is today or after.
 *
 * @type {number}
 */
Wl_Report_Filter_GiftCard_Redemption_CouponStatusSid.NOT_REDEEMED = 5;

/**
 * Redemption date is not null.
 *
 * @type {number}
 */
Wl_Report_Filter_GiftCard_Redemption_CouponStatusSid.REDEEMED = 1;
