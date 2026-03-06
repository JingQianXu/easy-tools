/**
 * @file    The collection of common tools.
 * @since   2026-03-06
 * @version 1.0.0
 * @author  JingQianXu
 */
import { asArray, asExist, isEmpty, isInBrowser, isNoValue } from '@/base';
import { cloneDeep } from 'lodash';

/**
 * If original value is empty, use default value instead.
 * @param val          original value
 * @param defaultValue default value
 * @returns T - the value to use
 * @since 1.0.0
 */
export const noValueToDefault = <T> (val: MaybeEmpty<T>, defaultValue: T): T => isNoValue(val) ? defaultValue : asExist(val);

/**
 * If original array is empty, use default array (default is []) instead.
 * @param arr          original array
 * @param defaultArray default array
 * @returns T - the value to use
 * @since 1.0.0
 */
export const emptyToDefault = <T> (arr: MaybeEmpty<Array<T>>, defaultArray: Array<T> = []): Array<T> => isEmpty(arr) ? defaultArray : asArray(arr);

/**
 * If original value is empty, use another value instead.
 * @param val          original value
 * @param anotherValue another value
 * @returns { Union<T, O> } - the value to use
 * @since 1.0.0
 */
export const noValueToOtherValue = <T, O> (val: MaybeEmpty<T>, anotherValue: O): Union<T, O> => isNoValue(val) ? anotherValue : asExist(val);

/**
 * If original boolean is empty, use default boolean (default is true) instead.
 * @param bool           original boolean
 * @param defaultBoolean default boolean
 * @returns boolean - the result
 * @since 1.0.0
 */
export const noValueToDefaultBoolean = (bool: MaybeEmpty<boolean>, defaultBoolean: boolean = true): boolean => noValueToDefault(bool, defaultBoolean);

/**
 * Use JSON to deeply clone object.
 * @param object the object
 * @returns T - the result
 * @since 1.0.0
 */
export const jsonDeepClone = <T extends Indexable> (object: T): T => JSON.parse(JSON.stringify(object));

/**
 * Use DOM method `structuredClone` to deeply clone object.
 * @param obj the object
 * @returns T - the result
 * @since 1.0.0
 */
export const domDeepClone = <T extends Indexable> (obj: T): T => {
  if (isInBrowser()) {
    return structuredClone(obj);
  }
  throw new Error('Currently not in the browser environment');
};

/**
 * Deeply clone object or array.
 * @param objOrArr the object or array
 * @returns T - the result
 * @since 1.0.0
 */
export const deepClone = <T extends Union<Indexable, Array<_>>> (objOrArr: T): T => cloneDeep(objOrArr);

/**
 * Use iterator to shallow clone array.
 * @param arr the array
 * @returns Array<T> - the result
 * @since 1.0.0
 */
export const shallowCloneArray = <T> (arr: Array<T>): Array<T> => [...arr];

/**
 * Deeply clone the object but retain the value of the specified key
 * @param origin     the original object
 * @param current    the currently object
 * @param retainKeys the keys need retain
 * @returns T - the result
 * @since 1.0.0
 */
export const deepCloneWithRetain = <T extends Indexable> (origin: T, current: T, ...retainKeys: Array<ObjectKeys<T>>): T => {
  const retainObject: Indexable = {};
  retainKeys.forEach((key: ObjectKeys<T>) => retainObject[key] = current[key]);
  const result: T = deepClone(origin);
  return {
    ...result,
    ...retainObject
  };
};


