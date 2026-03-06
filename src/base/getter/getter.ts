/**
 * @file    The collection of tools related to getter.
 * @since   2026-03-06
 * @version 1.0.0
 * @author  JingQianXu
 */

import {
  asFunction, asNumber,
  asType,
  hasProperty, isEmpty,
  isEmptyArray,
  isFunction,
  isObject,
  isUndefined,
  toDate,
  toNumber
} from '@/base';

/**
 * Get the type of the value.
 * @param val the value
 * @return string - the type of value
 * @since 1.0.0
 */
export const getTypeOf = <T = _> (val: T): string => typeof val;

/**
 * Get the keys of the object.<br>
 * If a **non-object** type is passed in, it will return an **empty array**.
 * @param obj the object
 * @returns Array<ObjectKeys<O>> - the keys
 * @since 1.0.0
 */
export const getKeys = <T extends object> (obj: T): Array<ObjectKeys<T>> => isObject(obj) ? asType(Object.keys(obj)) : [];

/**
 * Get the values of the object.<br>
 * If a **non-object** type is passed in, it will return an **empty array**.
 * @param obj the object
 * @returns Array<ObjectValues<O>> - the values
 * @since 1.0.0
 */
export const getValues = <T extends object> (obj: T): Array<ObjectValues<T>> => isObject(obj) ? Object.values(obj) : [];

/**
 * Judge whether a property is existed, and then get value of that property in the object by reflect.<br>
 * If that property isn't exist, return `undefined` instead.
 * @param obj the object
 * @param key the property key
 * @returns _ - value of the property
 * @since 1.0.0
 */
export const getIfHasProperty = (obj: _, key: string): _ => hasProperty(obj, key) ? Reflect.get(obj, key) : undefined;

/**
 * Judge whether a function is existed in an object, and then execute it by reflect.<br>
 * If that function isn't exist or it isn't a function, return `undefined` instead.
 * @param obj           the object
 * @param fnName        the function name
 * @param argumentsList the arguments list
 * @returns _ - execution result
 * @since 1.0.0
 */
export const applyIfHasMethod = <T = _>(obj: _, fnName: string, ...argumentsList: Array<_>): MaybeUndefined<T> => {
  const fn: _ = getIfHasProperty(obj, fnName);
  return isFunction(fn) ? Reflect.apply(fn, obj, argumentsList) : undefined;
};

/**
 * Calculate the percent.
 * @param num   the dividend
 * @param total the total
 * @param fixed the fixed, default is 2
 * @returns string - percentage format string
 * @since 1.0.0
 */
export const getPercent = (num: number, total: number, fixed: number = 2): number => toNumber((num / 100 * total).toFixed(fixed));

/**
 * Execute function and get the execution result or use default value instead.
 * @param func         the function
 * @param defaultValue default value
 * @param params       the params
 * @returns _ - execution result or default value
 * @since 1.0.0
 */
export const getFunctionResultOrDefault = (func: _, defaultValue: _, ...params: Array<_>) =>
  isFunction(func) ? asFunction(func).apply(null, params) : defaultValue;

/**
 * Get a random integer (**closed interval**).
 * @param min the min value
 * @param max the max value
 * @returns number - the random integer
 * @since 1.0.0
 */
export const getRandomInt = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1)) + min;

/**
 * Calculate the difference between two date objects, date strings or date mills.
 * @param val1 1st value
 * @param val2 2nd value
 * @param abs  result need abs, default true
 * @returns number - the difference, unit: ms
 * @since 1.0.0
 */
export const getDateDiffMills = (val1: DateLike, val2: DateLike, abs: boolean = true): number => {
  const diff: number = toDate(val1).getTime() - toDate(val2).getTime();
  return abs ? Math.abs(diff) : diff;
};

/**
 * Calculate the sum of a series of numbers.
 * @param items number items
 * @returns MaybeUndefined<number> - the sum or undefined
 * @since 1.0.0
 */
export const getSum = (...items: Array<number>): MaybeUndefined<number> =>
  isEmptyArray(items) ? undefined : items.reduce((prev: number, next: number) => prev + next);

/**
 * Calculate the sum of the array.
 * @param arr the array
 * @returns MaybeUndefined<number> - the sum or undefined
 * @since 1.0.0
 */
export const getArraySum = (arr: Array<number>): MaybeUndefined<number> => getSum(...arr);

/**
 * Calculate the average of a series of numbers.
 * @param items number items
 * @returns MaybeUndefined<number> - the average or undefined
 * @since 1.0.0
 */
export const getAverage = (...items: Array<number>): MaybeUndefined<number> => {
  if (isEmptyArray(items)) {
    return undefined;
  }
  return asNumber(getSum(...items)) / items.length;
};

/**
 * Calculate the average of the array.
 * @param arr          the array
 * @param needDecimals need decimals, default is true
 * @returns MaybeUndefined<number> - the average or undefined
 * @since 1.0.0
 */
export const getArrayAverage = (arr: Array<number>, needDecimals: boolean = true): MaybeUndefined<number> => {
  const result: MaybeUndefined<number> = getAverage(...arr);
  if (isUndefined(result)) {
    return undefined;
  }
  return needDecimals ? result : Math.round(asNumber(result));
}

/**
 * Calculate the mode of a series of T.
 * @param items number items
 * @returns MaybeUndefined<T> - the mode or undefined
 * @since 1.0.0
 */
export const getMode = <T> (...items: Array<T>): MaybeUndefined<T> => {
  if (isEmptyArray(items)) {
    return undefined;
  }
  const set: Set<_> = new Set();
  const times: Array<number> = [];
  items.forEach((item: _) => {
    if (set.has(item)) {
      times[Array.of(...set.values()).indexOf(item)]!++;
    }
    else {
      set.add(item);
      times.push(1);
    }
  });
  return Array.of(...set.values())[times.indexOf(Math.max(...times))];
};

/**
 * Calculate the mode of the array.
 * @param arr the array
 * @returns MaybeUndefined<T> - the mode or undefined
 * @since 1.0.0
 */
export const getArrayMode = <T> (arr: Array<T>): MaybeUndefined<T> => getMode(...arr);

/**
 * Calculate the median of a series of number.
 * @param items number items
 * @returns MaybeUndefined<T> - the median or undefined
 * @since 1.0.0
 */
export const getMedian = (...items: Array<number>): MaybeUndefined<number> =>
  isEmptyArray(items) ? undefined : items.sort()[Math.floor(items.length / 2)];

/**
 * Calculate the median of the array.
 * @param arr the array
 * @returns MaybeUndefined<number> - the median or undefined
 * @since 1.0.0
 */
export const getArrayMedian = <T> (arr: Array<number>): MaybeUndefined<number> => getMedian(...arr);
