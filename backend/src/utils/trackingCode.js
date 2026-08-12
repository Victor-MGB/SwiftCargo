const { customAlphabet } = require("nanoid");

// Unambiguous alphabet (no 0/O, 1/I) so codes are easy to read back over
// WhatsApp/phone without confusion.
const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const generate = customAlphabet(alphabet, 8);

// Produces something like: SC-7K4P9QRT
function generateTrackingCode() {
  return `SC-${generate()}`;
}

module.exports = { generateTrackingCode };
