[cozy-client](../README.md) / WebFlagshipLink

# Class: WebFlagshipLink

Defined in: [links/WebFlagshipLink.js:3](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/WebFlagshipLink.js#L3)

## Extends

*   [`CozyLink`](CozyLink.md)

## Constructors

### Constructor

> **new WebFlagshipLink**(`options?`): `WebFlagshipLink`

Defined in: [links/WebFlagshipLink.js:8](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/WebFlagshipLink.js#L8)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | { `webviewIntent?`: `WebviewService`; } | Options |
| `options.webviewIntent?` | `WebviewService` | The webview's intent reference |

*Returns*

`WebFlagshipLink`

*Overrides*

[`CozyLink`](CozyLink.md).[`constructor`](CozyLink.md#constructor)

## Properties

### webviewIntent

> **webviewIntent**: `WebviewService`

Defined in: [links/WebFlagshipLink.js:10](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/WebFlagshipLink.js#L10)

## Accessors

### name

*Get Signature*

> **get** **name**(): `string`

Defined in: [links/CozyLink.js:54](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/CozyLink.js#L54)

Stable name used to target this link via the `forceLink` query option.

*Returns*

`string`

*Inherited from*

[`CozyLink`](CozyLink.md).[`name`](CozyLink.md#name)

## Methods

### persistCozyData()

> **persistCozyData**(`data`, `forward`): `Promise`<`void`>

Defined in: [links/WebFlagshipLink.js:25](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/WebFlagshipLink.js#L25)

Persist the given data into the links storage

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `data` | `any` | The document to persist |
| `forward` | `any` | The next persistCozyData of the chain |

*Returns*

`Promise`<`void`>

*Overrides*

[`CozyLink`](CozyLink.md).[`persistCozyData`](CozyLink.md#persistcozydata)

***

### registerClient()

> **registerClient**(`client`): `void`

Defined in: [links/WebFlagshipLink.js:13](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/WebFlagshipLink.js#L13)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `client` | `any` |

*Returns*

`void`

***

### request()

> **request**(`operation`, `options`, `result`, `forward`): `Promise`<`boolean`>

Defined in: [links/WebFlagshipLink.js:21](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/WebFlagshipLink.js#L21)

Request the given operation from the link

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `operation` | `any` | The operation to request |
| `options` | `any` | The request options |
| `result` | `any` | The result from the previous request of the chain |
| `forward` | `any` | The next request of the chain |

*Returns*

`Promise`<`boolean`>

*Overrides*

[`CozyLink`](CozyLink.md).[`request`](CozyLink.md#request)

***

### reset()

> **reset**(): `Promise`<`void`>

Defined in: [links/WebFlagshipLink.js:17](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/WebFlagshipLink.js#L17)

Reset the link data

*Returns*

`Promise`<`void`>

*Overrides*

[`CozyLink`](CozyLink.md).[`reset`](CozyLink.md#reset)
