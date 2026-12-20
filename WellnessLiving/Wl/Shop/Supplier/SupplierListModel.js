/**
 * Returns the suppliers of the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Shop_Supplier_SupplierListModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Shop_Supplier_SupplierListModel_a_supplier_a_contact
   * @property {string} s_fax The fax number. An empty string when there is none.
   * @property {string} s_mail The email address. An empty string when there is none.
   * @property {string} s_name The name of the contact person. An empty string when there is none.
   * @property {string} s_phone The phone number. An empty string when there is none.
   */

  /**
   * @typedef {{}} Wl_Shop_Supplier_SupplierListModel_a_supplier
   * @property {Wl_Shop_Supplier_SupplierListModel_a_supplier_a_contact} a_contact All the contact people of the supplier, a list. Each element is an array with the following fields:
   * @property {boolean} is_active Whether the supplier is active.
   * @property {string} k_shop_supplier The key of the supplier.
   * @property {string} text_address The address of the supplier. An empty string when there is none.
   * @property {string} text_city The title of the city of the supplier, in the language of the request. An empty string for no city.
   * @property {string} text_note The note about the supplier, in the language of the request. An empty string when there is none.
   * @property {string} text_postal The postal code of the supplier. An empty string when there is none.
   * @property {string} text_title The name of the supplier, in the language of the request or in the nearest language that has it.
   * @property {string} url_site The URL of the website of the supplier, as it was typed: a full link (`https://example.com/shop`) or a bare   domain (`example.com`). An empty string when there is none.
   */

  /**
   * The suppliers of the business that the status and the search let through. Each element is an array with the
   * following fields: 
   *
   * The suppliers go in the stored order of the suppliers, the ones with no stored order after them, and then by the
   * name, capitals ignored.
   *
   * @get result
   * @type {Wl_Shop_Supplier_SupplierListModel_a_supplier[]}
   */
  this.a_supplier = undefined;

  /**
   * The status the suppliers must have. One of {@link Wl_Shop_Supplier_SupplierStatusEnum}.
   *
   * The default is every supplier: a request that sends no status gets all of them.
   *
   * @get get
   * @see Wl_Shop_Supplier_SupplierStatusEnum
   * @type {number}
   */
  this.id_status = 1;

  /**
   * The key of the business whose suppliers are returned.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The text to search for. An empty string for no search.
   *
   * A supplier passes when the text is contained, capitals ignored, in its name, or in the name or the email of a
   * contact person, or when it is contained in the phone number of a contact person: for a phone number the dashes
   * and the spaces of the text and of the saved number are ignored. The spaces at the start and at the end of the text
   * are ignored. The search narrows the suppliers that the status lets through. At most 255 characters, counted
   * after the spaces at its start and at its end are removed, as much as the search field of the page takes.
   *
   * @get get
   * @type {string}
   */
  this.text_search = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Shop_Supplier_SupplierListModel);

/**
 * @inheritDoc
 */
Wl_Shop_Supplier_SupplierListModel.prototype.config=function()
{
  return {"a_field":{"a_supplier":{"get":{"result":true}},"id_status":{"get":{"get":true}},"k_business":{"get":{"get":true}},"text_search":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Shop_Supplier_SupplierListModel.instanceGet
 * @param {string} k_business The key of the business whose suppliers are returned.
 * @returns {Wl_Shop_Supplier_SupplierListModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Returns the suppliers of the business.
 *
 * Returns the suppliers of the business, each with all its contact people, narrowed by the status and by the text
 * to search for.
 *
 * The suppliers go in the stored order of the suppliers and then by the name. Nothing is changed by the call.
 *
 * @function
 * @name Wl_Shop_Supplier_SupplierListModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
