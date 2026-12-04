/**
 * Gets the lead creation settings and the lead fields of a business.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Lead_LeadPageModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Lead_LeadPageModel_a_lead_field
   * @property {string} html_title Title of the field. Set in the answer of the GET; the POST ignores it.
   * @property {number} i_sort Field position on the lead page.
   * @property {boolean} is_active `true` if the field is active and should be displayed on the lead form, `false` otherwise.
   * @property {boolean} is_require `true` if the field is required, `false` otherwise.
   * @property {string} k_field Field key.
   */

  /**
   * List of lead fields: the profile fields of the form of a new lead.
   *
   * The GET returns all of them. The POST saves the rows that are sent; an empty list leaves the lead fields
   * unchanged. Saving the lead fields needs the privilege to manage the lead sources and the Advanced plan or higher.
   * Every element has the following keys:
   *
   * @get result
   * @post post
   * @type {Wl_Lead_LeadPageModel_a_lead_field[]}
   */
  this.a_lead_field = undefined;

  /**
   * @typedef {{}} Wl_Lead_LeadPageModel_a_lead_source
   * @property {number} i_sort Sorting order. A positive number.
   * @property {?number} id_lead_source System-defined Lead Source ID. One of the {@link Wl_Mode_ModeSid} constants. `null` if it is a custom Lead Source.
   * @property {string} k_lead_source Key of the lead source. Empty for a new lead source.
   * @property {?string} k_skin Key of the skin of the lead capture widget. Required for a new lead source whose `id_lead_source` is {@link Wl_Mode_ModeSid}. Empty or `null` for other lead sources.
   * @property {string} s_id Identifier of the row on the client side. An error of the row names the field `[s_id]-text_title`.
   * @property {string} text_title Name of a custom Lead Source. Empty for a system-defined Lead Source, which can not be renamed.
   */

  /**
   * List of Lead Sources.
   *
   * The POST saves them only when Marketing Suite is active for the business, and skips them otherwise. Saving them
   * needs the privilege to manage the lead sources.
   *
   * @post post
   * @type {Wl_Lead_LeadPageModel_a_lead_source[]}
   */
  this.a_lead_source = undefined;

  /**
   * Business key, taken by the POST from the request body.
   *
   * The GET takes the business from {@link Wl_Lead_LeadPageModel.k_business_get} instead.
   *
   * @post post
   * @type {string}
   */
  this.k_business = "";

  /**
   * Business key, taken by the GET from the URL.
   *
   * The POST takes the business from {@link Wl_Lead_LeadPageModel.k_business} instead.
   *
   * @get get
   * @type {string}
   */
  this.k_business_get = "";

  /**
   * @typedef {{}} Wl_Lead_LeadPageModel_o_lead_setting_A
   * @property {boolean} is_promotion `true` if a promotion is associated with the lead settings, `false` otherwise.
   * @property {boolean} is_welcome_email `true` if a welcome email should be sent after a new lead submits the form, `false` otherwise.
   * @property {?string} k_promotion Promotion key associated with the widget that can be given to the registered user. `null` when no promotion is associated.
   */

  /**
   * Settings for added leads.
   *
   * The GET always returns them: the default ones when the business has not saved them yet (the welcome email is
   * sent and no promotion is given). The POST saves them when they are sent; `null` (not sent) leaves them
   * unchanged. Saving them needs the privilege to manage the lead creation settings and the Advanced plan or higher.
   *
   * @get result
   * @post post
   * @type {Wl_Lead_LeadPageModel_o_lead_setting_A|*[]|?*}
   */
  this.o_lead_setting = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Lead_LeadPageModel);

/**
 * @inheritDoc
 */
Wl_Lead_LeadPageModel.prototype.config=function()
{
  return {"a_field":{"a_lead_field":{"get":{"result":true},"post":{"post":true}},"a_lead_source":{"post":{"post":true}},"k_business":{"post":{"post":true}},"k_business_get":{"get":{"get":true}},"o_lead_setting":{"get":{"result":true},"post":{"post":true}}}};
};

/**
 * Gets the lead creation settings and the lead fields of a business.
 *
 * Returns the settings applied to a new lead (the welcome email and the promotion given to the lead) and the
 * profile fields of the form of a new lead, with their order and whether they are active and required. The values
 * are returned only for a business on the Advanced plan or higher, the same as the POST saves them. The business
 * is taken from {@link Wl_Lead_LeadPageModel.k_business_get}.
 *
 * @function
 * @name Wl_Lead_LeadPageModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves the lead creation settings, the lead fields and the lead sources of a business.
 *
 * Saves only the parts that are sent; each part needs its own privilege of the Leads section. The lead creation
 * settings and the lead fields need the Advanced plan or higher: a request with them for a business below it is
 * refused, and nothing of the request is saved. The lead sources are saved only when Marketing Suite is active for
 * the business, and are skipped otherwise.
 *
 * @function
 * @name Wl_Lead_LeadPageModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
