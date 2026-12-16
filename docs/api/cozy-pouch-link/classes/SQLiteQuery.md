[cozy-pouch-link](../README.md) / SQLiteQuery

# Class: SQLiteQuery

Defined in: [db/sqlite/sqliteDb.js:2](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/db/sqlite/sqliteDb.js#L2)

## Extends

*   `DatabaseQueryEngine`

## Constructors

### Constructor

> **new SQLiteQuery**(`pouchManager`, `doctype`): `SQLiteQueryEngine`

Defined in: [db/sqlite/sqliteDb.js:3](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/db/sqlite/sqliteDb.js#L3)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `pouchManager` | `any` |
| `doctype` | `any` |

*Returns*

`SQLiteQueryEngine`

*Overrides*

`DatabaseQueryEngine.constructor`

## Methods

### allDocs()

> **allDocs**(`options`): `Promise`<`QueryResponse`>

Defined in: [db/dbInterface.js:55](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/db/dbInterface.js#L55)

Get all docs

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | `AllDocsParams` | The all docs options |

*Returns*

`Promise`<`QueryResponse`>

The found docs

*Inherited from*

`DatabaseQueryEngine.allDocs`

***

### find()

> **find**(`options`): `Promise`<`QueryResponse`>

Defined in: [db/dbInterface.js:45](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/db/dbInterface.js#L45)

Find docs with filtered query

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | `FindParams` | The find options |

*Returns*

`Promise`<`QueryResponse`>

The found docs

*Inherited from*

`DatabaseQueryEngine.find`

***

### getById()

> **getById**(`id`): `Promise`<`QueryResponseSingleDoc`>

Defined in: [db/dbInterface.js:65](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/db/dbInterface.js#L65)

Get a single doc by its id

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `id` | `string` | id of the document to get |

*Returns*

`Promise`<`QueryResponseSingleDoc`>

The found docs

*Inherited from*

`DatabaseQueryEngine.getById`

***

### getByIds()

> **getByIds**(`ids`): `Promise`<`QueryResponse`>

Defined in: [db/dbInterface.js:75](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/db/dbInterface.js#L75)

Get several docs by their ids

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `ids` | `string`\[] | ids of the documents to get |

*Returns*

`Promise`<`QueryResponse`>

The found docs

*Inherited from*

`DatabaseQueryEngine.getByIds`

***

### openDB()

> **openDB**(`dbName`): `void`

Defined in: [db/dbInterface.js:35](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/db/dbInterface.js#L35)

Open the database

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `dbName` | `string` | The database name |

*Returns*

`void`

*Inherited from*

`DatabaseQueryEngine.openDB`
