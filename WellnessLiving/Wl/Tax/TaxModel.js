/**
 * Removes a sales tax of a business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Tax_TaxModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_tax";

  /**
   * Keys of the locations where the tax applies.
   *
   * Every key must be an active location of the business. Must not be sent together with
   * {@link Wl_Tax_TaxModel.is_location_all}. `null` to keep the locations of an existing tax.
   *
   * @post post
   * @type {?string[]}
   */
  this.a_location = null;

  /**
   * Value of the tax.
   *
   * Its meaning depends on the type of the tax, {@link Wl_Tax_TaxModel.id_tax}: a percent of the price for a percent tax.
   * Must be at least `0.001` and not greater than `1000`. `null` to keep the value of an existing tax.
   *
   * @post post
   * @type {?number}
   */
  this.f_value = null;

  /**
   * Type of the tax. One of {@link RsTaxSid} constants.
   *
   * `null` to keep the type of an existing tax.
   *
   * @post post
   * @see RsTaxSid
   * @type {?number}
   */
  this.id_tax = null;

  /**
   * `true` if the tax applies to all the locations of the business, the locations added later included.
   *
   * Must not be sent together with {@link Wl_Tax_TaxModel.a_location}. `false` or `null` if the tax applies to the locations
   * of {@link Wl_Tax_TaxModel.a_location}, or keeps the locations of an existing tax when that list is not sent either.
   *
   * @post post
   * @type {?boolean}
   */
  this.is_location_all = null;

  /**
   * Key of the business of the tax to create, to change or to remove.
   *
   * @delete get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The tax key to get information for, to change or to remove.
   *
   * `''` or `'0'` in a `POST` request to create a new tax.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_tax = "";

  /**
   * Key of the saved tax: the key of the new tax when a tax is created.
   *
   * @post result
   * @type {string}
   */
  this.k_tax_save = undefined;

  /**
   * The tax title.
   *
   * @get result
   * @type {string}
   */
  this.text_tax = undefined;

  /**
   * Name of the tax: 64 characters at most, unique among the active taxes of the business.
   *
   * `null` to keep the name of an existing tax.
   *
   * @post post
   * @type {?string}
   */
  this.text_title = null;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Tax_TaxModel);

/**
 * @inheritDoc
 */
Wl_Tax_TaxModel.prototype.config=function()
{
  return {"a_field":{"a_location":{"post":{"post":true}},"f_value":{"post":{"post":true}},"id_tax":{"post":{"post":true}},"is_location_all":{"post":{"post":true}},"k_business":{"delete":{"get":true},"post":{"get":true}},"k_tax":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_tax_save":{"post":{"result":true}},"text_tax":{"get":{"result":true}},"text_title":{"post":{"post":true}}}};
};

/**
 * @function
 * @name Wl_Tax_TaxModel.instanceGet
 * @param {string} k_tax The tax key to get information for, to change or to remove. `''` or `'0'` in a `POST` request to create a new tax.
 * @returns {Wl_Tax_TaxModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Removes a sales tax of a business.
 *
 * The tax is marked as removed, the same way as the Store settings page removes a tax: it is no longer applied to
 * the purchase options, the products and the services of the business. The other taxes of the business are not
 * changed. A tax of another business, or a tax that is already removed, is refused.
 *
 * @function
 * @name Wl_Tax_TaxModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Returns the title for the specified tax.
 *
 * Returns the human-readable display name for the given tax record. Throws if the tax
 * key is invalid or if the tax has been marked as removed.
 *
 * @function
 * @name Wl_Tax_TaxModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Creates or changes a sales tax of a business.
 *
 * A new tax is created when {@link Wl_Tax_TaxModel.k_tax} is `''` or `'0'`: then the name, the value, the type and the
 * locations are required. For an existing tax, every field that is not sent keeps its stored value. The rules are
 * the ones of the Store settings page: the name is required, 64 characters at most and unique among the active
 * taxes of the business; the value is at least `0.001` and not greater than `1000`; the locations are either
 * all the locations of the business or a list of its active locations. The other taxes of the business are not
 * changed. The key of the saved tax is returned in {@link Wl_Tax_TaxModel.k_tax_save}.
 *
 * @function
 * @name Wl_Tax_TaxModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
