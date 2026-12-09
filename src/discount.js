function applyDiscount(total) {
  if (typeof total !== 'number' || Number.isNaN(total)) {
    throw new TypeError('total must be a number');
  }
  if (total < 0) {
    throw new RangeError('total must be >= 0');
  }
  return total >= 1000 ? total * 0.9 : total;
}

module.exports = { applyDiscount };// TODO: remove me (learning revert)
