# content-type

[![CI][ci-image]][ci-url]

Create and parse HTTP `Content-Type` header.

## This fork

This is [abedmurrar/content-type](https://github.com/abedmurrar/content-type),
a fork of [jshttp/content-type](https://github.com/jshttp/content-type) used
by [abedmurrar/express](https://github.com/abedmurrar/express). The `2.x`
branch gives exactly the result content-type 2.1.0 gives, for every input,
and throws the same errors (a property test checks it against the npm
package), and differs only in how it is built:

  * strict TypeScript in `src/`, compiled to CommonJS (3.x is ESM-only;
    this stays CommonJS)
  * Node.js 22 or newer, and no dependencies
  * tests on `node:test`, with 100% coverage, and a benchmark against 2.1.0

`master` mirrors upstream.

It is not published to npm: abedmurrar/express vendors it.

## Installation

```sh
npm install content-type
```

(That installs upstream's package. This fork isn't on npm; see "This fork".)

## API

```js
const contentType = require("content-type");
```

### contentType.parse(string, options?)

```js
const obj = contentType.parse("image/svg+xml; charset=utf-8");
```

Parse a `Content-Type` header. This will return an object with the following properties (examples are shown for the string `'image/svg+xml; charset=utf-8'`):

- `type`: The media type. Example: `'image/svg+xml'`.
- `parameters`: An object of the parameters in the media type (parameter name is always lower case). Example: `{charset: 'utf-8'}`.

The parser is lenient and does not error on the header (only on a bad `start`). You should validate `type` and `parameters` before trusting them.

#### Options

- `parameters` (default: `true`): Set to `false` to skip parameters.
- `comma` (default: `false`): Set to `true` to stop on a comma. This can be used to parse the media range in an `Accept` header.
- `start` (default: `0`): Set index to start parsing from. It must be a whole number from `0`, or `parse` throws a `TypeError`. A start past the end of the header gives an empty `type`.

### contentType.format(obj)

```js
const str = contentType.format({
  type: "image/svg+xml",
  parameters: { charset: "utf-8" },
});
```

Format an object into a `Content-Type` header. This will return a string of the content type for the given object with the following properties (examples are shown that produce the string `'image/svg+xml; charset=utf-8'`):

- `type`: The media type. Example: `'image/svg+xml'`.
- `parameters`: An optional object of the parameters in the media type. Example: `{charset: 'utf-8'}`.

Throws a `TypeError` if the object contains an invalid type or parameter names.

## Benchmark

`npm run bench` compares this fork with content-type 2.1.0 on the same
inputs (tinybench). CI runs it on every pull request and writes the table to
the job summary.

## License

[MIT](LICENSE)

[ci-image]: https://github.com/abedmurrar/content-type/actions/workflows/ci.yml/badge.svg?branch=2.x
[ci-url]: https://github.com/abedmurrar/content-type/actions/workflows/ci.yml
