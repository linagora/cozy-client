[cozy-client](../README.md) / CozyLink

# Class: CozyLink

Defined in: [links/CozyLink.js:1](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/CozyLink.js#L1)

## Extended by

*   [`StackLink`](StackLink.md)
*   [`WebFlagshipLink`](WebFlagshipLink.md)
*   [`DataProxyLink`](DataProxyLink.md)

## Constructors

### Constructor

> **new CozyLink**(`requestHandler?`, `persistHandler?`): `CozyLink`

Defined in: [links/CozyLink.js:6](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/CozyLink.js#L6)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `requestHandler?` | `any` | Replaces `request` when it is a function; any other value is ignored |
| `persistHandler?` | `any` | Replaces `persistCozyData` when it is a function; any other value is ignored |

*Returns*

`CozyLink`

## Accessors

### name

*Get Signature*

> **get** **name**(): `string`

Defined in: [links/CozyLink.js:54](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/CozyLink.js#L54)

Stable name used to target this link via the `forceLink` query option.

*Returns*

`string`

## Methods

### persistCozyData()

> **persistCozyData**(`data`, `forward`): `Promise`<`any`>

Defined in: [links/CozyLink.js:36](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/CozyLink.js#L36)

Persist the given data into the links storage

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `data` | `any` | The document to persist |
| `forward` | `any` | The next persistCozyData of the chain |

*Returns*

`Promise`<`any`>

***

### request()

> **request**(`operation`, `options`, `result`, `forward`): `Promise`<`any`>

Defined in: [links/CozyLink.js:25](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/CozyLink.js#L25)

Request the given operation from the link

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `operation` | `any` | The operation to request |
| `options` | `any` | The request options |
| `result` | `any` | The result from the previous request of the chain |
| `forward` | `any` | The next request of the chain |

*Returns*

`Promise`<`any`>

***

### reset()

> **reset**(): `Promise`<`any`>

Defined in: [links/CozyLink.js:45](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/CozyLink.js#L45)

Reset the link data

*Returns*

`Promise`<`any`>
