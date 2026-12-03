/**
 * Adds an entry to Edit Log.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Log_Service_LogServiceElementModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Log_Service_LogServiceElementModel_a_field_a_label
   * @property {{}} a_title_translation Translations of the word, as `a_title_translation` of the request describes them.
   * @property {string} text_label The word in English, 1 to 255 characters.
   */

  /**
   * @typedef {{}} Wl_Log_Service_LogServiceElementModel_a_field
   * @property {Wl_Log_Service_LogServiceElementModel_a_field_a_label} a_label The words that the values of the field are shown by. The key is the key of a word: lowercase Latin letters, digits and underscores, begins with a letter, 64 characters at most. The value is:  The words are stored for the field and merged by the key: a word is added or overwritten, and never removed. The keys that a type takes: `on` and `off` for {@link Wl_Log_Service_LogServiceTypeEnum} ("On" and "Off" without them), `empty` for {@link Wl_Log_Service_LogServiceTypeEnum} (the text of an empty list, nothing without it), and any key for {@link Wl_Log_Service_LogServiceTypeEnum}, one for each option; the other types take none.
   * @property {{}} a_title_translation Translations of the title of the field, as `a_title_translation` of the request describes them.
   * @property {number} id_type Type of the value of the field. One of {@link Wl_Log_Service_LogServiceTypeEnum} cases.
   * @property {string} s_field Name of the field: lowercase Latin letters, digits and underscores, begins with a letter, 64 characters at most.
   * @property {string} text_field Title of the field in English.
   */

  /**
   * The fields that the entry uses.
   *
   * A field is described once for the log class: a name that is new is added after the existing ones, and for a name
   * that exists the title and the translations are overwritten. The type of a field never changes. A field is one
   * structure:
   *
   * @post post
   * @type {Wl_Log_Service_LogServiceElementModel_a_field[]}
   */
  this.a_field = undefined;

  /**
   * Translations of the title of the entry.
   *
   * The key is the sid of a language, the two letters of its code in lower case, for example `ru`; the value is the
   * title in that language. A reader sees the title in the language of their account where it is given, and in
   * English otherwise.
   *
   * @post post
   * @type {{}}
   */
  this.a_title_translation = null;

  /**
   * The new values of the fields after the change: the key is the name of a field, the value fits the type of the
   * field. A field that has no value is left out. Empty for a deleted entity.
   *
   * @post post
   * @type {{}}
   */
  this.a_value_new = null;

  /**
   * The old values of the fields before the change: the key is the name of a field, the value fits the type of the
   * field. A field that had no value is left out. Empty for a created entity.
   *
   * @post post
   * @type {{}}
   */
  this.a_value_old = null;

  /**
   * CID of the log class of the entity. It is the CID of a subclass of {@link Wl_Log_Service_LogServiceAbstract}.
   *
   * @post post
   * @see Wl_Log_Service_LogServiceAbstract
   * @type {number}
   */
  this.cid_log = 0;

  /**
   * The source of the change, one of {@link Wl_Mode_ModeSid} cases: the Source column of Edit Log shows it.
   *
   * `0` (the default): {@link Wl_Mode_ModeSid} for a change of a user, {@link Wl_Mode_ModeSid} for a change without an
   * actor.
   *
   * @post post
   * @see Wl_Mode_ModeSid
   * @type {?number}
   */
  this.id_mode = null;

  /**
   * The IP address, IPv4 or IPv6, of the person who made the change: the IP column of Edit Log shows it.
   *
   * Empty (the default): the address of the server that sends the request.
   *
   * @post post
   * @type {string}
   */
  this.ip_actor = "";

  /**
   * Key of the business whose entity has changed.
   *
   * @post post
   * @type {string}
   */
  this.k_business = "";

  /**
   * Title of the entry in English.
   *
   * @post post
   * @type {string}
   */
  this.text_title = "";

  /**
   * Key of the user who made the change: a staff member, a client or anybody else. Empty for a change that the system made.
   *
   * @post post
   * @type {string}
   */
  this.uid_actor = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Log_Service_LogServiceElementModel);

/**
 * @inheritDoc
 */
Wl_Log_Service_LogServiceElementModel.prototype.config=function()
{
  return {"a_field":{"a_field":{"post":{"post":true}},"a_title_translation":{"post":{"post":true}},"a_value_new":{"post":{"post":true}},"a_value_old":{"post":{"post":true}},"cid_log":{"post":{"post":true}},"id_mode":{"post":{"post":true}},"ip_actor":{"post":{"post":true}},"k_business":{"post":{"post":true}},"text_title":{"post":{"post":true}},"uid_actor":{"post":{"post":true}}}};
};

/**
 * Adds an entry to Edit Log.
 *
 * Adds an entry of Edit Log about a change of an entity of a microservice: the title, the old and the new values of
 * the fields. The fields that the entry uses are described in the request and are stored for the log class.
 * This is a restricted functionality, available to the applications of the microservices only.
 *
 * @function
 * @name Wl_Log_Service_LogServiceElementModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
