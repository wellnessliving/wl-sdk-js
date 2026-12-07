/**
 * What the Achieve widget reports about a health offer, for the exposure-recording API (WL-95593, D9).
 *
 * The identifier (a number), not the case name, crosses the API border ({@link Wl_Achieve_Eligibility_Api_ExposureModel}): the widget sends
 * `id_action`.
 */
function Wl_Achieve_Eligibility_Exposure_ExposureActionEnum()
{
  // Empty constructor.
}

/**
 * The offer was shown to the client. Raises the exposure count.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_Exposure_ExposureActionEnum.SHOWN = 1;

/**
 * The client closed the slide-out. Starts the slide-out hide window.
 *
 * @type {number}
 */
Wl_Achieve_Eligibility_Exposure_ExposureActionEnum.SLIDEOUT_CLOSE = 2;
