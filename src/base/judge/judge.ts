/**
 * @file    The collection of tools related to judge.
 * @since   2026-03-05
 * @version 1.0.0
 * @author  JingQianXu
 */

import { getTypeOf } from '@/base/getter/getter';
import { equals, toleranceEquals } from '@/base/compare/compare';
import { asAny, asArray, asObject, asString, asType } from '@/base/assert/assert';
import {
  BIGINT_TYPE,
  BLANK_STRING,
  BOOLEAN_TYPE,
  EMPTY_STRING,
  NUMBER_TYPE,
  STRING_TYPE,
  CHINESE_PATTERN,
  SYMBOL_TYPE,
  FUNDAMENT_TYPE,
  OBJECT_TYPE,
  HTML_REGEX,
  PURE_OBJECT_TO_STRING_RESULT, ONE_DAY_MILLS
} from '@/constant/constant';
import { toDate } from '@/base';

/**
 * Judge whether a value is `Null`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNull = (val: _): boolean => equals(null, val);

/**
 * Judge whether a value is not `Null`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotNull = (val: _): boolean => !isNull(val);

/**
 * Judge whether some values are include `Null` values.
 * @param vals the values
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isHasNull = (...vals: Array<_>): boolean => isContains(vals, null);

/**
 * Judge whether some values are all not `Null` values.
 * @param vals the values
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isAllNotNull = (...vals: Array<_>): boolean => !isHasNull(...vals);

/**
 * Judge whether a value is `Undefined`.
 * @param val the value
 * @returns boolean - 结果
 * @since 1.0.0
 */
export const isUndefined = (val: _): boolean => equals(undefined, val);

