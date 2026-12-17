[cozy-client](../README.md) / DataProxyLink

# Class: DataProxyLink

Defined in: [links/DataProxyLink.js:10](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L10)

## Extends

*   [`CozyLink`](CozyLink.md)

## Constructors

### Constructor

> **new DataProxyLink**(`options?`): `DataProxyLink`

Defined in: [links/DataProxyLink.js:15](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L15)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | { `dataproxy?`: `DataProxy`; } | Options |
| `options.dataproxy?` | `DataProxy` | The dataproxy reference |

*Returns*

`DataProxyLink`

*Overrides*

[`CozyLink`](CozyLink.md).[`constructor`](CozyLink.md#constructor)

## Properties

### \_drainingRequests

> **\_drainingRequests**: `boolean`

Defined in: [links/DataProxyLink.js:19](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L19)

***

### \_queue

> **\_queue**: `any`\[]

Defined in: [links/DataProxyLink.js:18](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L18)

***

### dataproxy

> **dataproxy**: `DataProxy`

Defined in: [links/DataProxyLink.js:17](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L17)

## Accessors

### name

*Get Signature*

> **get** **name**(): `string`

Defined in: [links/DataProxyLink.js:26](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L26)

Stable name used to target this link via the `forceLink` query option.

*Returns*

`string`

*Overrides*

[`CozyLink`](CozyLink.md).[`name`](CozyLink.md#name)

## Methods

### \_flushQueue()

> **\_flushQueue**(): `Promise`<`void`>

Defined in: [links/DataProxyLink.js:80](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L80)

*Returns*

`Promise`<`void`>

***

### \_onReceiveMessage()

> **\_onReceiveMessage**(`event`): `void`

Defined in: [links/DataProxyLink.js:107](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L107)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `event` | `any` |

*Returns*

`void`

***

### doRequest()

> **doRequest**(`operation`, `options`): `Promise`<`any`>

Defined in: [links/DataProxyLink.js:65](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L65)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `operation` | `any` |
| `options` | `any` |

*Returns*

`Promise`<`any`>

***

### persistCozyData()

> **persistCozyData**(`data`, `forward`): `Promise`<`void`>

Defined in: [links/DataProxyLink.js:75](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L75)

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

Defined in: [links/DataProxyLink.js:30](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L30)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `client` | `any` |

*Returns*

`void`

***

### registerDataProxy()

> **registerDataProxy**(`dataproxy`): `void`

Defined in: [links/DataProxyLink.js:41](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L41)

When the link is given to a cozy-client instance, the dataproxy might not be ready yet.
Thus, this method will be typically called afterwards by the DataProxyProvider once
the dataproxy is ready and set

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `dataproxy` | `DataProxy` | The dataproxy instance |

*Returns*

`void`

***

### request()

> **request**(`operation`, `options`, `result`, `forward`): `Promise`<`any`>

Defined in: [links/DataProxyLink.js:50](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L50)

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

Defined in: [links/DataProxyLink.js:46](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/DataProxyLink.js#L46)

Reset the link data

*Returns*

`Promise`<`void`>

*Overrides*

[`CozyLink`](CozyLink.md).[`reset`](CozyLink.md#reset)
