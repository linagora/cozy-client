[cozy-client](../README.md) / StackLink

# Class: StackLink

Defined in: [links/StackLink.js:71](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/StackLink.js#L71)

Transfers queries and mutations to a remote stack

## Extends

*   [`CozyLink`](CozyLink.md)

## Constructors

### Constructor

> **new StackLink**(`options?`): `StackLink`

Defined in: [links/StackLink.js:75](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/StackLink.js#L75)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | `StackLinkOptions` | Options |

*Returns*

`StackLink`

*Overrides*

[`CozyLink`](CozyLink.md).[`constructor`](CozyLink.md#constructor)

## Properties

### isOnline

> **isOnline**: `any`

Defined in: [links/StackLink.js:83](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/StackLink.js#L83)

***

### performanceApi

> **performanceApi**: `PerformanceAPI`

Defined in: [links/StackLink.js:86](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/StackLink.js#L86)

***

### stackClient

> **stackClient**: `any`

Defined in: [links/StackLink.js:82](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/StackLink.js#L82)

## Accessors

### name

*Get Signature*

> **get** **name**(): `string`

Defined in: [links/StackLink.js:89](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/StackLink.js#L89)

Stable name used to target this link via the `forceLink` query option.

*Returns*

`string`

*Overrides*

[`CozyLink`](CozyLink.md).[`name`](CozyLink.md#name)

## Methods

### executeMutation()

> **executeMutation**(`mutation`, `options`, `result`, `forward`): `Promise`<`any`>

Defined in: [links/StackLink.js:229](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/StackLink.js#L229)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `mutation` | `any` |
| `options` | `any` |
| `result` | `any` |
| `forward` | `any` |

*Returns*

`Promise`<`any`>

***

### executeQuery()

> **executeQuery**(`query`): `Promise`<`QueryResult`>

Defined in: [links/StackLink.js:154](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/StackLink.js#L154)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `query` | [`QueryDefinition`](QueryDefinition.md) | Query to execute |

*Returns*

`Promise`<`QueryResult`>

***

### persistCozyData()

> **persistCozyData**(`data`, `forward`): `Promise`<`any`>

Defined in: [links/StackLink.js:146](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/StackLink.js#L146)

Persist the given data into the links storage

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `data` | `any` | The document to persist |
| `forward` | `any` | The next persistCozyData of the chain |

*Returns*

`Promise`<`any`>

*Overrides*

[`CozyLink`](CozyLink.md).[`persistCozyData`](CozyLink.md#persistcozydata)

***

### registerClient()

> **registerClient**(`client`): `void`

Defined in: [links/StackLink.js:93](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/StackLink.js#L93)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `client` | `any` |

*Returns*

`void`

***

### request()

> **request**(`operation`, `options`, `result`, `forward`): `Promise`<`any`>

Defined in: [links/StackLink.js:101](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/StackLink.js#L101)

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

*Overrides*

[`CozyLink`](CozyLink.md).[`request`](CozyLink.md#request)

***

### reset()

> **reset**(): `Promise`<`void`>

Defined in: [links/StackLink.js:97](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/StackLink.js#L97)

Reset the link data

*Returns*

`Promise`<`void`>

*Overrides*

[`CozyLink`](CozyLink.md).[`reset`](CozyLink.md#reset)
