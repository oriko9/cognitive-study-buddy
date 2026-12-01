/**
 * D9: Hebrew source material produces Hebrew topics, questions, and
 * justifications, and model output can mix scripts in one string (e.g.
 * "SCIKIT-LEARN ללמידת מכונה"). Checking only the first character misreads
 * any string that opens with a Latin term before the Hebrew that actually
 * dominates it, so this scans the whole string instead.
 */
const RTL_PATTERN = /[֐-׿؀-ۿ]/;

export function getTextDirection(text: string): 'rtl' | 'ltr' {
  return RTL_PATTERN.test(text) ? 'rtl' : 'ltr';
}
