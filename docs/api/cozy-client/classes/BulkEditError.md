[cozy-client](../README.md) / BulkEditError

# Class: BulkEditError

Defined in: [errors.js:3](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/errors.js#L3)

## Extends

*   `Error`

## Constructors

### Constructor

> **new BulkEditError**(`bulkResponse`, `updatedDocs`): `BulkEditError`

Defined in: [errors.js:10](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/errors.js#L10)

Indicates that a bulk edit has (potentially partially) failed

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `bulkResponse` | `CouchDBBulkResult`\[] | CouchDB Bulk response |
| `updatedDocs` | `CozyClientDocument`\[] | Docs with updated \_id and \_rev |

*Returns*

`BulkEditError`

*Overrides*

`Error.constructor`

## Properties

### name

> **name**: `string`

Defined in: [errors.js:12](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/errors.js#L12)

*Inherited from*

`Error.name`

***

### results

> **results**: `object`\[]

Defined in: [errors.js:13](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/errors.js#L13)

#### doc

> **doc**: `CozyClientDocument`

#### error?

> `optional` **error?**: `string`

Name of the error, when the document could not be saved

#### id

> **id**: `string`

#### ok

> **ok**: `boolean`

#### reason?

> `optional` **reason?**: `string`

Reason of the error, when the document could not be saved

#### rev

> **rev**: `string`

## Methods

### getErrors()

> **getErrors**(): (`CouchDBBulkResult` & `object`)\[]

Defined in: [errors.js:32](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/errors.js#L32)

Get bulk errors results

*Returns*

(`CouchDBBulkResult` & `object`)\[]

***

### getUpdatedDocuments()

> **getUpdatedDocuments**(): `CozyClientDocument`\[]

Defined in: [errors.js:23](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/errors.js#L23)

Get documents that have been correctly updated

*Returns*

`CozyClientDocument`\[]
