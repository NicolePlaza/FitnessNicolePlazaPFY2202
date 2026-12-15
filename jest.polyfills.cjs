// Polyfills que MSW 2 necesita para funcionar dentro de jsdom.
// Se cargan antes del framework de pruebas (setupFiles).

// Todas las propiedades se definen como writable y configurable, porque los
// interceptores de MSW necesitan poder redefinir globales como Request.
const define = (key, value) =>
  Object.defineProperty(globalThis, key, {
    value,
    writable: true,
    configurable: true,
  })

const { TextDecoder, TextEncoder } = require('node:util')
const {
  ReadableStream,
  TransformStream,
  WritableStream,
} = require('node:stream/web')
const { Blob, File } = require('node:buffer')
const { BroadcastChannel } = require('node:worker_threads')

// Estos deben existir ANTES de cargar undici.
define('TextDecoder', TextDecoder)
define('TextEncoder', TextEncoder)
define('ReadableStream', ReadableStream)
define('TransformStream', TransformStream)
define('WritableStream', WritableStream)
define('Blob', Blob)
define('File', File)

if (typeof globalThis.BroadcastChannel === 'undefined') {
  define('BroadcastChannel', BroadcastChannel)
}

const { fetch, Headers, FormData, Request, Response } = require('undici')

define('fetch', fetch)
define('Headers', Headers)
define('FormData', FormData)
define('Request', Request)
define('Response', Response)
