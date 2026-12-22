/**
 * Stripe device type of reader.
 */
function Thoth_PayProcessor_StripeCom_Terminal_StripeReaderModelSid()
{
  // Empty constructor.
}

/**
 * The BBPOS Wise Pad 3 is a handheld reader for use with mobile applications.
 *
 * @type {number}
 */
Thoth_PayProcessor_StripeCom_Terminal_StripeReaderModelSid.BBPOS_WISEPAD3 = 1;

/**
 * The BBPOS Wise POS E is a countertop reader for Stripe Terminal apps.
 * It connects to the Stripe Terminal SDK over the internet.
 *
 * @type {number}
 */
Thoth_PayProcessor_StripeCom_Terminal_StripeReaderModelSid.BBPOS_WISEPOS_E = 4;

/**
 * A phone of the staff that takes contactless payments itself by Tap to Pay of the Elevate Staff app.
 *
 * `stripe.com` registers such a phone as a reader of the location, so it comes in the list of the readers of a
 * location. It is no hardware that staff register.
 *
 * @type {number}
 */
Thoth_PayProcessor_StripeCom_Terminal_StripeReaderModelSid.MOBILE_PHONE_READER = 11;

/**
 * Simulated Stripe Reader S700, for tests without a device.
 *
 * @type {number}
 */
Thoth_PayProcessor_StripeCom_Terminal_StripeReaderModelSid.SIMULATED_STRIPE_S700 = 9;

/**
 * Simulated Stripe Reader S710, for tests without a device.
 *
 * @type {number}
 */
Thoth_PayProcessor_StripeCom_Terminal_StripeReaderModelSid.SIMULATED_STRIPE_S710 = 10;

/**
 * SIMULATED Wise POS E.
 *
 * @type {number}
 */
Thoth_PayProcessor_StripeCom_Terminal_StripeReaderModelSid.SIMULATED_WISEPOS_E = 6;

/**
 * Stripe Reader M2 is a small, robust reader for use with mobile applications.
 *
 * @type {number}
 */
Thoth_PayProcessor_StripeCom_Terminal_StripeReaderModelSid.STRIPE_M2 = 2;

/**
 * Stripe Reader S700 is a countertop smart reader for Stripe Terminal apps.
 * It connects to the Stripe Terminal SDK over the internet (Wi-Fi or Ethernet).
 *
 * @type {number}
 */
Thoth_PayProcessor_StripeCom_Terminal_StripeReaderModelSid.STRIPE_S700 = 7;

/**
 * Stripe Reader S710 is the Stripe Reader S700 with a cellular connection as well.
 * It connects to the Stripe Terminal SDK over the internet.
 *
 * Stripe documents both models on one page.
 *
 * @type {number}
 */
Thoth_PayProcessor_StripeCom_Terminal_StripeReaderModelSid.STRIPE_S710 = 8;
