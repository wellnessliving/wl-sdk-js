/**
 * Gets purchase information.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Purchase_Receipt_PurchaseReceiptModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_account_rest
   * @property {string} m_amount The account balance on the user's account.
   * @property {string} text_currency The currency of the amount.
   * @property {string} text_method The payment method title.
   */

  /**
   * Information about the account balance for a user's account after payment for the purchase. Every element has the following keys:
   *
   * @get result
   * @type {Wl_Purchase_Receipt_PurchaseReceiptModel_a_account_rest}
   */
  this.a_account_rest = undefined;

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_business_a_logo
   * @property {number} i_height The image height.
   * @property {number} i_width The image width.
   * @property {boolean} is_empty This will be `true` if the image is empty. Otherwise, this will be `false`.
   * @property {string} text_url The URL of the image.
   */

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_business
   * @property {Wl_Purchase_Receipt_PurchaseReceiptModel_a_business_a_logo} a_logo The business logo.
   * @property {string} text_address The business's address.
   * @property {string} text_mail The business's email address.
   * @property {string} text_phone The business's phone number.
   * @property {string} text_title The business name.
   */

  /**
   * Information about the business.
   *
   * @get result
   * @type {Wl_Purchase_Receipt_PurchaseReceiptModel_a_business}
   */
  this.a_business = undefined;

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_card
   * @property {string} text_card_number The card or account number.
   * @property {string} text_card_system The card system name from {@link ACardSystemSid}.
   * @property {string} text_title The payment account title. This will be 'Account number' for ACH, 'Card' for all other cases.
   */

  /**
   * Payment transaction information. Every element has the following keys:
   *
   * @get result
   * @type {Wl_Purchase_Receipt_PurchaseReceiptModel_a_card}
   */
  this.a_card = undefined;

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_customer
   * @property {string} text_address The customer's address.
   * @property {string} text_mail The customer's email address.
   * @property {string} text_name The customer's name.
   * @property {string} text_phone The customer's phone number.
   */

  /**
   * Information about the customer.
   *
   * @get result
   * @type {Wl_Purchase_Receipt_PurchaseReceiptModel_a_customer}
   */
  this.a_customer = undefined;

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_pay_method
   * @property {string} m_amount The amount of the payment.
   * @property {string} text_currency The currency of the amount.
   * @property {string} text_pay_method The payment method title.
   */

  /**
   * A list of payment methods for the current purchase. Every element has the following keys:
   *
   * @get result
   * @type {Wl_Purchase_Receipt_PurchaseReceiptModel_a_pay_method}
   */
  this.a_pay_method = undefined;

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_payor
   * @property {string} text_address The payor's address.
   * @property {string} text_mail The payor's email address.
   * @property {string} text_name The payor's name.
   * @property {string} text_phone The payor's phone number.
   */

  /**
   * Information about the payor (money owner) of the purchase. Empty when the money owner is the client.
   *
   * @get result
   * @type {Wl_Purchase_Receipt_PurchaseReceiptModel_a_payor}
   */
  this.a_payor = undefined;

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_price
   * @property {string} m_discount The discount amount.
   * @property {string} m_discount_code The discount amount for a discount code.
   * @property {string} m_sum The subtotal amount (the sum of the prices).
   * @property {string} m_tax The amount of taxes.
   * @property {string} m_tip The amount of tips.
   * @property {string} m_total The total amount.
   * @property {string} text_currency The currency of the purchase.
   * @property {string} text_discount_code The discount code applied to the purchase.
   */

  /**
   * Complete information about price information for the purchase.
   *
   * @get result
   * @type {Wl_Purchase_Receipt_PurchaseReceiptModel_a_price}
   */
  this.a_price = undefined;

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_purchase_detail_a_ticket_event
   * @property {string} k_class The key of the instance of the event.
   * @property {string} text_event_title The title of the event.
   * @property {string} url_download The URL to download the PDF file with all the tickets of the event. The file works without a login.
   * @property {string} url_phone The image of a QR code, as a `data:` URI of a PNG file. A phone that scans the code adds all the tickets of the event to its own wallet: Apple Wallet on an `iPhone`, Google Wallet on any other device. It is empty while one of the wallets is not set up, because a phone of the wallet that is off would get an error.
   * @property {string} url_print The URL of the page to print all the tickets of the event. The page works without a login.
   * @property {string} url_wallet_apple The link that adds all the tickets of the event to Apple Wallet at once. It is empty if Apple Wallet is not set up.
   * @property {string} url_wallet_google The link that adds all the tickets of the event to Google Wallet at once. It is empty if Google Wallet is not set up.
   */

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_purchase_detail
   * @property {Wl_Purchase_Receipt_PurchaseReceiptModel_a_purchase_detail_a_ticket_event} a_ticket_event The tickets of the purchase grouped by the event: one element for every instance of an event that has a valid ticket in the purchase, in the order of its first ticket. A ticket that is voided or refunded is not in the links of the wallets and not in the PDF file, the page for print shows it as void, and an event whose tickets are all void is not given. Empty if the purchase has no valid tickets. Every element has the following keys:
   */

  /**
   * The details of the purchase that belong to the whole purchase and not to one purchase item. The links work
   * without a login and do not expire, but the receipt is given to a guest only while
   * {@link Wl_Purchase_Receipt_PurchaseReceiptModel.text_token} is valid, so a client keeps the links it got. Has the following keys:
   *
   * @get result
   * @type {Wl_Purchase_Receipt_PurchaseReceiptModel_a_purchase_detail}
   */
  this.a_purchase_detail = undefined;

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_purchase_item_a_logo
   * @property {number} i_height The image height.
   * @property {number} i_width The image width.
   * @property {boolean} is_empty Determines whether the image is empty.
   * @property {string} text_url he URL of the image.
   */

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_purchase_item_a_ticket_info
   * @property {string} k_class The key of the instance of the event the ticket is for. It is the same as `k_class` of `a_ticket_event` in {@link Wl_Purchase_Receipt_PurchaseReceiptModel.a_purchase_detail}, so the ticket matches the links of its event. The instances of one event have the same ticket types, so this key tells the tickets of two instances apart.
   * @property {string} text_event_title The title of the event the ticket is for.
   * @property {string} text_number The number of the ticket.
   * @property {string} text_ticket_title The title of the ticket type.
   * @property {string} url_download The URL to download the PDF file with this ticket. The file works without a login. It does not expire with {@link Wl_Purchase_Receipt_PurchaseReceiptModel.text_token}.
   * @property {string} url_print The URL of the page to print the ticket. The page works without a login.
   */

  /**
   * @typedef {{}} Wl_Purchase_Receipt_PurchaseReceiptModel_a_purchase_item
   * @property {Wl_Purchase_Receipt_PurchaseReceiptModel_a_purchase_item_a_logo} a_logo The purchase item logo.
   * @property {Wl_Purchase_Receipt_PurchaseReceiptModel_a_purchase_item_a_ticket_info} a_ticket_info The ticket of the purchase item. Only available if the purchase item is a ticket: one purchase item is one ticket. Empty if the purchase item has no ticket. Has the following keys:
   * @property {string[]} a_visit List of visit keys. Only available if the purchase item is a class period, enrollment, enrollment deposit, enrollment discount, or a ticket (a visit for every session of the event that the ticket is for). Each element is a string visit key.
   * @property {{}} a_visit_secret The temporary secrets of the visits of `a_visit`, by the key of the visit. Only available if the purchase item is a ticket. A client passes the secret of a visit as {@link Wl_Visit_VisitStatusModel.s_status_secret}, and gets the status of that visit without a login: the buyer of a ticket may be a guest who has only the token of the receipt. The secret expires in one hour after the receipt is read.
   * @property {number} i_count The number of items in the purchase.
   * @property {number} id_program Program ID. One of {@link RsProgramSid} constants. Only applies to promotions. `null` if the purchase item is not a promotion.
   * @property {number} id_purchase_item Purchase item ID. One of {@link RsPurchaseItemSid} constants.
   * @property {?number} id_sale Sale ID. One of {@link RsSaleSid} constants.
   * @property {string} k_id The identifier of the item.
   * @property {string} k_purchase_item The key of the purchase item.
   * @property {string} k_shop_product Product key. Set only if `id_purchase_item`is {@link RsPurchaseItemSid}.
   * @property {string} m_price The price of the single item.
   * @property {string} m_price_total The price of all items.
   * @property {string} text_category The type of the item (for example, a pass or membership).
   * @property {string} text_currency The currency of the price.
   * @property {string} text_description The description of the purchase item.
   * @property {string} text_info Additional information about the purchase item.
   * @property {string} text_title The name of the purchase item.
   * @property {string} url_print The URL to print. Only available if the purchase item is a coupon (gift card) or a ticket. For a ticket it is the page to print all the tickets of the purchase item, one ticket on a page. It is empty if the purchase item has no tickets.
   * @property {string} url_ticket_view The URL of the page with the tickets of the order. The page works without a login. Only available if the purchase item is a ticket. Empty if the purchase item has no tickets.
   */

  /**
   * A list of purchase items. Every element has the following keys:
   *
   * @get result
   * @type {Wl_Purchase_Receipt_PurchaseReceiptModel_a_purchase_item[]}
   */
  this.a_purchase_item = undefined;

  /**
   * The local date of the purchase in MySQL format.
   *
   * @get result
   * @type {string}
   */
  this.dtl_purchase = undefined;

  /**
   * Determines whether the payment contained a signature.
   *
   * @get result
   * @type {boolean}
   */
  this.has_signature = undefined;

  /**
   * HTML representation of the purchase receipt.
   *
   * @get result
   * @type {string}
   */
  this.html_receipt = undefined;

  /**
   * Whether {@link Wl_Purchase_Receipt_PurchaseReceiptModel.url_print} and {@link Wl_Purchase_Receipt_PurchaseReceiptModel.url_print_receipt} require authentication.
   *
   * If `true`, the URL contains a token that allows temporary access to the page without logging in. If 'false', the
   * page requires authentication.
   *
   * It makes no difference when the access to the purchase is granted by {@link Wl_Purchase_Receipt_PurchaseReceiptModel.text_token}:
   * the URLs then always contain that token.
   *
   * @get get
   * @type {boolean}
   */
  this.is_url_public = false;

  /**
   * Whether the payment of the purchase is a bank payment that the bank has not confirmed yet.
   *
   * `true` if the purchase is paid by a bank transfer (EFT) that waits for the confirmation of the bank, which can
   * take up to 5 business days, or by a US bank debit (ACH) of Stripe, up to 4 business days. The money is not
   * collected yet, so the receipt is not a proof of payment: a client
   * that draws the receipt by itself from the properties of this API shows a note about it. The same note is already
   * at the top of {@link Wl_Purchase_Receipt_PurchaseReceiptModel.html_receipt}. `false` for every other purchase.
   *
   * @get result
   * @type {boolean}
   */
  this.is_wait_bank = undefined;

  /**
   * The key of the purchase.
   *
   * @get get
   * @type {?string}
   */
  this.k_purchase = null;

  /**
   * The normalized purchase ID.
   *
   * @get result
   * @type {string}
   */
  this.text_purchase_id = undefined;

  /**
   * The receipt text set in the store settings.
   *
   * @get result
   * @type {string}
   */
  this.text_receipt = undefined;

  /**
   * The temporary token that gives access to the receipt without a login.
   *
   * Optional. Pass it when the user has no access to the purchase, for example a guest: the token is returned by
   * {@link Wl_Catalog_Payment_PaymentModel.text_receipt_token} after the payment and is valid for one hour. An empty string
   * means no token. If the user has access to the purchase, the token is not checked. If the token is not valid for
   * the purchase and the user has no access, the API returns the `access` error.
   *
   * When the access is granted by the token, {@link Wl_Purchase_Receipt_PurchaseReceiptModel.url_print} and
   * {@link Wl_Purchase_Receipt_PurchaseReceiptModel.url_print_receipt} contain the same token, so they stop working when the token
   * expires.
   *
   * @get get
   * @type {string}
   */
  this.text_token = "";

  /**
   * The key of the payor (money owner) of the purchase. Primary key in  table.
   *
   * Empty when the money owner is the client (the normal case).
   *
   * @get result
   * @type {string}
   */
  this.uid_payor = undefined;

  /**
   * The URL for printing on a normal printer.
   *
   * @get result
   * @type {string}
   */
  this.url_print = undefined;

  /**
   * The URL for printing on a receipt printer.
   *
   * @get result
   * @type {string}
   */
  this.url_print_receipt = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Purchase_Receipt_PurchaseReceiptModel);

