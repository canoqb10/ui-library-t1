function cva(base, config) {
  return function(props = {}) {
    let classes = [base];
    
    // Add the className if provided
    if (props.className) {
      classes.push(props.className);
    }
    
    if (config && config.variants) {
      Object.keys(props).forEach(key => {
        if (key !== 'className') { // Skip className as it's handled above
          const value = props[key];
          if (config.variants[key] && config.variants[key][value]) {
            classes.push(config.variants[key][value]);
          }
        }
      });
    }
    
    if (config && config.defaultVariants) {
      Object.keys(config.defaultVariants).forEach(key => {
        if (props[key] === undefined) {
          const defaultValue = config.defaultVariants[key];
          if (config.variants[key] && config.variants[key][defaultValue]) {
            classes.push(config.variants[key][defaultValue]);
          }
        }
      });
    }
    
    return classes.filter(Boolean).join(' ');
  };
}

module.exports = { cva };
module.exports.cva = cva;