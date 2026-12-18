/**
 * List of mail form modes.
 *
 * Last used ID: 5
 */
function RsMailFormSid()
{
  // Empty constructor.
}

/**
 * Form with all mail models. Means that you can manage mail, sms, postcard on the one form.
 *
 * @type {number}
 */
RsMailFormSid.ALL = 1;

/**
 * Form with mail model. Only mail form will be shown.
 *
 * @type {number}
 */
RsMailFormSid.MAIL = 2;

/**
 * Form with postcard model. Only postcard form will be shown.
 *
 * @type {number}
 */
RsMailFormSid.POSTCARD = 4;

/**
 * Form with push notification model.
 *
 * @type {number}
 */
RsMailFormSid.PUSH = 5;

/**
 * Form with sms  model. Only sms form will be shown.
 *
 * @type {number}
 */
RsMailFormSid.SMS = 3;
