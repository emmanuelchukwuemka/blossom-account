// Polyfill for codegenNativeComponent to support react-native-safe-area-context
// This is needed for React Native 0.81.5 where codegen utilities moved to @react-native/codegen

const React = require('react');

/**
 * Creates a native component for the New Architecture
 * @param {string} componentName - The name of the component
 * @param {object} options - Options for the component
 * @returns {object} A component definition
 */
function codegenNativeComponent(componentName, options = {}) {
  // Return a component that works with the new architecture
  // This is a mock that allows the library to work in development
  const Component = function(props) {
    return React.createElement('View', props, props.children);
  };
  
  // Add the component name for debugging
  Component.displayName = componentName;
  
  // Add the options
  if (options && options.paperComponentName) {
    Component.paperComponentName = options.paperComponentName;
  }
  
  return Component;
}

// Export with different module formats for compatibility
module.exports = codegenNativeComponent;
module.exports.default = codegenNativeComponent;
module.exports.__esModule = true;

// Also make it work as named export
Object.defineProperty(module.exports, '__esModule', { value: true });