/**
 * @inheritDoc
 */
Wl_Purchase_Receipt_PurchaseReceiptModel.prototype.config=function()
{
  return {"a_field":{"a_account_rest":{"get":{"result":true}},"a_business":{"get":{"result":true}},"a_card":{"get":{"result":true}},"a_customer":{"get":{"result":true}},"a_pay_method":{"get":{"result":true}},"a_payor":{"get":{"result":true}},"a_price":{"get":{"result":true}},"a_purchase_detail":{"get":{"result":true}},"a_purchase_item":{"get":{"result":true}},"dtl_purchase":{"get":{"result":true}},"has_signature":{"get":{"result":true}},"html_receipt":{"get":{"result":true}},"is_url_public":{"get":{"get":true}},"is_wait_bank":{"get":{"result":true}},"k_purchase":{"get":{"get":true}},"text_purchase_id":{"get":{"result":true}},"text_receipt":{"get":{"result":true}},"text_token":{"get":{"get":true}},"uid_payor":{"get":{"result":true}},"url_print":{"get":{"result":true}},"url_print_receipt":{"get":{"result":true}}}};
};

/**
 * Gets purchase information.
 *
 * Returns full receipt data for the specified purchase, including business details, customer information,
 * itemized purchase items, payment methods, pricing summary, and print URLs. The access is granted to a user who
 * has the rights to the purchase, or to anyone who passes a valid {@link Wl_Purchase_Receipt_PurchaseReceiptModel.text_token}.
 *
 * @function
 * @name Wl_Purchase_Receipt_PurchaseReceiptModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
