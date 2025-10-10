function twMerge(...classNames) {
  return classNames
    .filter(Boolean)
    .join(' ')
    .trim();
}

module.exports = { twMerge };
module.exports.twMerge = twMerge;