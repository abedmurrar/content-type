// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The shape is that of 2.1.0's own dist/index.d.ts (tsc output, MIT), so
// code typed against content-type 2.1.0 compiles unchanged. (The older
// @types/content-type describes 1.x, whose parse took a request or a
// response; 2.1.0 ships its own types instead.)

/**
 * The content type object contains a type string and optional parameters.
 */
export interface ContentType {
  type: string
  index: number
  parameters: Record<string, string>
}

/**
 * Format an object into a `Content-Type` header.
 */
export declare function format(obj: Partial<ContentType>): string

/**
 * Options for parsing a `Content-Type` header.
 */
export interface ParseOptions {
  /**
   * Exit early on the first semicolon, returning only the type.
   * This is useful for parsing the MIME from `Content-Type` headers.
   *
   * @default false
   */
  parameters?: boolean
  /**
   * Exits early on a comma, returning the first value and parameters.
   * This is useful for parsing `Accept` headers.
   *
   * @default false
   */
  comma?: boolean
  /**
   * The index to start parsing from: a whole number from 0 (a TypeError
   * otherwise). Past the end of the header, the type is empty.
   *
   * @default 0
   */
  start?: number
}

/**
 * Parse a `Content-Type` header.
 */
export declare function parse(header: string, options?: ParseOptions): ContentType
