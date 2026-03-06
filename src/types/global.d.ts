/**
 * @file    Global type definition.
 * @since   2026-03-05
 * @version 1.0.0
 * @author  JingQianXu
 */

/**
 * Define global types
 */
declare global {
  // Alias of any.
  declare type _ = any;

  // Cross Type(2nd to 10th).
  declare type Cross<T1, T2, T3 = void, T4 = void, T5 = void, T6 = void, T7 = void, T8 = void, T9 = void, T10 = void> =
    T1 & T2 & (T3 extends void ? {} : T3) & (T4 extends void ? {} : T4) & (T5 extends void ? {} : T5) & (T6 extends void ? {} : T6)
            & (T7 extends void ? {} : T7) & (T8 extends void ? {} : T8) & (T9 extends void ? {} : T9) & (T10 extends void ? {} : T10);

  // Union Type(2nd to 10th).
  declare type Union<T1, T2, T3 = void, T4 = void, T5 = void, T6 = void, T7 = void, T8 = void, T9 = void, T10 = void> =
    T1 | T2 | (T3 extends void ? never : T3) | (T4 extends void ? never : T4) | (T5 extends void ? never : T5) | (T6 extends void ? never : T6)
            | (T7 extends void ? never : T7) | (T8 extends void ? never : T8) | (T9 extends void ? never : T9) | (T10 extends void ? never : T10);

  // Indexable type.
  declare interface Indexable {
    [k: string]: _;
  }

  // ID.
  declare type IdLike = Union<string, number>;

  // A Type that similar to dates.
  declare type DateLike = Union<Date, string, number>;

  // Might be undefined.
  declare type MaybeUndefined<T> = Union<T, undefined>;

  // Might be null.
  declare type MaybeNull<T> = Union<T, null>;

  // Might be empty.
  declare type MaybeEmpty<T> = MaybeUndefined<MaybeNull<T>>;

  // Might be an array.
  declare type MaybeArray<T> = MaybeNull<T, Array<T>>;

  // An array of fixed length.
  declare type FixedArray<T, N extends number> = Cross<[T, ...Array<T>], { length: N }>;

  // Params of paging query.
  declare interface PageQuery {
    pageNum: number;
    pageSize: number;
  }

  // Params of paging query with total.
  declare interface PageQueryResult extends PageQuery {
    total?: number
  }

  // Search params of paging query.
  declare type SearchPageQuery<T> = Cross<T, PageQuery>;

  // keys of the object.
  declare type ObjectKeys<T extends Indexable> = {
    [K in keyof T]: K extends string ? `${K & string}` : string;
  }[keyof T];

  // values of the object.
  declare type ObjectValues<T extends Indexable> = T[ObjectKeys<T>];

  // CSS selector.
  declare type CssSelector = Union<`#${string}`, `.${string}`, ObjectKeys<HTMLElementTagNameMap>>;

  // DOM selector.
  declare type DomSelector = Union<CssSelector, HTMLElement>;

  // Base response.
  declare interface BaseResult {
    code: number;
    msg?: string;
  }

  // Message response.
  declare interface MsgResult extends BaseResult {
    msg: string;
  }

  // Data response.
  declare interface DataResult<T extends Indexable = _> extends BaseResult {
    data: T;
  }

  // List response.
  declare interface ListResult<T extends Indexable = _> extends BaseResult {
    data: Array<T>;
  }

  // Paging response.
  declare interface PageResult<T extends Indexable = _> extends BaseResult {
    rows: Array<T>;
    total: number;
  }
}

export {};
