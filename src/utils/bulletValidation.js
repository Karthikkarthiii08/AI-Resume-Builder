// Common action verbs for resume bullets
const ACTION_VERBS = [
  'achieved', 'administered', 'analyzed', 'architected', 'automated',
  'built', 'collaborated', 'completed', 'configured', 'created',
  'delivered', 'deployed', 'designed', 'developed', 'directed',
  'engineered', 'enhanced', 'established', 'executed', 'expanded',
  'facilitated', 'generated', 'implemented', 'improved', 'increased',
  'initiated', 'integrated', 'launched', 'led', 'maintained',
  'managed', 'migrated', 'optimized', 'orchestrated', 'organized',
  'performed', 'planned', 'produced', 'programmed', 'reduced',
  'refactored', 'resolved', 'restructured', 'scaled', 'spearheaded',
  'streamlined', 'strengthened', 'supported', 'transformed', 'upgraded'
];

export function startsWithActionVerb(text) {
  if (!text || typeof text !== 'string') return false;
  
  const firstWord = text.trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, '');
  return ACTION_VERBS.includes(firstWord);
}

export function hasNumericIndicator(text) {
  if (!text || typeof text !== 'string') return false;
  
  // Check for numbers with %, k, K, m, M, x, X, +
  return /\d+[%kKmM]?|\d+\+|\d+x/i.test(text);
}

export function getBulletSuggestions(text) {
  const suggestions = [];
  
  if (!startsWithActionVerb(text)) {
    suggestions.push('Start with a strong action verb.');
  }
  
  if (!hasNumericIndicator(text)) {
    suggestions.push('Add measurable impact (numbers).');
  }
  
  return suggestions;
}
