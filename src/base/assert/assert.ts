/**
 * @file    The collection of tools related to assert, It will be useful when you are using **Typescript**.
 * @since   2026-03-05
 * @version 1.0.0
 * @author  JingQianXu
 */

/**
 * Assert the value is existed.
 * @param val the value
 * @returns T - the exist value
 * @since 1.0.0
 */
export const asExist = <T> (val: MaybeEmpty<T>): T => val!;

/**
 * Assert the value is `Unknown`.
 * @param val the value
 * @returns unknown - the unknown value
 * @since 1.0.0
 */
export const asUnknown = (val: _): unknown => val as unknown;

/**
 * Assert the value is type `T`.
 * @param val the value
 * @returns T - the T value
 * @since 1.0.0
 */
export const asType = <O = _, T = _> (val: O): T => asUnknown(val) as T;

/**
 * Assert the value is `Any`.
 * @param val the value
 * @returns _ - any value
 * @since 1.0.0
 */
export const asAny = (val: _): _ => asType(val);

/**
 * Assert the value is `Boolean`.
 * @param val the value
 * @returns boolean - the boolean value
 * @since 1.0.0
 */
export const asBoolean = (val: _): boolean => asType(val);

/**
 * Assert the value is `Number`.
 * @param val the value
 * @returns number - the number value
 * @since 1.0.0
 */
export const asNumber = (val: _): number => asType(val);

/**
 * Assert the value is `String`.
 * @param val the value
 * @returns string - the string value
 * @since 1.0.0
 */
export const asString = (val: _): string => asType(val);

/**
 * Assert the value is `BigInt`.
 * @param val the value
 * @returns bigint - the bigint value
 * @since 1.0.0
 */
export const asBigInt = (val: _): bigint => asType(val);

/**
 * Assert the value is `Symbol`.
 * @param val the value
 * @returns symbol - the symbol value
 * @since 1.0.0
 */
export const asSymbol = (val: _): symbol => asType(val);

/**
 * Assert the value is `Array`.
 * @param val the value
 * @returns Array<T> - the array
 * @since 1.0.0
 */
export const asArray = <T = _>(val: MaybeArray<T>): Array<T> => asType(val);

/**
 * Assert the value is `Object`.
 * @param val the value
 * @returns Object - the object
 * @since 1.0.0
 */
export const asObject = (val: _): Indexable => asType(val);

/**
 * Assert the value is `Date`.
 * @param val the value
 * @returns Date - the date value
 * @since 1.0.0
 */
export const asDate = (val: _): Date => asType(val);

/**
 * Assert the value is `Function`.
 * @param val the value
 * @returns Function - the function
 * @since 1.0.0
 */
export const asFunction = (val: _): Function => asType(val);
