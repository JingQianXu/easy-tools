/**
 * @file    The collection of tools related to convert.
 * @since   2026-03-06
 * @version 1.0.0
 * @author  JingQianXu
 */

import {
  asAny,
  asArray,
  asDate,
  asExist,
  asFunction, asObject, asString,
  asSymbol,
  asType, isArray, isBlank,
  isDate, isFunction, isFunctionTemplate,
  isFundament, isNotFunction, isNotObject, isNoValue, isObject, isString,
  isSymbol,
  isUndefined,
  isValidValue
} from '@/base';
import { getIfHasProperty } from '@/base/getter/getter';
import {
  COMMA, END_BRACE,
  END_PARENTHESIS,
  FUNCTION_KEYWORD, START_BRACE,
  START_PARENTHESIS,
  TO_STRING_FUNCTION_NAME
} from '@/constant/constant';

/**
 * Convert the value to `Boolean`.
 * @param val the value
 * @returns boolean - boolean value
 * @since 1.0.0
 */
export const toBoolean = (val: _): boolean => Boolean(val);

/**
 * Convert the value to `Number`.
 * @param val the value
 * @returns number - number value
 * @since 1.0.0
 */
export const toNumber = (val: _): number => Number(val);

/**
 * Convert the value to `BigInt`.
 * @param val the value
 * @returns bigint - bigint value
 * @since 1.0.0
 */
export const toBigInt = (val: Union<bigint, boolean, number, string>): bigint => BigInt(val);

/**
 * Convert the value to `String`.
 * @param val the value
 * @returns string - string value
 * @since 1.0.0
 */
export const toString = (val: _): string => {
  if (isFundament(val)) {
    return String(val);
  }
  const toString = getIfHasProperty(val, TO_STRING_FUNCTION_NAME);
  return isUndefined(toString) ? String(val) : asFunction(toString).apply(val);
};

/**
 * Convert the value to `Symbol`.
 * @param val the value
 * @returns symbol - symbol value
 * @since 1.0.0
 */
export const toSymbol = (val: Union<string, number, symbol>): symbol => isSymbol(val) ? asSymbol(val) : Symbol(asType(val));

/**
 * Convert the values to `Array`.
 * @param vals the values
 * @returns Array<T> - array
 * @since 1.0.0
 */
export const toArray = <T = _> (...vals: Array<_>): Array<T> => Array.of(...vals);

/**
 * Convert the value to `Object`.
 * @param val the value
 * @returns _ - Depending on the incoming value, it may be of any type.
 * @since 1.0.0
 */
export const toObject = (val: _): Object => new Object(val);

/**
 * Convert the value to `Date`, if no value passed in, will use result of `new Date()` instead.
 * @param val 值
 * @returns Date - date object
 * @since 1.0.0
 */
export const toDate = (val?: DateLike): Date => isDate(val) ? asDate(val) : Reflect.construct(Date, isValidValue(val) ? [val] : []);

/**
 * Extract the decimal places.
 * @param num   the number
 * @param fixed the fixed, default is 2
 * @returns number - the result
 * @since 1.0.0
 */
export const toFixed = (num: number, fixed: number = 2): number => {
  const pow: number = Math.pow(10, fixed);
  return Math.round(num * pow) / pow;
};

/**
 * Parse the value to `Integer`.
 * @param val   the value
 * @param radix the radix
 * @return number - integer value
 * @since 1.0.0
 */
export const parseInt = (val: string, radix?: number): number => Number.parseInt(val, radix);

/**
 * Parse the value to `Float`.
 * @param val 值
 * @return number - float value
 * @since 1.0.0
 */
export const parseFloat = (val: string): number => Number.parseFloat(val);

/**
 * Convert the serialized function template string into a function.<br>
 * <span color="orange">**caution:**</span> This method use {@link eval}, It's a very dangerous method.
 * See [Never use eval()!](https://developer.mozilla.org/en/docs/Web/JavaScript/Reference/Global_Objects/eval#never_use_eval!)
 * @param template function template string
 * @returns Function - the result of convert
 * @since 1.0.0
 */
