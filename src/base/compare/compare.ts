/**
 * @file    The collection of tools related to comparison.
 * @since   2026-03-05
 * @version 1.0.0
 * @author  JingQianXu
 */

// 引入深克隆数组方法、相等判断及对象判空方法
import { isEqual } from 'lodash';

/**
 * Strictly equal.<br>
 * It's **<span color="red">best not to</span>** use it to compare `floating-point` numbers.<br>
 * If you need to compare `floating-point` numbers, it's **<span color="green">best to use</span>** {@link toleranceEquals}.
 * @param val1 value1
 * @param val2 value2
 * @returns result
 * @since 1.0.0
 */
export const equals = <T = _>(val1: T, val2: T): boolean => val1 === val2;

/**
 * Strictly not equal.
 * @param val1 value1
 * @param val2 value2
 * @returns boolean - the result
 * @since 1.0.0
 */
export const notEquals = <T = _>(val1: T, val2: T): boolean => !equals(val1, val2);

/**
 * Loose equal.
 * @param val1 value1
 * @param val2 value2
 * @returns boolean - the result
 * @since 1.0.0
 */
export const looseEquals = <T = _>(val1: T, val2: T): boolean => val1 == val2;

/**
 * Loose not equal.
 * @param val1 value1
 * @param val2 value2
 * @returns boolean - the result
 * @since 1.0.0
 */
export const notLooseEquals = <T = _>(val1: T, val2: T): boolean => !looseEquals(val1, val2);

/**
 * Compare whether two numbers are equal (with some error allowed).
 * @param val1      value1
 * @param val2      value2
 * @param tolerance tolerance error
 * @returns boolean - the result
 * @since 1.0.0
 */
export const toleranceEquals = (val1: number, val2: number, tolerance: number = Number.EPSILON): boolean => Math.abs(val1 - val2) < tolerance;

/**
 * Compare whether two numbers are not equal (with some error allowed).
 * @param val1      value1
 * @param val2      value2
 * @param tolerance tolerance error
 * @returns boolean - the result
 * @since 1.0.0
 */
export const notToleranceEquals = (val1: number, val2: number, tolerance: number = Number.EPSILON): boolean =>
  !toleranceEquals(val1, val2, tolerance);

/**
 * Compare whether the two objects are exactly the same.
 * @param obj1 object1
 * @param obj2 object2
 * @returns boolean - the result
 * @since 1.0.0
 */
export const objectEquals = (obj1: Indexable, obj2: Indexable): boolean => isEqual(obj1, obj2);

/**
 * Compare whether the two objects are not exactly the same.
 * @param obj1 object1
 * @param obj2 object2
 * @returns boolean - the result
 * @since 1.0.0
 */
export const objectNotEquals = (obj1: Indexable, obj2: Indexable): boolean => !objectEquals(obj1, obj2);
