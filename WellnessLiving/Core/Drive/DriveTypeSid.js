/**
 * List of image types.
 */
function Core_Drive_DriveTypeSid()
{
  // Empty constructor.
}

/**
 * Bmp image.
 *
 * @type {number}
 */
Core_Drive_DriveTypeSid.BMP = 4;

/**
 * Gif image.
 *
 * @type {number}
 */
Core_Drive_DriveTypeSid.GIF = 1;

/**
 * Jpeg image.
 *
 * @type {number}
 */
Core_Drive_DriveTypeSid.JPEG = 2;

/**
 * Png image.
 *
 * @type {number}
 */
Core_Drive_DriveTypeSid.PNG = 3;

/**
 * Svg image.
 *
 * A file of this type is stored only when a save asks for it by the parameter `can_svg_image`.
 *
 * @type {number}
 */
Core_Drive_DriveTypeSid.SVG = 5;