/**
 * Judge whether a value is not `Undefined`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotUndefined = (val: _): boolean => !isUndefined(val);

/**
 * Judge whether some values are include `Undefined` values.
 * @param vals the values
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isHasUndefined = (...vals: Array<_>): boolean => isContains(vals, undefined);

/**
 * Judge whether some values are all not `Undefined` values.
 * @param vals the values
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isAllNotUndefined = (...vals: Array<_>): boolean => !isHasUndefined(...vals);

/**
 * Judge whether a value is `Boolean`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isBoolean = (val: _): boolean => equals(BOOLEAN_TYPE, getTypeOf(val));

/**
 * Judge whether a value is not `Boolean`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotBoolean = (val: _): boolean => !isBoolean(val);

/**
 * Judge whether a value is `Number`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNumber = (val: _): boolean => equals(NUMBER_TYPE, getTypeOf(val));

/**
 * Judge whether a value is not `Number`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotNumber = (val: _): boolean => !isNumber(val);

/**
 * Judge whether a value is in **range**.
 * @param num          the number
 * @param range        bound range
 * @param withBound with the bound, default: true
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isInRange = (num: number, range: FixedArray<number, 2> | { min: number, max: number }, withBound: boolean = true): boolean => {
  let min: number;
  let max: number;
  if (isArray(range)) {
    min = asArray(range)[0];
    max = asArray(range)[1];
  } else {
    min = asType(range).min;
    max = asType(range).max;
  }
  if (num < min || num > max) {
    return false;
  }
  if (!withBound) {
    if (isFloat(min)) {
      if (toleranceEquals(min, num)) {
        return false;
      }
    } else if (equals(min, num)) {
      return false;
    }
    if (isFloat(max)) {
      if (toleranceEquals(max, num)) {
        return false;
      }
    } else if (equals(max, num)) {
      return false;
    }
  }
  return true;
};

/**
 * Judge whether a value is not in **range**.
 * @param num          the number
 * @param range        bound range
 * @param withBound with the bound, default: true
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotInRange = (num: number, range: FixedArray<number, 2> | { min: number, max: number }, withBound: boolean = true): boolean =>
  !isInRange(num, range, withBound);

/**
 * Judge whether a value is `Integer`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isInteger = (val: number): boolean => Number.isInteger(val);

/**
 * Judge whether a value is not `Integer`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotInteger = (val: number): boolean => !isInteger(val);

/**
 * Judge whether a value is `BigInt`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isBigInt = (val: _): boolean => equals(BIGINT_TYPE, getTypeOf(val));

/**
 * Judge whether a value is not `BigInt`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotBigInt = (val: _): boolean => !isBigInt(val);

/**
 * Judge whether a value is `Float`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isFloat = (val: number): boolean => isNotInteger(val);

/**
 * Judge whether a value is `Finite`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isFinite = (val: number): boolean => Number.isFinite(val);

/**
 * Judge whether a value is not `Finite`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotFinite = (val: number): boolean => !isFinite(val);

/**
 * Judge whether a value is a **Safe** `Integer`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isSafeInteger = (val: number): boolean => Number.isSafeInteger(val);

/**
 * Judge whether a value is not a **Safe** `Integer`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotSafeInteger = (val: number): boolean => !isSafeInteger(val);

/**
 * Judge whether a value is `NaN`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNaN = (val: number): boolean => Number.isNaN(val);

/**
 * Judge whether a value is not `NaN`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotNaN = (val: number): boolean => !isNaN(val);

/**
 * Judge whether a value is `String`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isString = (val: _): boolean => equals(STRING_TYPE, getTypeOf(val));

/**
 * Judge whether a value is not `String`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotString = (val: _): boolean => !isString(val);

/**
 * Judge whether a value is **blank** `String`.
 * @param str the string
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isBlank = (str: string): boolean => {
  if (isNotString(str)) {
    return true;
  }
  return equals(0, str.replaceAll(BLANK_STRING, EMPTY_STRING).length);
};

/**
 * Judge whether a value is not **blank** `String`.
 * @param str the string
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotBlank = (str: string): boolean => !isBlank(str);

/**
 * Judge whether a value is **chinese**.
 * @param str the string
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isChinese = (str: string): boolean => {
  if (isBlank(str)) {
    return false;
  }
  return CHINESE_PATTERN.test(str);
};

/**
 * Judge whether a value is not **chinese**.
 * @param str the string
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotChinese = (str: string): boolean => !isChinese(str);

/**
 * Judge whether a value is `Symbol`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isSymbol = (val: _): boolean => equals(SYMBOL_TYPE, getTypeOf(val));

/**
 * Judge whether a value is not `Symbol`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const iSNotSymbol = (val: _): boolean => !isSymbol(val);

/**
 * Judge whether a value is **fundament**.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isFundament = (val: _): boolean => isContains(FUNDAMENT_TYPE, getTypeOf(val));

/**
 * Judge whether a value is **complex**.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isComplex = (val: _): boolean => !isFundament(val);

/**
 * Judge whether a value is `Array`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isArray = (val: _): boolean => Array.isArray(val);

/**
 * Judge whether a value is not `Array`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotArray = (val: _): boolean => !isArray(val);

/**
 * Judge whether a value is **empty** `Array`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isEmptyArray = (val: _): boolean => isNotArray(val) || equals(0, asArray(val).length);

/**
 * Judge whether a value is valid `Array`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isValidArray = (val: _): boolean => !isEmptyArray(val);

/**
 * Judge whether an array include some value.
 * @param arr the array
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isContains = <T> (arr: Array<T>, val: T): boolean => arr.includes(val);

/**
 * Judge whether an array do not include some value.
 * @param arr the array
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotContains = <T> (arr: Array<T>, val: T): boolean => !isContains(arr, val);

/**
 * Judge whether a value is `Object` (or `Array`).
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isObject = (val: _): boolean => equals(OBJECT_TYPE, val);

/**
 * Judge whether a value is not `Object` (and `Array`).
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotObject = (val: _): boolean => !isObject(val);

/**
 * Judge whether a value is **pure** `Object` (**without** `Array`).
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isPureObject = (val: _): boolean => equals(PURE_OBJECT_TO_STRING_RESULT, Object.prototype.toString.call(val));

/**
 * Judge whether an `Object` is **empty**.
 * @param obj the object
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isEmptyObject = (obj: MaybeEmpty<Indexable>): boolean => isNotObject(obj) ? false : isValidArray(Object.keys(asObject(obj)));

/**
 * Judge whether an `Object` is not **empty**.
 * @param obj the object
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotEmptyObject = (obj: Indexable): boolean => isNotObject(obj) ? false : !isEmptyObject(obj);

/**
 * Judge whether an `Object` is **deep empty**.
 * @param obj the object
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isDeepEmptyObject = (obj: Indexable): boolean => {
  if (isNotObject(obj)) {
    return false;
  }
  if (isEmptyObject(obj)) {
    return true;
  }
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key];
      if (isObject(value)) {
        if (isNotEmptyObject(value)) {
          return false;
        }
      } else if (isValidValue(value)) {
        return false;
      }
    }
  }
  return true;
};

/**
 * Judge whether an `Object` has some property.
 * @param obj the object
 * @param key the key
 * @returns boolean - the result
 * @since 1.0.0
 */
export const hasProperty = (obj: Indexable, key: string): boolean => Reflect.has(obj, key);

/**
 * Judge whether an `Object` not has some property.
 * @param obj the object
 * @param key the key
 * @returns boolean - the result
 * @since 1.0.0
 */
export const hasNoProperty = (obj: Indexable, key: string): boolean => !hasProperty(obj, key);

