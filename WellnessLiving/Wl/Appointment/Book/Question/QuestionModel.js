/**
 * Retrieves questions for the current service.
 *
 * @augments WlSdk_ModelAbstract
 * @constructor
 */
function Wl_Appointment_Book_Question_QuestionModel()
{
  WlSdk_ModelAbstract.apply(this);

  /**
   * @inheritDoc
   */
  this._s_key = "k_service";

  /**
   * The list of answers for questions
   *
   * * Key is a question hash from {@link Wl_Appointment_Book_Question_QuestionModel.a_question}.
   * * Value is the answer text for that question.
   *
   * @post post
   * @type {string[]}
   */
  this.a_answer = undefined;

  /**
   * @typedef {{}} Wl_Appointment_Book_Question_QuestionModel_a_question
   * @property {boolean} has_answer `true` if the current appointment already has a non-empty answer for this question, `false` otherwise.
   * @property {number} i_size Number of text rows for the answer input. Values greater than 1 indicate a multi-line answer.
   * @property {boolean} is_multiple `true` if `i_size` is greater than 1, `false` otherwise.
   * @property {string} s_key SHA1 hash of the question text, used as a unique identifier for the question.
   * @property {string} s_question Question text.
   */

  /**
   * A list of questions for the service. Each element contains:
   *
   * @get result
   * @type {Wl_Appointment_Book_Question_QuestionModel_a_question[]}
   */
  this.a_question = undefined;

  /**
   * Appointment key used to load or save question answers.
   *
   * Optional for question loading.
   * When provided, access is validated and `has_answer` is calculated from stored appointment answers.
   *
   * Required for answer saving.
   * Identifies the appointment where answers are saved after access validation.
   *
   * @get get
   * @post get
   * @type {string}
   */
  this.k_appointment = "";

  /**
   * The service key used for retrieving questions.
   *
   * @get get
   * @type {string}
   */
  this.k_service = "";

  /**
   * The bundle the service is booked from. While the bundle asks its own questions, they are returned in place of the
   * questions of the service: the client answers them once for the booking.
   *
   * Optional. It is used together with {@link Wl_Appointment_Book_Question_QuestionModel.k_service}, which gives the business of the bundle.
   *
   * @get get
   * @type {string}
   */
  this.k_service_bundle = "";

  this.changeInit();
}

WlSdk_ModelAbstract.extend(Wl_Appointment_Book_Question_QuestionModel);

/**
 * @inheritDoc
 */
Wl_Appointment_Book_Question_QuestionModel.prototype.config=function()
{
  return {"a_field":{"a_answer":{"post":{"post":true}},"a_question":{"get":{"result":true}},"k_appointment":{"get":{"get":true},"post":{"get":true}},"k_service":{"get":{"get":true}},"k_service_bundle":{"get":{"get":true}}}};
};

/**
 * @function
 * @name Wl_Appointment_Book_Question_QuestionModel.instanceGet
 * @param {string} k_service The service key used for retrieving questions.
 * @returns {Wl_Appointment_Book_Question_QuestionModel}
 * @see WlSdk_ModelAbstract.instanceGet()
 */

/**
 * Retrieves questions for the current service.
 *
 * Returns the list of intake questions defined for the specified service that the client must
 * answer before completing an appointment booking. Each question includes its text, a stable
 * hash key for matching answers, and input size metadata.
 *
 * @function
 * @name Wl_Appointment_Book_Question_QuestionModel.get
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.get()
 */

/**
 * Saves answers for an existing appointment.
 *
 * Matches submitted answers to the service's questions by hash key, and saves them to the specified appointment.
 *
 * @function
 * @name Wl_Appointment_Book_Question_QuestionModel.post
 * @returns {WlSdk_Deferred_Promise}
 * @see WlSdk_ModelAbstract.post()
 */
