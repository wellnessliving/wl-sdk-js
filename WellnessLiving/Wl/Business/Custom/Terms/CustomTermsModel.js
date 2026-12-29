/**
 * Returns the current words of every term slot of {@link Wl_Business_Custom_Terms_CustomTermsModel.k_business}.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Business_Custom_Terms_CustomTermsModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @typedef {{}} Wl_Business_Custom_Terms_CustomTermsModel_a_rule
   * @property {boolean} has_article Whether the rule matches the indefinite article ("a" or "an") before the word and replaces it too.
   * @property {boolean} has_end Whether the rule matches only if the word is the last in the text or is followed by a punctuation mark or a tag, not by another word.
   * @property {boolean} has_vowel_sound Whether `text_title` starts with a vowel sound, so the article before it is "an", not "a". Makes sense only if `has_article` is `true`.
   * @property {number} id_term The term the rule belongs to. One of {@link Wl_Business_Custom_Terms_CustomTermSid} constants. The rules of different terms are mixed in one list, so this is how a client tells them apart.
   * @property {boolean} is_plural `true` if the rule replaces the word with the plural form of the term ("patients"), `false` if with the singular ("patient").
   * @property {string} text_lower Replacement for the word found in lowercase ("patient").
   * @property {string} text_search The word to search for, in lowercase. The letter case of the text is ignored when searching. It may consist of several words separated by spaces ("med spa").
   * @property {string} text_title Replacement for the word found with a capital letter ("Patient"). For a word found in capitals use this text in capitals.
   */

  /**
   * Replacement rules that turn the default words of the system into the terms the business has chosen.
   *
   * A business may call its clients "patients" or its classes "sessions". WellnessLiving pages do it by replacing the
   * default words in every English text they show. A page of another application (a widget, a mobile application)
   * shows its own texts, so it applies the same rules to them to keep the wording consistent with the pages of the
   * business. This is what these rules are for.
   *
   * The rules are ready to use: they are built for the terms the business has chosen, with the singular, the plural
   * and the article of every word, so the client does not need {@link Wl_Business_Custom_Terms_CustomTermsModel.a_term_option} to apply them.
   *
   * A business that chose no words of its own, or does not use them now, has rules too: the texts say "belt" and
   * "rank", and the default word of the system for them is "Level". The list is empty if custom terms are not available
   * for the business, if the business does not exist, or if its word is "Belt" and every other term is the system
   * default: then there is nothing to replace and the texts are shown as they are.
   *
   * How to apply the rules to a text:
   * - The terms are English words, so apply the rules only to texts in English. Never apply them to a translation
   *   into another language.
   * - Apply them to the text of the interface only: to a label, a hint, a message. Never apply them to the data
   *   that a person typed in (a name, a description, a comment): "Client" in the name of a class must stay.
   * - Go through the text once, from its beginning to its end. At every place find the first rule of the list that
   *   matches there: the order of the rules is their priority, a more specific rule ("a business") goes before a
   *   general one ("business"). Put the replacement into the result and continue after the found word: the
   *   replacement is never searched by the rules again, so "client" -> "patient" does not turn into anything else.
   * - Do not look into HTML tags (`<b class="client">`) and into placeholders in square brackets (`[client]`): they
   *   are left as they are. Apply the rules to the text before the values of the placeholders are substituted.
   * - A word is found in any letter case and only as a whole word: "client" is found in "Clients" by the rule of the
   *   plural, but never in "clientele". A character of a word is a letter, a digit or an underscore. A space of
   *   `text_search` matches any run of whitespace.
   * - The replacement takes the letter case of the found word: a word in capitals (two letters or more) gets
   *   `text_title` in capitals, a word that starts with a capital letter gets `text_title`, any other word gets
   *   `text_lower`.
   * - A rule with `has_article` also matches the indefinite article "a" or "an" before the word and replaces it:
   *   with "an" if `has_vowel_sound` is `true` and with "a" otherwise, in the letter case of the found article
   *   ("A client" -> "A patient", "A CLIENT" -> "A PATIENT"; for a term that starts with a vowel sound the article
   *   becomes "an", "a client" -> "an advisor").
   * - A rule with `has_end` matches only if no other word follows it: "View all staff" is replaced, "All staff
   *   reports" is not. Another word is a letter, a digit, an underscore or a hyphen after the whitespace.
   * - The texts that must not be changed are marked in the system with the part `no-term` of the context of the
   *   message (`Business account|no-term;Wl.Business.Account`). If your texts have such a mark, leave them as they
   *   are.
   *
   * The rules depend on the terms of the business, which the business may change at any moment. Do not copy them
   * into the code of the client: request them for the business and keep them for a short time only.
   *
   *
   *
   * Rules are in order of priority. Each rule has the following structure:
   *
   * @get result
   * @type {Wl_Business_Custom_Terms_CustomTermsModel_a_rule[]}
   */
  this.a_rule = undefined;

  /**
   * @typedef {{}} Wl_Business_Custom_Terms_CustomTermsModel_a_term_option
   * @property {number} id_term Term. One of {@link Wl_Business_Custom_Terms_CustomTermSid} constants.
   * @property {?number} id_term_option Selected option of the list. Sid class depends on `id_term` (e.g. for {@link Wl_Business_Custom_Terms_CustomTermSid}, this is one of {@link Wl_Business_Custom_Terms_ClientTermOptionSid} constants).
   */

  /**
   * Current value of every term slot whose word is a word of the list of the term. Returned by
   * `get()`, posted to `post()` to save.
   *
   * A term whose word is typed by a person has no entry here: its word is in {@link Wl_Business_Custom_Terms_CustomTermsModel.a_term_word}.
   * While the business does not use its own words, every term has the word of WellnessLiving.
   *
   * @get result
   * @post post
   * @type {Wl_Business_Custom_Terms_CustomTermsModel_a_term_option[]}
   */
  this.a_term_option = undefined;

  /**
   * @typedef {{}} Wl_Business_Custom_Terms_CustomTermsModel_a_term_word
   * @property {number} id_term Term. One of {@link Wl_Business_Custom_Terms_CustomTermSid} constants.
   * @property {string} s_language The language of the word: `en`. Only English words are accepted now. Required in a save: an entry without its language is refused, not taken for English.
   * @property {?string} text_article The indefinite article of the word: `a` or `an`. Empty for {@link Wl_Business_Custom_Terms_CustomTermSid}, which has no article; a save ignores it there.
   * @property {?string} text_plural The plural of the word ("Athletes"). Empty for {@link Wl_Business_Custom_Terms_CustomTermSid}, which has no plural; a save ignores it there.
   * @property {string} text_singular The singular of the word ("Athlete"). 1 to 50 characters: letters, spaces, hyphens and apostrophes; the spaces at both ends are removed. A word of the list of the term, in any case, is saved as that word of the list, with its own plural and article.
   */

  /**
   * The words of the terms with their forms: one entry per term and language whose word differs from the word of
   * WellnessLiving, a word of the list or a word typed by a person. Returned by `get()`, posted
   * to `post()` to save.
   *
   * Empty while the business does not use its own words.
   *
   * @get result
   * @post post
   * @type {Wl_Business_Custom_Terms_CustomTermsModel_a_term_word[]}
   */
  this.a_term_word = undefined;

  /**
   * Business key.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_business = "";

  /**
   * The version of the words in use. It changes whenever a word in use changes, so a client can tell whether the
   * words it keeps are still current.
   *
   * @get result
   * @type {string}
   */
  this.s_version = undefined;

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Business_Custom_Terms_CustomTermsModel);

