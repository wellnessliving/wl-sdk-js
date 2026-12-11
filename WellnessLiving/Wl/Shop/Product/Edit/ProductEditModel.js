/**
 * Deletes a product.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Shop_Product_Edit_ProductEditModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_business,k_shop_product";

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_addon
   * @property {string} k_service The key of the appointment type.
   * @property {string} text_title The title of the appointment type, in the language of the request.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_appointment
   * @property {string} dtu_date The date and time of the appointment, in UTC.
   * @property {string} k_appointment The key of the appointment.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_automation
   * @property {string} k_automation The key of the automation.
   * @property {string} text_title The title of the automation.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_class
   * @property {string} k_class The key of the class.
   * @property {string} text_title The title of the class, in the language of the request.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_coupon
   * @property {string} k_coupon The key of the gift card.
   * @property {string} text_title The title of the gift card, in the language of the request.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_discount_code
   * @property {string} k_discount_code The key of the discount code.
   * @property {string} text_title The title of the discount code, in the language of the request.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_package
   * @property {string} k_promotion The key of the package.
   * @property {string} text_title The title of the package, in the language of the request.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_purchase_batch
   * @property {string} k_purchase_batch The key of the bulk billing batch.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_quiz
   * @property {string} k_quiz The key of the form.
   * @property {string} text_title The title of the form, in the language of the request.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_resource
   * @property {string} k_resource The key of the asset.
   * @property {string} text_title The title of the asset, in the language of the request.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_service
   * @property {string} k_service The key of the appointment type.
   * @property {string} text_title The title of the appointment type, in the language of the request.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_delete_link
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_addon} a_addon The appointment types that offered the product as an add-on. Each element:
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_appointment} a_appointment The booked appointments that held the product as an add-on. Each element:
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_automation} a_automation The automations that used the product. Each element:
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_class} a_class The classes that offered the product for a QUICK buy. Each element:
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_coupon} a_coupon The gift cards that included the product. Each element:
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_discount_code} a_discount_code The discount codes that applied to the product. Each element:
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_package} a_package The packages that included the product. Each element:
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_purchase_batch} a_purchase_batch The bulk billing batches that included the product. Each element:
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_quiz} a_quiz The forms that were required for the product. Each element:
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_resource} a_resource The assets that offered the product for a QUICK buy. Each element:
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_delete_link_a_service} a_service The appointment types that offered the product for a QUICK buy. Each element:
   */

  /**
   * The links of the deleted product that were removed together with it. A kind of links that the product did not
   * have is absent:
   *
   * @delete result
   * @type {Wl_Shop_Product_Edit_ProductEditModel_a_delete_link}
   */
  this.a_delete_link = undefined;

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_package_remove
   * @property {string} k_promotion The key of the package.
   * @property {string} text_title The title of the package, in the language of the request.
   */

  /**
   * The packages from which the product was removed because the save switched it off. Empty when the product is
   * new, stays active or no package included it. Each element:
   *
   * @post result
   * @type {Wl_Shop_Product_Edit_ProductEditModel_a_package_remove[]}
   */
  this.a_package_remove = undefined;

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_product_a_option_a_addon
   * @property {number} i_duration The time that the add-on adds to the appointment, in minutes, from 0 to 779.
   * @property {boolean} is_active Whether the add-on is offered. Not sent: `true`.
   * @property {string} k_service The key of the appointment type.
   * @property {string} m_amount The price that the add-on adds to the appointment, not negative.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_product_a_option_a_inventory
   * @property {number} i_current The number of items in stock. May be negative.
   * @property {number} i_reorder The number of items in stock at which the option is to be reordered.
   * @property {string} k_location The key of the location. `0` for the stock of a product that does not track the stock.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_product_a_option
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_product_a_option_a_addon} a_addon The appointment types that offer the option as an add-on. Not sent: the stored add-ons of the option stay. Each element:
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_product_a_option_a_inventory} a_inventory The stock of the option at the locations that the user may edit. The stock at other locations is not returned and stays as it is. Each element:
   * @property {string} f_price The price.
   * @property {string} f_price_discount The discount price. Used only when `is_discount` is set.
   * @property {string} f_weight The weight, in the unit of `id_unit`. Saved only for a product that is shipped.
   * @property {string} f_wholesale The cost.
   * @property {number} i_order The position of the option among the options. Not sent for a new option: its place in the list.
   * @property {number} id_unit The unit of the weight. One of the {@link RsShopProductUnitSid} constants. Saved only for a product that is shipped.
   * @property {boolean} is_discount Whether the option is sold at the discount price. Only a product of one option has a discount.
   * @property {string} k_shop_product_option The key of the option. An empty string for an option that is not saved yet.
   * @property {string} s_title The title of the option, in the language of the request. Required for a product of several options.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_product_a_staff_rate
   * @property {string} k_staff_pay The key of the pay rate.
   * @property {string} uid_staff The key of the user of the staff member.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_product_a_tag
   * @property {boolean} is_primary Whether the category is the primary one.
   * @property {string} k_tag The key of the revenue category.
   */

  /**
   * @typedef {{}} Wl_Shop_Product_Edit_ProductEditModel_a_product
   * @property {string[]} a_group_only The keys of the member groups whose clients may buy the product when `id_restriction` is {@link Wl_Shop_Product_PurchaseRestrictionSid}.
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_product_a_option} a_option The options of the product, in the order of `i_order`. A product of one option has one. A sent list is the full list of the options: a saved option that is left out is removed, and an option without `k_shop_product_option` is created. Each element:
   * @property {string[]} a_quick_buy_class The keys of the classes that offer the product for a QUICK buy.
   * @property {string[]} a_quick_buy_service The keys of the appointment types that offer the product for a QUICK buy.
   * @property {string[]} a_shop_category The keys of the categories of the store of the product.
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_product_a_staff_rate} a_staff_rate The commissions of the active staff members for the sales of the product. Each element:
   * @property {Wl_Shop_Product_Edit_ProductEditModel_a_product_a_tag} a_tag The revenue categories of the product. Each element:
   * @property {string[]} a_tax The keys of the taxes of the product. A new product has the taxes of the business that have a rate when the business charges taxes on products.
   * @property {string[]} a_type_only The keys of the client types whose clients may buy the product when `id_restriction` is {@link Wl_Shop_Product_PurchaseRestrictionSid}.
   * @property {boolean} hide_application Whether the product is hidden in the application. Only an administrator may change it.
   * @property {?number} id_restriction Who may buy the product. One of the {@link Wl_Shop_Product_PurchaseRestrictionSid} constants.
   * @property {boolean} is_active Whether the product is active. A product that is switched off is removed from all the packages.
   * @property {boolean} is_component Whether the product may be a component of a package only.
   * @property {boolean} is_inventory Whether the stock of the product is tracked.
   * @property {boolean} is_multiple Whether the product has several options.
   * @property {boolean} is_online_sell Whether the product is sold online.
   * @property {boolean} is_quick_buy Whether the product is offered for a QUICK buy.
   * @property {boolean} is_ship Whether the product is shipped.
   * @property {boolean} is_track Whether the purchased quantity of the product is shown on the profile of a client. May be changed only when the business shows the purchased quantity of products.
   * @property {string} k_shop_supplier The key of the supplier of the product. An empty string for none.
   * @property {string} s_barcode The barcode, unique in the business, at most 15 characters.
   * @property {string} s_description The description, in the language of the request. Only staff who may create products may change it.
   * @property {string} s_manufacture The manufacturer, at most 255 bytes.
   * @property {string} s_sku The SKU, at most 255 bytes.
   * @property {string} s_title The title, in the language of the request, from 3 to 100 characters. Only staff who may create products may change it.
   */

  /**
   * The product.
   *
   * `get()` returns all the keys. `post()` takes the same keys, and every
   * key may be left out: a key that is not sent keeps the stored value of an edited product, and takes the value
   * that `get()` returns for a new product. So the result of `get()` may
   * be sent back with the changed keys only. A value that the user may not change is refused only when it differs
   * from the stored one.
   *
   * @get result
   * @post post
   * @type {Wl_Shop_Product_Edit_ProductEditModel_a_product}
   */
  this.a_product = undefined;

  /**
   * The key of the business of the product.
   *
   * @delete get
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The key of the product.
   *
   * `null` for `get()` returns the values of a new product, and for
   * `post()` creates a new product. `delete()` requires the key.
   *
   * @delete get
   * @get get
   * @post get
   * @type {?string}
   */
  this.k_shop_product = null;

  /**
   * The key of the saved product: the key of the new product when a product is created.
   *
   * @post result
   * @type {string}
   */
  this.k_shop_product_save = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Shop_Product_Edit_ProductEditModel);