export const toFunction = (template: string): Function => {
  try {
    const evalResult: _ = eval(template);
    if (isNotFunction(evalResult)) {
      if (template.trim().startsWith(FUNCTION_KEYWORD)) {
        const argsStr: string = template.substring(template.indexOf(START_PARENTHESIS) + 1, template.indexOf(END_PARENTHESIS));
        const args: Array<string> = isBlank(argsStr) ? [] : argsStr.split(COMMA).map((arg: string) => arg.trim());
        const functionBody: string = template.substring(template.indexOf(START_BRACE) + 1, template.lastIndexOf(END_BRACE));
        return new Function(...args, functionBody);
      }
    } else {
      return evalResult;
    }
  } catch (ignored: _) { }
  throw new Error(`The template can't be convert to function`);
};

/**
 * Serialize an object, array or function.<br>
 * That enables methods or complex objects and arrays nested within methods to be passed through interfaces.<br>
 * <span color="orange">**caution:**</span> This method use {@link eval}, It's a very dangerous method.
 * See [Never use eval()!](https://developer.mozilla.org/en/docs/Web/JavaScript/Reference/Global_Objects/eval#never_use_eval!)
 * @param origin the origin object, array or function
 * @returns { MaybeUndefined<Union<Array<T>, T, string>> } - the result
 * @since 1.0.0
 */
export const serialize = <T extends Indexable = Indexable> (origin: Union<T, Array<T>, Function>): MaybeUndefined<Union<Array<T>, T, string>> => {
  if (isNoValue(origin)) {
    return undefined;
  }
  if (isFunction(origin) || isNotObject(origin) ) {
    return toString(origin);
  }
  const originIsArray: boolean = isArray(origin);
  const target: T | Array<T> = originIsArray ? new Array(asArray(origin).length) : asType({});
  if (originIsArray) {
    asArray(origin).forEach((item: T, index: number) => asArray(target)[index] = serialize(item));
    return target;
  }
  Object.entries(origin)
    .forEach(([key, value]) => {
      if (isFunction(value)) {
        return asObject(target)[key] = toString(value);
      }
      if (isObject(value)) {
        return asObject(target)[key] = serialize(value);
      }
      asObject(target)[key] = value;
    });
  return target;
};

/**
 * Deserialize an object, array or function.<br>
 * That enables methods or complex objects and arrays nested within methods to be read from interfaces.<br>
 * <span color="orange">**caution:**</span> This method use {@link eval}, It's a very dangerous method.
 * See [Never use eval()!](https://developer.mozilla.org/en/docs/Web/JavaScript/Reference/Global_Objects/eval#never_use_eval!)
 * @param origin the origin object, array or function template string
 * @returns { MaybeUndefined<Union<T, Array<T>, Function>> } - the result
 * @since 1.0.0
 */
export const deserialize = <T extends Indexable = Indexable> (origin: T | Array<T> | string): MaybeUndefined<Union<T, Array<T>, Function>> => {
  if (isNoValue(origin)) {
    return undefined;
  }
  if (isFunctionTemplate(asString(origin))) {
    return toFunction(asString(origin));
  }
  if (isNotObject(origin)) {
    throw new Error(`This type can't be convert to function`);
  }
  const originIsArray: boolean = isArray(origin);
  const target: T | Array<T> = originIsArray ? new Array(asArray(origin).length) : asType({});
  if (originIsArray) {
    asArray(origin).forEach((item: T, index: number) => asArray(target)[index] = deserialize(item));
    return target;
  }
  Object.entries(origin)
    .forEach(([key, value]) => {
      if ((isFunctionTemplate(value)) || isObject(value)) {
        return asObject(target)[key] = deserialize(value);
      }
      asObject(target)[key] = value;
    });
  return target;
};
