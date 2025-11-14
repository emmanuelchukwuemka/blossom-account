import React, { ComponentType, memo } from 'react';
import type { Route } from './types';

export type SceneMapComponent = ComponentType<any>;

export interface SceneMapConfig {
  [key: string]: SceneMapComponent;
}

/**
 * SceneMap helper to optimize rendering of scenes.
 * Takes an object mapping route keys to React components.
 * 
 * Example:
 * ```
 * const renderScene = SceneMap({
 *   first: FirstRoute,
 *   second: SecondRoute,
 * });
 * ```
 */
export function SceneMap<T extends SceneMapConfig>(scenes: T) {
  return ({ route, jumpTo }: { route: Route; jumpTo: (key: string) => void }) => {
    const SceneComponent = scenes[route.key];
    
    if (!SceneComponent) {
      console.warn(
        `No scene component found for route with key: "${route.key}". ` +
        `Make sure you have a component defined for this route in your SceneMap.`
      );
      return null;
    }

    // Wrap component with memo for performance
    const MemoizedScene = memo(SceneComponent);
    
    return <MemoizedScene route={route} jumpTo={jumpTo} />;
  };
}

export default SceneMap;