/**
 * @inheritDoc
 */
Wl_Business_Custom_Terms_CustomTermsModel.prototype.config=function()
{
  return {"a_field":{"a_rule":{"get":{"result":true}},"a_term_option":{"get":{"result":true},"post":{"post":true}},"a_term_word":{"get":{"result":true},"post":{"post":true}},"k_business":{"get":{"get":true},"post":{"get":true}},"s_version":{"get":{"result":true}}}};
};

/**
 * Returns the current words of every term slot of {@link Wl_Business_Custom_Terms_CustomTermsModel.k_business}.
 *
 * No access check - the terms a business picked (e.g. "Session" instead of "Class") are not sensitive, and
 * public-facing pages (the booking widget, for example) need them to render their own wording for a client
 * who is not signed in.
 *
 * Also returns {@link Wl_Business_Custom_Terms_CustomTermsModel.a_rule}, the ready rules that apply the terms to the English texts of a
 * client of the API, and {@link Wl_Business_Custom_Terms_CustomTermsModel.s_version}, the version of the words. The rules are as public as
 * the terms they are built from.
 *
 * While the business does not use its own words (it has not set them up or has turned them off), every term has
 * the word of WellnessLiving, {@link Wl_Business_Custom_Terms_CustomTermsModel.a_term_word} is empty, and the only rules are those of Level:
 * the messages say "Belts", and WellnessLiving's word is "Levels". While the feature is off for the business, there
 * are no rules.
 *
 * @function
 * @name Wl_Business_Custom_Terms_CustomTermsModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves {@link Wl_Business_Custom_Terms_CustomTermsModel.a_term_option} and {@link Wl_Business_Custom_Terms_CustomTermsModel.a_term_word} as the custom terms of
 * {@link Wl_Business_Custom_Terms_CustomTermsModel.k_business}, and puts the words in use.
 *
 * A save may post only some of the slots: the slots that are not posted keep their current words. A slot is posted
 * once, in one of the two fields; a slot posted in both is accepted only with the same word. A new word typed by a
 * person needs its plural; its article, if not given, is suggested by the first letter. The word of
 * {@link Wl_Business_Custom_Terms_CustomTermSid} has no plural and no article: they are ignored for it. A posted word that is
 * the word saved before keeps the plural and the article that are not posted. A word of the list of a term, posted
 * in {@link Wl_Business_Custom_Terms_CustomTermsModel.a_term_word}, is that word of the list, with its own plural and article.
 *
 * Each posted slot is checked against the other posted slots and against the current terms of the business (the
 * saved words, and the platform words of the slots that were never saved): two terms may not share a word,
 * compared without the case, except Appointment and Class, Staff and Instructor, and the "Enroll now" button with
 * any term.
 *
 * @function
 * @name Wl_Business_Custom_Terms_CustomTermsModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