/**
 * Judge whether an `Array` or `Object` is **empty**`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isEmpty = (val: MaybeEmpty<Union<Array<_>, Indexable>>): boolean => {
  if (isValidArray(val)) {
    return true;
  }
  if (isPureObject(val)) {
    return isEmptyObject(val);
  }
  return false;
};

/**
 * Judge whether an `Array` or `Object` is not **empty**`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotEmpty = (val: Union<Array<_>, Indexable>): boolean => !isEmpty(val);

/**
 * Judge whether a value is **meaningless**.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNoValue = (val: _): boolean => isNull(val) || isUndefined(val) || isNaN(val) || isBlank(val) || isEmpty(val);

/**
 * Judge whether a value is **valid**.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isValidValue = (val: _): boolean => !isNoValue(val);

/**
 * Judge whether a value is `Function`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isFunction = (val: _): boolean => val instanceof Function;

/**
 * Judge whether a value is not `Function`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotFunction = (val: _): boolean => !isFunction(val);

/**
 * Judge whether a value is `Date`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isDate = (val: _): boolean => val instanceof Date;

/**
 * Judge whether a value is not `Date`.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotDate = (val: _): boolean => !isDate(val);

/**
 * Judge that it is currently running in a browser environment.
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isInBrowser = (): boolean => isValidValue(document);

/**
 * Judge that it is currently not running in a browser environment.
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotInBrowser = (): boolean => !isInBrowser();

/**
 * Judge whether a value is **HTML String**.
 * @param val the value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isHtml = (val: _): boolean => {
  if (isBlank(val)) {
    return false;
  }
  if (isInBrowser()) {
    const parent: HTMLDivElement = document.createElement('div');
    parent.innerHTML = val;
    const child = parent.childNodes;
    for (const childNode of child.values().toArray().reverse()) {
      if (equals(1, childNode.nodeType)) {
        parent.remove();
        return true;
      }
    }
    parent.remove();
  }
  return HTML_REGEX.test(asString(val).trim());
};

/**
 * 判断某个字符串是否不为html字符串
 * @param htmlLike 待判断值
 * @returns boolean - 结果
 */
export const isNotHtml = (htmlLike: _): boolean => !isHtml(htmlLike);

/**
 * Judge whether a string is **function template**，like '() => {}' or 'function test() {}'.<br>
 * <span color="orange">**caution:**</span> This method use {@link eval}, It's a very dangerous method.
 * See [Never use eval()!](https://developer.mozilla.org/en/docs/Web/JavaScript/Reference/Global_Objects/eval#never_use_eval!)
 * @param str the string
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isFunctionTemplate = (str: string): boolean => {
  if (isNotString(str)) {
    return false;
  }
  try {
    const evalResult: _ = eval(str);
    return isFunction(evalResult) || str.trim().startsWith('function');
  } catch (error: _) {
    return false;
  }
};

/**
 * Judge whether a string is not **function template**，like '() => {}' or 'function test() {}'.<br>
 * <span color="orange">**caution:**</span> This method use {@link eval}, It's a very dangerous method.
 * See [Never use eval()!](https://developer.mozilla.org/en/docs/Web/JavaScript/Reference/Global_Objects/eval#never_use_eval!)
 * @param str the string
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isNotFunctionTemplate = (str: string): boolean => !isFunctionTemplate(str);

/**
 * Judge whether two date objects, date strings or date mills are on the same day.
 * @param val1 1st value
 * @param val2 2nd value
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isSameDay = (val1: DateLike, val2: DateLike): boolean => {
  val1 = toDate(val1);
  const mills1 = val1.getTime();
  val2 = toDate(val2);
  const mills2 = val2.getTime();
  return Math.abs(mills1 - mills2) < ONE_DAY_MILLS && equals(val1.getDate(), val2.getDate());
};

/**
 * Simply calculate whether the content of the area overflows.
 * @param box the box use to calculate
 * @returns boolean - the result
 * @since 1.0.0
 */
export const isOverflow = (box: HTMLElement): boolean => {
  if (isInBrowser() && box instanceof HTMLElement) {
    const calcDiv: HTMLDivElement = document.createElement('div');
    calcDiv.innerHTML = box.innerHTML;
    calcDiv.style.width = 'fit-content';
    const findKeys: Array<string> = ['fontFamily', 'fontWeight', 'fontSize'];
    findKeys.forEach((key: string) => calcDiv.style.setProperty(key, box.style.getPropertyValue(key)));
    document.body.append(calcDiv);
    const calcWidth: number = calcDiv.clientWidth;
    document.body.removeChild(calcDiv);
    calcDiv.remove();
    return calcWidth > box.clientWidth;
  }
  return false;
};
