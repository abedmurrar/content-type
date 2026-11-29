// The hand-written index.d.ts and the implementation's types must describe
// the same functions: each is assignable to the other.
import contentType = require('..')
import type { ContentType, Format, Parse, ParseOptions } from '../src/index'

const declaredFormat: Format = contentType.format
const implementedFormat: typeof contentType.format = null as unknown as Format
const declaredParse: Parse = contentType.parse
const implementedParse: typeof contentType.parse = null as unknown as Parse
void [declaredFormat, implementedFormat, declaredParse, implementedParse]

const c1: ContentType = {} as contentType.ContentType
const c2: contentType.ContentType = {} as ContentType
const o1: ParseOptions = {} as contentType.ParseOptions
const o2: contentType.ParseOptions = {} as ParseOptions
void [c1, c2, o1, o2]

// what code typed against content-type 2.1.0 writes (Express among it)
const parsed: contentType.ContentType = contentType.parse('text/html; charset=utf-8')
const charset: string | undefined = parsed.parameters.charset
const accept = contentType.parse('text/html, */*;q=0.8', { comma: true, start: 10 })
const mime: string = contentType.parse('text/html', { parameters: false }).type
const header: string = contentType.format({ type: 'text/html', parameters: { charset: 'utf-8' } })
const bare: string = contentType.format({ type: 'text/html' })
const again: string = contentType.format(parsed)
void [charset, accept.index, mime, header, bare, again]

// @ts-expect-error parse takes a string, not a request
contentType.parse({ headers: { 'content-type': 'text/html' } })
// @ts-expect-error parameters are strings
contentType.format({ type: 'text/html', parameters: { q: 1 } })
// @ts-expect-error start is a number
contentType.parse('text/html', { start: '1' })
