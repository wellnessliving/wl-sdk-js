/**
 * Calculates pricing information for a batch of appointment bookings, including taxes, discounts, surcharges, and per-provider totals.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Appointment_Book_Payment_PaymentMultipleModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_book_data_a_provider_a_product
   * @property {number} i_count Quantity of the add-on to purchase (used as array value).
   * @property {string} k_shop_product_option Add-on option key (used as array key).
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_book_data_a_provider
   * @property {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_book_data_a_provider_a_product} a_product The add-on list. Keys are add-on option keys.  Values are quantities:
   * @property {string} dl_client_prorate Client prorate date. Used when the purchased promotion is prorated.
   * @property {number} i_duration The asset duration in minutes. This won't be empty for asset bookings.
   * @property {number} i_provider_parent Set it if the entry is an appointment add-on of another appointment. It is the index of the entry of the appointment in this list, counted from `0`. The appointment must be before the add-on in the list and must not be an add-on itself. The price of the add-on is Extra cost of the add-on for the appointment, which is taken from the settings of the add-ons and is never read from the request. Specify this for appointment add-ons only.
   * @property {number} id_purchase_item The ID of the purchase item. One of the {@link RsPurchaseItemSid} constants. This won't be empty for new options purchased.
   * @property {boolean} is_pay_later This will be `true` if the customer wants to pay upon their visit. Otherwise, this will be `false` if the user wants to pay now.
   * @property {boolean} is_purchase_previous This will be `true` if the Purchase Option that was selected for another appointment from the batch must be used for this appointment. Otherwise, this will be `false`.
   * @property {boolean} is_wait_list_unpaid This will be `true` if the customer is booked into the wait list and doesn't have to pay. Otherwise, this will be `false` if the customer is booking to an active list (or if the wait list booking should be paid now).
   * @property {string} k_id The key of the purchase item. This won't be empty for new options purchased.
   * @property {string} k_login_prize The key of the customer's prize used to pay for the booking. This won't be empty for bookings made using prizes.
   * @property {string} k_login_promotion The key of the Purchase Option. This won't be empty when using a Purchase Option that's already been purchased.
   * @property {string} k_resource The key of the asset booking. This is only used for asset bookings.
   * @property {string} k_service The key of the appointment booking service. This is only used for appointment bookings.
   * @property {string} k_timezone The time zone in which the client wrote `dt_date`, the key of a time zone. It is read only where the time zone of the profile is enabled in the business, as the booking reads it. If it is not set, `'0'` or an empty string, the time zone is not selected: `dt_date` is in the time zone of the profile of the client in the frontend of the SPA, if that time zone is enabled in the business. It is local time of the location in the other modes, where the time zone of the profile is disabled, and where the client has no time zone.
   * @property {string} s_signature The signature for the Purchase Option contract. The data is returned from the canvas HTML element or the signature pad. This won't be empty if the Purchase Option requires contract signing.
   * @property {string} uid User's key.  Specify only in a case of booking for a lof of different users.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_book_data
   * @property {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_book_data_a_provider} a_provider The batch of appointments to be booked. Each element has the next values:
   * @property {number} id_class_tab The "Book now" tab. One of the {@link Wl_Classes_Tab_TabSid} constants.
   * @property {string} m_tip_appointment The tips amount.
   */

  /**
   * The booking process information:
   *
   *
   * Set this field value for GET requests.
   *
   * @get get
   * @type {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_book_data}
   */
  this.a_book_data = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_book_data_post_a_provider_a_product
   * @property {number} i_count Quantity of the add-on to purchase (used as array value).
   * @property {string} k_shop_product_option Add-on option key (used as array key).
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_book_data_post_a_provider
   * @property {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_book_data_post_a_provider_a_product} a_product The add-on list. Keys are add-on option keys.  Values are quantities:
   * @property {string} dl_client_prorate Client prorate date. Used when the purchased promotion is prorated.
   * @property {number} i_duration The asset duration in minutes. This won't be empty for asset bookings.
   * @property {number} i_provider_parent Set it if the entry is an appointment add-on of another appointment. It is the index of the entry of the appointment in this list, counted from `0`. The appointment must be before the add-on in the list and must not be an add-on itself. The price of the add-on is Extra cost of the add-on for the appointment, which is taken from the settings of the add-ons and is never read from the request. Specify this for appointment add-ons only.
   * @property {number} id_purchase_item The ID of the purchase item. One of the {@link RsPurchaseItemSid} constants. This won't be empty for new options purchased.
   * @property {boolean} is_pay_later This will be `true` if the customer wants to pay upon their visit. Otherwise, this will be `false` if the user wants to pay now.
   * @property {boolean} is_purchase_previous This will be `true` if the Purchase Option that was selected for another appointment from the batch must be used for this appointment. Otherwise, this will be `false`.
   * @property {boolean} is_wait_list_unpaid This will be `true` if the customer is booked into the wait list and doesn't have to pay. Otherwise, this will be `false` if the customer is booking to an active list (or if the wait list booking should be paid now).
   * @property {string} k_id The key of the purchase item. This won't be empty for new options purchased.
   * @property {string} k_login_prize The key of the customer's prize used to pay for the booking. This won't be empty for bookings made using prizes.
   * @property {string} k_login_promotion The key of the Purchase Option. This won't be empty when using a Purchase Option that's already been purchased.
   * @property {string} k_resource The key of the asset booking. This is only used for asset bookings.
   * @property {string} k_service The key of the appointment booking service. This is only used for appointment bookings.
   * @property {string} k_timezone The time zone in which the client wrote `dt_date`, the key of a time zone. It is read only where the time zone of the profile is enabled in the business, as the booking reads it. If it is not set, `'0'` or an empty string, the time zone is not selected: `dt_date` is in the time zone of the profile of the client in the frontend of the SPA, if that time zone is enabled in the business. It is local time of the location in the other modes, where the time zone of the profile is disabled, and where the client has no time zone.
   * @property {string} s_signature The signature for the Purchase Option contract. The data is returned from the canvas HTML element or the signature pad. This won't be empty if the Purchase Option requires contract signing.
   * @property {string} uid User's key.  Specify only in a case of booking for a lof of different users.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_book_data_post
   * @property {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_book_data_post_a_provider} a_provider The batch of appointments to be booked. Each element has the next values:
   * @property {number} id_class_tab The "Book now" tab. One of the {@link Wl_Classes_Tab_TabSid} constants.
   * @property {string} m_tip_appointment The tips amount.
   */

  /**
   * A copy of {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_book_data}. Has the same structure.
   * Set this field value for POST requests.
   *
   * @post post
   * @type {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_book_data_post}
   */
  this.a_book_data_post = undefined;

  /**
   * The list of amounts that the client pays at the appointments from the batch, with taxes.
   *
   * An amount is due at the appointment for an appointment whose add-ons are booked unpaid: the drop-in of a service
   * that requires a card authorization only, booked online with add-ons while the business books such add-ons
   * unpaid. The client pays the service and its add-ons at the visit, so they are not in
   * {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_total}. No discount is applied to this amount. An appointment without add-ons
   * and the balance of a deposit are not included. The service booked as an add-on of another appointment is paid at
   * booking by the extra cost of the add-on, so only its add-ons are due at the appointment. When
   * {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.k_visit} is passed, nothing is due at the appointment: the values are `0.00`.
   *
   * * Keys are provider indexes from {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_book_data}.
   * * Values are the amount due at the appointment, or `0.00` if nothing is due at the appointment.
   *
   * @get result
   * @type {string[]}
   */
  this.a_due_visit = undefined;

  /**
   * The list of amounts of tax that the client pays at the appointments from the batch.
   * When {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.k_visit} is passed, the values are `0.00`.
   *
   * * Keys are provider indexes from {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_book_data}.
   * * Values are the tax in the amount of {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_due_visit}, or `0.00` if nothing is due at
   * the appointment.
   *
   * @get result
   * @type {string[]}
   */
  this.a_due_visit_tax = undefined;

  /**
   * The list of flags whether the price of the service is unknown in the amounts due at the appointments.
   *
   * * Keys are provider indexes from {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_book_data}.
   * * Values are `true` if the price of the service is hidden or varies, so
   *   {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_due_visit} has only the add-ons, and the client pays the service at the visit
   *   as well. Otherwise, `false`. When {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.k_visit} is passed, the values are `false`.
   *
   * @get result
   * @type {boolean[]}
   */
  this.a_due_visit_unknown = undefined;

  /**
   * The list of redeemed prizes.
   *
   * @post result
   * @type {string[]}
   */
  this.a_login_prize = undefined;

  /**
   * The payment type for the appointment. One of the {@link RsAppointmentPaySid} constants.
   *
   * @post result
   * @type {number[]}
   */
  this.a_pay = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_pay_form_a_pay_card_a_pay_address
   * @property {boolean} is_new Set this value to `1` to add a new payment address or to `0` to use a saved payment address.
   * @property {string} k_geo_country The key of the country used for the payment address. Specify this to add a new address.
   * @property {string} k_geo_region The key of the region for the payment address. Specify this to add a new address.
   * @property {string} k_pay_address The key of the saved payment address. Specify this to use a saved address.
   * @property {string} s_city The city used for the payment address. Specify this to add a new address.
   * @property {string} s_name The card name. Specify this to add a new address.
   * @property {string} s_phone The payment phone. Specify this to add a new address.
   * @property {string} s_postal The postal code for the payment address. Specify this to add a new address.
   * @property {string} s_street1 The payment address. Specify this to add a new address.
   * @property {string} s_street2 The optional payment address. Specify this to add a new address.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_pay_form_a_pay_card
   * @property {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_pay_form_a_pay_card_a_pay_address} a_pay_address The payment address:
   * @property {number} i_csc The credit card CSC. Specify this to add a new card.
   * @property {number} i_month The credit card expiration month. Specify this to add a new card.
   * @property {number} i_year The credit card expiration year. Specify this to add a new card.
   * @property {boolean} is_new Specify `1` to add a new card, or `0` to use a saved card.
   * @property {string} k_pay_bank The key of the credit card. Specify this to use saved card.
   * @property {string} s_comment Optional comment(s). Specify this to add a new card.
   * @property {string} s_number The card number. Specify this to add a new card.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_pay_form
   * @property {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_pay_form_a_pay_card} a_pay_card The payment card information:
   * @property {string} f_amount The amount of money to withdraw with this payment source.
   * @property {boolean} is_hide Determines whether this payment method is hidden.
   * @property {boolean} is_save Whether payment method should be saved to user's account.
   * @property {boolean} is_success Identifies whether this source was successfully charged.
   * @property {string} m_surcharge The client-side calculated surcharge.
   * @property {string} s_index The index of this form (optional).
   * @property {string} sid_pay_method The payment method ID.
   */

  /**
   * A list of payment sources to pay with.
   *
   * Each element has next keys:
   *
   * @post post
   * @type {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_pay_form[]}
   */
  this.a_pay_form = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_promotion_data
   * @property {number} i_limit The visit count limit of the promotion.
   * @property {number} i_remain The count of remaining visits.
   * @property {string} s_expire The expiration date.
   * @property {string} s_title The title of the promotion.
   */

  /**
   * Information about the selected login promotion.
   *
   * @get result
   * @type {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_promotion_data}
   */
  this.a_promotion_data = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_purchase_a_tax
   * @property {string} m_tax The tax rate.
   * @property {string} text_title The name of the tax.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_purchase
   * @property {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_purchase_a_tax} a_tax A list of taxes to apply containing information about taxes. The array keys are `k_tax` keys. Each element contains the following fields:
   * @property {number} id_purchase_item The purchase item ID. One of the {@link RsPurchaseItemSid} constants.
   * @property {string} k_id The value of the discount used for the purchase.
   * @property {string} m_discount The value of the discount used for the purchase.
   * @property {string} m_pay The payment for the promotion (or single visit) without taxes.
   * @property {string} m_price The price of the promotion (or single visit).
   */

  /**
   * List of purchase options to be purchased.
   *
   * <b>Warning:</b>
   * * This field contains incorrect data for multiple bookings. Use {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_purchase_provider} instead.
   * * This field can be safely used for a single booking.
   * * This field can contain valid data for the {@link RsPurchaseItemSid} purchase that does not belong to any provider.
   *
   * Array structure:
   * * Keys refer to strings in the format `id_purchase_item-k_id`.
   * * Values refer to an array with the next stricture:
   *
   * @deprecated This field contains incorrect data for multiple bookings.
 Use {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_purchase_provider} instead.
 However, this field can still return valid data for an Appointment Tip purchase that does not belong
 to any provider, and the field can still be used for a single booking.
   * @get result
   * @type {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_purchase}
   */
  this.a_purchase = undefined;

  /**
   * The keys of purchased items.
   *
   * The first level of the array is the list of appointments from the batch.
   * The second level of the array is the list of items purchased for this appointment.
   *
   * If a purchased item was transferred, the key of the transferred purchase item will be returned instead of the
   * key of the purchased one. Otherwise the original purchase item is kept.
   *
   * @post result
   * @type {?string[][]}
   */
  this.a_purchase_item = null;

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_purchase_provider_a_tax
   * @property {string} m_tax The tax rate.
   * @property {string} text_title The name of the tax.
   */

  /**
   * @typedef {{}} Wl_Appointment_Book_Payment_PaymentMultipleModel_a_purchase_provider
   * @property {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_purchase_provider_a_tax} a_tax A list of taxes to apply containing information about taxes. The array keys are `k_tax` keys. Each element contains the following fields:
   * @property {number} id_purchase_item The purchase item ID. One of the {@link RsPurchaseItemSid} constants.
   * @property {string} k_id The value of the discount used for the purchase.
   * @property {string} m_discount The value of the discount used for the purchase.
   * @property {string} m_pay The payment for the promotion (or single visit) without taxes.
   * @property {string} m_price The price of the promotion (or single visit).
   */

  /**
   * A list of purchase options grouped by provider.
   *
   * * The first level keys are provider indexes from {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_book_data} field.
   * * The second level keys are strings in the format `id_purchase_item-k_id`.
   * * Each value has the same structure as {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_purchase}.
   *
   * @get result
   * @type {Wl_Appointment_Book_Payment_PaymentMultipleModel_a_purchase_provider[]}
   */
  this.a_purchase_provider = undefined;

  /**
   * List of quiz response keys.
   * Keys are quiz keys. 
   * Values are quiz response keys.
   *
   * @post post
   * @type {string[]}
   */
  this.a_quiz_response = undefined;

  /**
   * The list of amounts to pay at booking for appointments from the batch, with taxes and without surcharges.
   *
   * * Keys are provider indexes from {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_book_data}.
   * * Values are the total amount for the corresponding provider, or `0.00` if the provider has nothing to pay.
   * The amount due at the appointment is in {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_due_visit}.
   *
   * @get result
   * @type {string[]}
   */
  this.a_total = undefined;

  /**
   * List of user keys to book appointments.
   * There may be empty values in this list, which means that this is a walk-in.
   *
   * @get get
   * @post get
   * @type {string[]}
   */
  this.a_uid = undefined;

  /**
   * The ID of the source mode. One of the {@link Wl_Mode_ModeSid} constants.
   *
   * @get get
   * @post get
   * @see Wl_Mode_ModeSid
   * @type {number}
   */
  this.id_mode = 0;

  /**
   * `true` if the price of the service is unknown for any appointment from the batch, so
   * {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.m_due_visit} has only the add-ons of that appointment, and the client pays its
   * service at the visit as well. Otherwise, `false`.
   *
   * @get result
   * @type {boolean}
   */
  this.is_due_visit_unknown = undefined;

  /**
   * If `true`, the client is a walk-in. Otherwise, this will be `false`.
   *
   * @get get
   * @post get
   * @type {boolean}
   */
  this.is_walk_in = false;

  /**
   * Location to show available appointment booking schedule.
   *
   * @get get,result
   * @post get
   * @type {string}
   */
  this.k_location = "";

  /**
   * Key of the activity for the purchase made. This will be empty if no purchase has been made.
   *
   * @post result
   * @type {string}
   */
  this.k_login_activity_purchase = undefined;

  /**
   * The key of an appointment visit that is already booked, to price the payment for this visit.
   * Empty to price the payment for a new booking.
   *
   * When it is passed, the payment is priced as {@link Wl_Catalog_Payment_PaymentModel} charges this visit:
   * * The drop-in of the service is the appointment of the visit. It is listed in
   *   {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_purchase} and {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_purchase_provider} under the key
   *   in the format `id_purchase_item-k_id`, where `id_purchase_item` is {@link RsPurchaseItemSid}
   *   and `k_id` is the key of the appointment of the visit
   *   . Its price is the price of the appointment, minus
   *   the deposit paid for it.
   * * The deposit ({@link RsPurchaseItemSid}) is the deposit of the appointment of the visit. It
   * is listed in the same way, `k_id` is the key of the appointment.
   * * The add-ons are charged at booking and listed at their price.
   * * Nothing is due at the visit.
   *
   * The visit must belong to the client of {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.uid}, and its appointment must be of the
   * service of the only item of `a_provider` of {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_book_data}. A service that is paid only
   * at the visit can be paid this way in a backend mode only. An item {@link RsPurchaseItemSid} must be
   * the appointment of the visit, an item {@link RsPurchaseItemSid} must be the service of the provider,
   * and an item {@link RsPurchaseItemSid} may be any of these two.
   *
   * The flags `is_pay_later`, `is_purchase_previous` and `is_wait_list_unpaid` of the provider describe a new
   * booking. They are refused, because they would leave a part of the payment out of the total. The flag
   * `is_purchase_previous` is allowed if the provider has no purchase item.
   *
   * The current user must have the access to the client that the store requires: be this client or a relative, have
   * the access to the profile, or have the privilege to sell in the store.
   *
   * {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.k_location} may be any location of the business, not only the one of the visit: the
   * store takes the payment for an appointment in any of them, by the taxes of the location of the payment.
   *
   * @get get
   * @type {string}
   */
  this.k_visit = "";

  /**
   * The gift card amount.
   *
   * @get result
   * @type {string}
   */
  this.m_coupon = "0.00";

  /**
   * The discount amount.
   *
   * @get result
   * @type {string}
   */
  this.m_discount = "0.00";

  /**
   * The amount that the client pays at the appointments from the batch, with taxes.
   *
   * It is the sum of {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_due_visit}. No discount is applied to this amount.
   * When {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.k_visit} is passed, it is `0.00`.
   *
   * @get result
   * @type {string}
   */
  this.m_due_visit = "0.00";

  /**
   * The amount of tax that the client pays at the appointments from the batch.
   *
   * It is the sum of {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.a_due_visit_tax}.
   * When {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.k_visit} is passed, it is `0.00`.
   *
   * @get result
   * @type {string}
   */
  this.m_due_visit_tax = "0.00";

  /**
   * The discount of the whole order: the discount of the amount paid at booking.
   *
   * No discount is applied to the amount due at the appointment.
   *
   * @get result
   * @type {string}
   */
  this.m_order_discount = "0.00";

  /**
   * The subtotal of the whole order by the prices of the items, before discounts.
   *
   * It is the subtotal of the amount paid at booking plus the subtotal of
   * {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.m_due_visit}. In the locales where the tax is included in the price, it includes
   * the tax.
   *
   * @get result
   * @type {string}
   */
  this.m_order_subtotal = "0.00";

  /**
   * The tax of the whole order: {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.m_tax} plus {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.m_due_visit_tax}.
   *
   * @get result
   * @type {string}
   */
  this.m_order_tax = "0.00";

  /**
   * The total of the whole order, with taxes and without surcharges: {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.m_total} paid at
   * booking plus {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.m_due_visit} paid at the appointments.
   *
   * @get result
   * @type {string}
   */
  this.m_order_total = "0.00";

  /**
   * Surcharge amount calculated for credit cards (Virtual Terminal and Card Swiper).
   *
   * @get result
   * @type {string}
   */
  this.m_surcharge = "0.00";

  /**
   * Surcharge amount calculated for money transfers from account: ACH, Direct Entry.
   *
   * @get result
   * @type {string}
   */
  this.m_surcharge_ach = "0.00";

  /**
   * The amount of tax to pay at booking.
   *
   * @get result
   * @type {string}
   */
  this.m_tax = "0.00";

  /**
   * The amount to pay at booking, with taxes and without surcharges.
   *
   * The amount due at the appointments is in {@link Wl_Appointment_Book_Payment_PaymentMultipleModel.m_due_visit}.
   *
   * @get result
   * @type {string}
   */
  this.m_total = "0.00";

  /**
   * The gift card code.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.text_coupon_code = "";

  /**
   * The discount code.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.text_discount_code = "";

  /**
   * The user key.
   *
   * This field is used if the client books for himself or for the relative.
   *
   * This field is incorrect to use for guest booking since in this case the client will be checked as a relative.
   *
   * In case of a group booking or a guest booking, the key of the client who is making the booking is set here.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.uid = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Appointment_Book_Payment_PaymentMultipleModel);

/**
 * @inheritDoc
 */
