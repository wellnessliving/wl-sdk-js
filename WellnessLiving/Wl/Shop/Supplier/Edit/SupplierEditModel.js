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
   * @post post
   * @type {?Wl_Shop_Supplier_Edit_SupplierEditModel_a_contact[]}
   */
  this.a_contact = null;

  /**
   * Whether the supplier is active.
   *
   * `null` keeps the stored value of an edited supplier, and makes a new supplier active.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_active = null;

  /**
   * The key of the business that the supplier belongs to.
   *
   * @delete get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the city of the supplier. The country and the region of the supplier are the ones of this city.
   *
   *
   * An empty string removes the city of an edited supplier. `null` keeps the stored city of an edited supplier, and
   * gives a new supplier no city.
   *
   * @post post
   * @type {?string}
   */
  this.k_city = null;

  /**
   * The key of the supplier to edit or to remove.
   *
   * `null` for `post()` creates a new supplier. `delete()` requires
   * the key.
   *
   * `post()` returns the key of the saved supplier in this field: the key of the new supplier
   * when a supplier is created.
   *
   * @delete get
   * @post get,result
   * @type {?string}
   */
  this.k_shop_supplier = null;

  /**
   * The address of the supplier, at most 512 characters.
   *
   * `null` keeps the stored address of an edited supplier, and gives a new supplier an empty one.
   *
   * @post post
   * @type {?string}
   */
  this.text_address = null;

  /**
   * The note about the supplier, in the language of the request, at most 10240 characters.
   *
   * `null` keeps the stored note of an edited supplier, and gives a new supplier an empty one.
   *
   * @post post
   * @type {?string}
   */
  this.text_note = null;

  /**
   * The postal code of the supplier, at most 128 characters.
   *
   * `null` keeps the stored postal code of an edited supplier, and gives a new supplier an empty one.
   *
   * @post post
   * @type {?string}
   */
  this.text_postal = null;

  /**
   * The name of the supplier, in the language of the request. The spaces at its start and at its end are removed,
   * and the rest is at most 1024 characters.
   *
   * Required for a new supplier. `null` keeps the stored name of an edited supplier.
   *
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  /**
   * The URL of the website of the supplier, at most 1024 characters, for example `https://example.com/`.
   *
   * `null` keeps the stored URL of an edited supplier, and gives a new supplier an empty one.
   *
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
  return {"a_field":{"a_contact":{"post":{"post":true}},"is_active":{"post":{"post":true}},"k_business":{"delete":{"get":true},"post":{"get":true}},"k_city":{"post":{"post":true}},"k_shop_supplier":{"delete":{"get":true},"post":{"get":true,"result":true}},"text_address":{"post":{"post":true}},"text_note":{"post":{"post":true}},"text_postal":{"post":{"post":true}},"text_title":{"post":{"post":true}},"url_site":{"post":{"post":true}}}};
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
