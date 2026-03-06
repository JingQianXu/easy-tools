/**
 * @file    Global constants.
 * @since   2026-03-05
 * @version 1.0.0
 * @author  JingQianXu
 */

// The type of `Null`.
export const NULL_TYPE = 'null';
// The type of `Undefined`.
export const UNDEFINED_TYPE = 'undefined';
// The type of `Boolean`.
export const BOOLEAN_TYPE = 'boolean';
// The type of `Number`.
export const NUMBER_TYPE = 'number';
// The type of `BigInt`.
export const BIGINT_TYPE = 'bigint';
// The type of `String`.
export const STRING_TYPE = 'string';
// The type of `Symbol`.
export const SYMBOL_TYPE = 'symbol';
// The type of `Object`.
export const OBJECT_TYPE = 'object';
// The fundament types.
export const FUNDAMENT_TYPE: Array<string> = [NULL_TYPE, UNDEFINED_TYPE, BOOLEAN_TYPE, NUMBER_TYPE, BIGINT_TYPE, STRING_TYPE, SYMBOL_TYPE] as const;
// Judge regular expressions in chinese.
export const CHINESE_PATTERN = /^([\u4e00-\u9fa5]|[\u25CF\u00B7])+$/;
// Empty string.
export const EMPTY_STRING = '';
// Blank string.
export const BLANK_STRING = ' ';
// The result of call the pure object method `toString`;
export const PURE_OBJECT_TO_STRING_RESULT = '[object Object]';
// Judge regular expressions in HTML.
export const  HTML_REGEX = /<([a-z][a-z0-9]*)\b[^>]*>(.*?)<\/\1>|<([a-z][a-z0-9]*)\b[^>]*\/?>/i;
// The mills of one day.
export const ONE_DAY_MILLS = 86_400_000;
// The name of method `toString`.
export const TO_STRING_FUNCTION_NAME = 'toString';
// The keyword of function.
export const FUNCTION_KEYWORD = 'function';
// bracket (start)
export const START_PARENTHESIS = '(';
// bracket (end)
export const END_PARENTHESIS = ')';
// comma
export const COMMA = ',';
// brace (start)
export const START_BRACE = '{';
// brace (end)
export const END_BRACE = '}';
