/**
 * Removes a supplier.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Shop_Supplier_Edit_SupplierEditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business";

  /**
   * @typedef {{}} Wl_Shop_Supplier_Edit_SupplierEditModel_a_contact
   * @property {string} s_fax The fax number, a valid phone number of at most 1024 bytes. An empty string when it is not sent.
   * @property {string} s_mail The email address, a valid one. An empty string when it is not sent.
   * @property {string} s_name The name of the contact person, at most 1024 bytes. An empty string when it is not sent.
   * @property {string} s_phone The phone number, a valid one. An empty string when it is not sent.
   */

  /**
   * The contact people of the supplier, a list. Each element is an array with the following fields: 
   *
   * A sent list replaces all the contact people of the supplier: an empty list removes them all, and an element whose
   * fields are all empty is skipped. `null` keeps the stored contact people of an edited supplier, and gives a new
   * supplier none.
   *
   * `get()` returns all the contact people of the supplier in this field, each element with
   * the four fields above, a field that is not filled being an empty string.
   *
   * @get result
   * @post post
   * @type {?Wl_Shop_Supplier_Edit_SupplierEditModel_a_contact[]}
   */
  this.a_contact = null;

  /**
   * @typedef {{}} Wl_Shop_Supplier_Edit_SupplierEditModel_a_product
   * @property {string} k_shop_product The key of the product.
   * @property {string} text_title The title of the product, in the language of the request.
   * @property {string} url_view The URL of the page of the product.
   */

  /**
   * The products of the store that use the supplier and that the user may open, in alphabetical order of the title.
   * Filled by `get()`. Each element is an array with the following fields: 
   *
   * The products that use the supplier and that the user may not open are only counted in
   * {@link Wl_Shop_Supplier_Edit_SupplierEditModel.i_product_other}.
   *
   * @get result
   * @type {Wl_Shop_Supplier_Edit_SupplierEditModel_a_product[]}
   */
  this.a_product = undefined;

  /**
   * The number of the products of the store that use the supplier and that the user may not open. They are not in
   * {@link Wl_Shop_Supplier_Edit_SupplierEditModel.a_product}. Filled by `get()`.
   *
   * @get result
   * @type {number}
   */
  this.i_product_other = undefined;

  /**
   * Whether the supplier is active.
   *
   * `null` keeps the stored value of an edited supplier, and makes a new supplier active.
   * `get()` returns the stored value.
   *
   * @get result
   * @post post
   * @type {?boolean}
   */
  this.is_active = null;

  /**
   * The key of the business that the supplier belongs to.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the city of the supplier. The country and the region of the supplier are the ones of this city.
   *
   *
   * An empty string removes the city of an edited supplier. `null` keeps the stored city of an edited supplier, and
   * gives a new supplier no city. `get()` returns the stored key, an empty string for no city.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.k_city = null;

  /**
   * The key of the supplier to read, to edit or to remove.
   *
   * `null` for `post()` creates a new supplier. `delete()` and
   * `get()` require the key.
   *
   * `post()` returns the key of the saved supplier in this field: the key of the new supplier
   * when a supplier is created.
   *
   * @delete get
   * @get get
   * @post get,result
   * @type {?string}
   */
  this.k_shop_supplier = null;

  /**
   * The address of the supplier, at most 255 bytes: a letter of several bytes counts as many.
   *
   * `null` keeps the stored address of an edited supplier, and gives a new supplier an empty one.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_address = null;

  /**
   * The title of the city of the supplier, in the language of the request. An empty string when the supplier has no
   * city. Filled by `get()`.
   *
   * @get result
   * @type {string}
   */
  this.text_city = undefined;

  /**
   * The title of the country of the city of the supplier, in the language of the request. An empty string when the
   * supplier has no city. Filled by `get()`.
   *
   * @get result
   * @type {string}
   */
  this.text_country = undefined;

  /**
   * The note about the supplier, in the language of the request, at most 4098 bytes: a letter of several bytes counts
   * as many.
   *
   * `null` keeps the stored note of an edited supplier, and gives a new supplier an empty one.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_note = null;

  /**
   * The postal code of the supplier, at most 128 bytes: a letter of several bytes counts as many.
   *
   * `null` keeps the stored postal code of an edited supplier, and gives a new supplier an empty one.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_postal = null;

  /**
   * The title of the region of the city of the supplier, in the language of the request. An empty string when the
   * supplier has no city or the city has no region. Filled by `get()`.
   *
   * @get result
   * @type {string}
   */
  this.text_region = undefined;

  /**
   * The name of the supplier, in the language of the request. The spaces at its start and at its end are removed,
   * and the rest is at most 255 bytes: a letter of several bytes counts as many.
   *
   * Required for a new supplier. `null` keeps the stored name of an edited supplier.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  /**
   * The URL of the website of the supplier, at most 255 bytes, for example `https://example.com/`.
   *
   * `null` keeps the stored URL of an edited supplier, and gives a new supplier an empty one.
   *
   * @get result
   * @post post
   * @type {?string}
   */
  this.url_site = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Shop_Supplier_Edit_SupplierEditModel);

/**
 * @inheritDoc
 */
Wl_Shop_Supplier_Edit_SupplierEditModel.prototype.config=function()
{
  return {"a_field":{"a_contact":{"get":{"result":true},"post":{"post":true}},"a_product":{"get":{"result":true}},"i_product_other":{"get":{"result":true}},"is_active":{"get":{"result":true},"post":{"post":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_city":{"get":{"result":true},"post":{"post":true}},"k_shop_supplier":{"delete":{"get":true},"get":{"get":true},"post":{"get":true,"result":true}},"text_address":{"get":{"result":true},"post":{"post":true}},"text_city":{"get":{"result":true}},"text_country":{"get":{"result":true}},"text_note":{"get":{"result":true},"post":{"post":true}},"text_postal":{"get":{"result":true},"post":{"post":true}},"text_region":{"get":{"result":true}},"text_title":{"get":{"result":true},"post":{"post":true}},"url_site":{"get":{"result":true},"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Shop_Supplier_Edit_SupplierEditModel.instanceGet
 * @param {string} k_business The key of the business that the supplier belongs to.
 * @returns {Wl_Shop_Supplier_Edit_SupplierEditModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Removes a supplier.
 *
 * Removes the supplier of the business and its contact people. A supplier that a product of the store uses is
 * not removed. The removal cannot be undone.
 *
 * @function
 * @name Wl_Shop_Supplier_Edit_SupplierEditModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Returns a supplier.
 *
 * Returns the stored fields of the supplier of the business, the title of its city, region and country, and all its
 * contact people. The name and the note are returned in the language of the request, or in the nearest language
 * that has them.
 *
 * Also returns the products of the store that use the supplier: the ones the user may open in
 * {@link Wl_Shop_Supplier_Edit_SupplierEditModel.a_product}, and the number of the others in {@link Wl_Shop_Supplier_Edit_SupplierEditModel.i_product_other}.
 * A supplier that a product uses cannot be removed, so the products tell the user why.
 *
 * @function
 * @name Wl_Shop_Supplier_Edit_SupplierEditModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Creates or edits a supplier.
 *
 * Creates a new supplier of the business when no supplier key is sent, and edits the supplier otherwise. An edit
 * changes only the fields that are sent and keeps the stored values of the others. The name and the note are saved
 * in the language of the request. Returns the key of the saved supplier in the field `k_shop_supplier`.
 *
 * @function
 * @name Wl_Shop_Supplier_Edit_SupplierEditModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
