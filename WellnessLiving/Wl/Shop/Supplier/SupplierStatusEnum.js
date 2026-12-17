/**
 * The filter of the suppliers of a business by their status, as the list of suppliers takes it
 * ({@link Wl_Shop_Supplier_SupplierListModel.id_status}).
 *
 * Last used ID: 3.
 */
function Wl_Shop_Supplier_SupplierStatusEnum()
{
  // Empty constructor.
}

/**
 * Only the active suppliers.
 *
 * @type {number}
 */
Wl_Shop_Supplier_SupplierStatusEnum.ACTIVE = 2;

/**
 * Every supplier, the active and the inactive ones. It is the value that a request which sends no status means.
 *
 * @type {number}
 */
Wl_Shop_Supplier_SupplierStatusEnum.ALL = 1;

/**
 * Only the inactive suppliers.
 *
 * @type {number}
 */
Wl_Shop_Supplier_SupplierStatusEnum.INACTIVE = 3;
