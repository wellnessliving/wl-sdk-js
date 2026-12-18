/**
 * Gets the settings of one tuition plan of the business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Tuition_TuitionPlanModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Tuition_TuitionPlanModel_a_event
   * @property {string} k_class Key of the event.
   * @property {string} text_title Title of the event. Empty if the event is not found in the business.
   */

  /**
   * Events of the plan.
   *
   * One element per event of the plan, in the order the tuition service gives them:
   *
   * @get result
   * @type {Wl_Tuition_TuitionPlanModel_a_event[]}
   */
  this.a_event = undefined;

  /**
   * Dates when the installments of the plan are due, in the form the tuition service gives them.
   *
   * Empty if the plan has no schedule of installments.
   *
   * @get result
   * @type {string[]}
   */
  this.a_installment_due_date = undefined;

  /**
   * @typedef {{}} Wl_Tuition_TuitionPlanModel_a_membership
   * @property {string} k_class Key of the event.
   * @property {string} k_promotion Key of the purchase option.
   * @property {string} text_title Title of the purchase option. Empty if the purchase option is not found in the business.
   */

  /**
   * Purchase options that give access to the events of the plan.
   *
   * One element per pair of an event and a purchase option:
   *
   * @get result
   * @type {Wl_Tuition_TuitionPlanModel_a_membership[]}
   */
  this.a_membership = undefined;

  /**
   * Taxes of the registration fee of the plan, as the tuition service gives them.
   *
   * Each element is the key of a tax.
   *
   * @get result
   * @type {string[]}
   */
  this.a_registration_fee_tax_key = undefined;

  /**
   * Number of the clients enrolled to the plan.
   *
   * @get result
   * @type {number}
   */
  this.i_client_count = undefined;

  /**
   * Number of the units between two installments of the plan.
   *
   * `null` if the plan has no schedule of installments.
   *
   * @get result
   * @type {?number}
   */
  this.i_installment_repeat_interval = null;

  /**
   * Status of the plan.
   *
   * One of {@link Wl_Tuition_TuitionPlanStatusEnum} values. `UNDEFINED` if the tuition service gives a status unknown here.
   *
   * @get result
   * @see Wl_Tuition_TuitionPlanStatusEnum
   * @type {number}
   */
  this.id_status = undefined;

  /**
   * Key of the business of the plan.
   *
   * @get get
   * @type {string}
   */
  this.k_business = "";

  /**
   * Value of the discount of the plan.
   *
   * `null` if the plan has no discount.
   *
   * @get result
   * @type {?string}
   */
  this.m_discount_value = null;

  /**
   * Largest registration fee of one family.
   *
   * `null` if the registration fee of a family is not limited.
   *
   * @get result
   * @type {?string}
   */
  this.m_registration_fee_family_cap_amount = null;

  /**
   * Registration fee of one participant.
   *
   * `null` if the plan has no registration fee.
   *
   * @get result
   * @type {?string}
   */
  this.m_registration_fee_per_participant = null;

  /**
   * Value of the reduction of the registration fee.
   *
   * `null` if the registration fee is not reduced.
   *
   * @get result
   * @type {?string}
   */
  this.m_registration_fee_reduction_value = null;

  /**
   * Billing model of the plan, as the tuition service gives it. For example, `membership` or `installment`.
   *
   * @get result
   * @type {string}
   */
  this.s_billing_model = undefined;

  /**
   * What the discount of the plan is based on, as the tuition service gives it.
   *
   * `null` if the plan has no discount.
   *
   * @get result
   * @type {?string}
   */
  this.s_discount_basis = null;

  /**
   * Structure of the discount of the plan, as the tuition service gives it.
   *
   * `null` if the plan has no discount.
   *
   * @get result
   * @type {?string}
   */
  this.s_discount_structure = null;

  /**
   * Type of the discount of the plan, as the tuition service gives it.
   *
   * `null` if the plan has no discount.
   *
   * @get result
   * @type {?string}
   */
  this.s_discount_type = null;

  /**
   * Unit of the interval between two installments of the plan, as the tuition service gives it.
   *
   * `null` if the plan has no schedule of installments.
   *
   * @get result
   * @type {?string}
   */
  this.s_installment_repeat_unit = null;

  /**
   * When the purchase options of the plan end, as the tuition service gives it.
   *
   * `null` if the tuition service gives no value.
   *
   * @get result
   * @type {?string}
   */
  this.s_membership_end_by = null;

  /**
   * Method of the proration of the plan, as the tuition service gives it.
   *
   * `null` if the tuition service gives no value.
   *
   * @get result
   * @type {?string}
   */
  this.s_proration_method = null;

  /**
   * When the registration fee is collected, as the tuition service gives it.
   *
   * `null` if the tuition service gives no value.
   *
   * @get result
   * @type {?string}
   */
  this.s_registration_fee_collection_trigger = null;

  /**
   * Type of the reduction of the registration fee, as the tuition service gives it.
   *
   * `null` if the registration fee is not reduced.
   *
   * @get result
   * @type {?string}
   */
  this.s_registration_fee_reduction_type = null;

  /**
   * Key of the plan in the tuition service.
   *
   * @get get
   * @type {string}
   */
  this.s_tuition_id = "";

  /**
   * Date of the first installment of the plan, in the form the tuition service gives it.
   *
   * `null` if the plan has no schedule of installments.
   *
   * @get result
   * @type {?string}
   */
  this.text_installment_first_payment_date = null;

  /**
   * Date when the plan ends, in the form the tuition service gives it.
   *
   * `null` if the tuition service gives no date.
   *
   * @get result
   * @type {?string}
   */
  this.text_plan_end_date = null;

  /**
   * Date when the plan starts, in the form the tuition service gives it.
   *
   * `null` if the tuition service gives no date.
   *
   * @get result
   * @type {?string}
   */
  this.text_plan_start_date = null;

  /**
   * Title of the plan.
   *
   * Empty if the plan has no title.
   *
   * @get result
   * @type {string}
   */
  this.text_title = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Tuition_TuitionPlanModel);