/**
 * @inheritDoc
 */
Wl_Shop_Product_Edit_ProductEditModel.prototype.config=function()
{
  return {"a_field":{"a_delete_link":{"delete":{"result":true}},"a_package_remove":{"post":{"result":true}},"a_product":{"get":{"result":true},"post":{"post":true}},"k_business":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_shop_product":{"delete":{"get":true},"get":{"get":true},"post":{"get":true}},"k_shop_product_save":{"post":{"result":true}}}};
};

/**
 * @function
 * @name Wl_Shop_Product_Edit_ProductEditModel.instanceGet
 * @param {string} k_business The key of the business of the product.
 * @param {?string} k_shop_product The key of the product. `null` for `get()` returns the values of a new product, and for `post()` creates a new product. `delete()` requires the key.
 * @returns {Wl_Shop_Product_Edit_ProductEditModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Deletes a product.
 *
 * Deletes a product of the business that was never sold, together with its options and its links to packages,
 * gift cards, discount codes, add-ons, QUICK buy, forms, automations and bulk billing batches. Returns the removed
 * links in the field `a_delete_link`. The delete cannot be undone.
 *
 * @function
 * @name Wl_Shop_Product_Edit_ProductEditModel.delete
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.delete()
 */

/**
 * Returns a product.
 *
 * Returns the product in the field `a_product`, or the values of a new product when no product key is sent. The
 * stock is returned for the locations that the user may edit.
 *
 * @function
 * @name Wl_Shop_Product_Edit_ProductEditModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Creates or edits a product.
 *
 * Creates a new product of the business when no product key is sent, and edits the product otherwise. An edit
 * changes only the keys of `a_product` that are sent and keeps the stored values of the others. The checks are
 * the ones of the page of a product. Returns the key of the saved product in the field `k_shop_product_save`, and
 * the packages from which a switched off product was removed in the field `a_package_remove`.
 *
 * @function
 * @name Wl_Shop_Product_Edit_ProductEditModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