Wl_Appointment_Book_Payment_PaymentMultipleModel.prototype.config=function()
{
  return {"a_field":{"a_book_data":{"get":{"get":true}},"a_book_data_post":{"post":{"post":true}},"a_due_visit":{"get":{"result":true}},"a_due_visit_tax":{"get":{"result":true}},"a_due_visit_unknown":{"get":{"result":true}},"a_login_prize":{"post":{"result":true}},"a_pay":{"post":{"result":true}},"a_pay_form":{"post":{"post":true}},"a_promotion_data":{"get":{"result":true}},"a_purchase":{"get":{"result":true}},"a_purchase_item":{"post":{"result":true}},"a_purchase_provider":{"get":{"result":true}},"a_quiz_response":{"post":{"post":true}},"a_total":{"get":{"result":true}},"a_uid":{"get":{"get":true},"post":{"get":true}},"id_mode":{"get":{"get":true},"post":{"get":true}},"is_due_visit_unknown":{"get":{"result":true}},"is_walk_in":{"get":{"get":true},"post":{"get":true}},"k_location":{"get":{"get":true,"result":true},"post":{"get":true}},"k_login_activity_purchase":{"post":{"result":true}},"k_visit":{"get":{"get":true}},"m_coupon":{"get":{"result":true}},"m_discount":{"get":{"result":true}},"m_due_visit":{"get":{"result":true}},"m_due_visit_tax":{"get":{"result":true}},"m_order_discount":{"get":{"result":true}},"m_order_subtotal":{"get":{"result":true}},"m_order_tax":{"get":{"result":true}},"m_order_total":{"get":{"result":true}},"m_surcharge":{"get":{"result":true}},"m_surcharge_ach":{"get":{"result":true}},"m_tax":{"get":{"result":true}},"m_total":{"get":{"result":true}},"text_coupon_code":{"get":{"get":true},"post":{"get":true}},"text_discount_code":{"get":{"get":true},"post":{"get":true}},"uid":{"get":{"get":true},"post":{"get":true}}}};
};

/**
 * Calculates pricing information for a batch of appointment bookings, including taxes, discounts, surcharges, and per-provider totals.
 *
 * Returns the full pricing breakdown for all providers specified in the booking data, including
 * available Purchase Options, applicable discount codes, surcharge amounts, and the final total
 * for each provider. Intended to be called before submitting payment so the client side can
 * display a pricing summary.
 *
 * @function
 * @name Wl_Appointment_Book_Payment_PaymentMultipleModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Allows to pay an appointment or appointment purchase option for the client.
 *
 * Accepts payment method and multi-provider booking data, charges the client for all appointments
 * or selected Purchase Options in the batch, and records the transactions. Requires the client
 * to be authenticated and each provider entry to include a valid service or asset key with date.
 *
 * @function
 * @name Wl_Appointment_Book_Payment_PaymentMultipleModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