/**
 * @inheritDoc
 */
Wl_Tuition_TuitionPlanModel.prototype.config=function()
{
  return {"a_field":{"a_event":{"get":{"result":true}},"a_installment_due_date":{"get":{"result":true}},"a_membership":{"get":{"result":true}},"a_registration_fee_tax_key":{"get":{"result":true}},"i_client_count":{"get":{"result":true}},"i_installment_repeat_interval":{"get":{"result":true}},"id_status":{"get":{"result":true}},"k_business":{"get":{"get":true}},"m_discount_value":{"get":{"result":true}},"m_registration_fee_family_cap_amount":{"get":{"result":true}},"m_registration_fee_per_participant":{"get":{"result":true}},"m_registration_fee_reduction_value":{"get":{"result":true}},"s_billing_model":{"get":{"result":true}},"s_discount_basis":{"get":{"result":true}},"s_discount_structure":{"get":{"result":true}},"s_discount_type":{"get":{"result":true}},"s_installment_repeat_unit":{"get":{"result":true}},"s_membership_end_by":{"get":{"result":true}},"s_proration_method":{"get":{"result":true}},"s_registration_fee_collection_trigger":{"get":{"result":true}},"s_registration_fee_reduction_type":{"get":{"result":true}},"s_tuition_id":{"get":{"get":true}},"text_installment_first_payment_date":{"get":{"result":true}},"text_plan_end_date":{"get":{"result":true}},"text_plan_start_date":{"get":{"result":true}},"text_title":{"get":{"result":true}}}};
};

/**
 * Gets the settings of one tuition plan of the business.
 *
 * Checks the access of the current user and that the plan belongs to the business, then reads the plan from the
 * tuition service. The titles of the events and of the purchase options come from the business.
 *
 * @function
 * @name Wl_Tuition_TuitionPlanModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */
