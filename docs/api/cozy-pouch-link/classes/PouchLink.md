[cozy-pouch-link](../README.md) / PouchLink

# Class: PouchLink

Defined in: [CozyPouchLink.js:93](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L93)

Link to be passed to a `CozyClient` instance to support CouchDB. It instantiates
PouchDB collections for each doctype that it supports and knows how
to respond to queries and mutations.

## Extends

*   `default`

## Constructors

### Constructor

> **new PouchLink**(`opts?`): `PouchLink`

Defined in: [CozyPouchLink.js:100](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L100)

constructor - Initializes a new PouchLink

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `opts?` | `PouchLinkOptions` | - |

*Returns*

`PouchLink`

*Overrides*

`CozyLink.constructor`

## Properties

### client

> **client**: `any`

Defined in: [CozyPouchLink.js:189](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L189)

***

### doctypes

> **doctypes**: `string`\[]

Defined in: [CozyPouchLink.js:118](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L118)

***

### doctypesReplicationOptions

> **doctypesReplicationOptions**: `Record`<`string`, `DoctypeReplicationOptions`>

Defined in: [CozyPouchLink.js:119](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L119)

***

### indexes

> **indexes**: `object`

Defined in: [CozyPouchLink.js:120](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L120)

***

### initialSync

> **initialSync**: `boolean`

Defined in: [CozyPouchLink.js:126](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L126)

***

### options

> **options**: `NonNullable`<`object` & `PouchLinkOptions`>

Defined in: [CozyPouchLink.js:112](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L112)

***

### performanceApi

> **performanceApi**: `PerformanceAPI`

Defined in: [CozyPouchLink.js:143](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L143)

***

### periodicSync

> **periodicSync**: `boolean`

Defined in: [CozyPouchLink.js:127](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L127)

***

### pouches

> **pouches**: `PouchManager`

Defined in: [CozyPouchLink.js:265](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L265)

***

### queryEngine

> **queryEngine**: `DatabaseQueryEngine` | *typeof* `default`

Defined in: [CozyPouchLink.js:262](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L262)

***

### replicationStatus

> **replicationStatus**: `Record`<`string`, `ReplicationStatus`>

Defined in: [CozyPouchLink.js:130](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L130)

***

### storage

> **storage**: `PouchLocalStorage`

Defined in: [CozyPouchLink.js:123](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L123)

## Accessors

### name

*Get Signature*

> **get** **name**(): `string`

Defined in: [CozyPouchLink.js:146](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L146)

Stable name used to target this link via the `forceLink` query option.

*Returns*

`string`

*Overrides*

`CozyLink.name`

## Methods

### addDoctype()

> **addDoctype**(`doctype`, `replicationOptions`, `options`): `Promise`<`void`>

Defined in: [CozyPouchLink.js:886](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L886)

Adds a new doctype to the list of managed doctypes, sets its replication options,
adds it to the pouches, and starts replication. Does nothing when the doctype is
already managed, so the list stays free of duplicates.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doctype` | `string` | The name of the doctype to add. |
| `replicationOptions` | `DoctypeReplicationOptions` | The replication options for the doctype. |
| `options` | { `shouldStartReplication?`: `boolean`; } | The replication options for the doctype. |
| `options.shouldStartReplication?` | `boolean` | Whether the replication should be started. |

*Returns*

`Promise`<`void`>

***

### addReferencesTo()

> **addReferencesTo**(`mutation`): `Promise`<`void`>

Defined in: [CozyPouchLink.js:834](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L834)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `mutation` | `any` |

*Returns*

`Promise`<`void`>

***

### bulkMutation()

> **bulkMutation**(`mutation`): `Promise`<`any`\[]>

Defined in: [CozyPouchLink.js:820](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L820)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `mutation` | `any` |

*Returns*

`Promise`<`any`\[]>

***

### createDocument()

> **createDocument**(`mutation`): `Promise`<`any`>

Defined in: [CozyPouchLink.js:783](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L783)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `mutation` | `any` |

*Returns*

`Promise`<`any`>

***

### createDocuments()

> **createDocuments**(`mutation`): `Promise`<`any`\[]>

Defined in: [CozyPouchLink.js:788](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L788)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `mutation` | `any` |

*Returns*

`Promise`<`any`\[]>

***

### dbMethod()

> **dbMethod**(`method`, `mutation`): `Promise`<`any`>

Defined in: [CozyPouchLink.js:838](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L838)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `method` | `any` |
| `mutation` | `any` |

*Returns*

`Promise`<`any`>

***

### deleteDocument()

> **deleteDocument**(`mutation`): `Promise`<`any`>

Defined in: [CozyPouchLink.js:801](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L801)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `mutation` | `any` |

*Returns*

`Promise`<`any`>

***

### deleteDocuments()

> **deleteDocuments**(`mutation`): `Promise`<`any`\[]>

Defined in: [CozyPouchLink.js:812](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L812)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `mutation` | `any` |

*Returns*

`Promise`<`any`\[]>

***

### executeMutation()

> **executeMutation**(`mutation`, `options`, `result`, `forward`): `Promise`<`any`>

Defined in: [CozyPouchLink.js:739](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L739)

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

> **executeQuery**(`operation`, `options?`): `Promise`<`any`>

Defined in: [CozyPouchLink.js:684](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L684)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `operation` | `QueryDefinition` | { } | The query operation: a QueryDefinition, or its plain form given by `toDefinition()` (used for warmup queries) |
| `options?` | `QueryOptions` | Optional query options |

*Returns*

`Promise`<`any`>

***

### getChanges()

> **getChanges**(`doctype`, `options`): `Promise`<`PouchDBChangesResults`>

Defined in: [CozyPouchLink.js:583](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L583)

Get PouchDB changes
See https://pouchdb.com/api.html#changes

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doctype` | `string` | The PouchDB database's doctype |
| `options` | `any` | The changes options. See https://pouchdb.com/api.html#changes |

*Returns*

`Promise`<`PouchDBChangesResults`>

The changes

***

### getDbDoctype()

> **getDbDoctype**(`logicalDoctype`, `options?`): `any`

Defined in: [CozyPouchLink.js:455](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L455)

Returns the registered physical doctype for a given logical doctype and query options.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `logicalDoctype` | `any` | The logical doctype |
| `options?` | { `driveId?`: `string`; } | Optional query options |
| `options.driveId?` | `string` | - |

*Returns*

`any`

***

### getDbInfo()

> **getDbInfo**(`doctype`): `Promise`<`PouchDBInfo`>

Defined in: [CozyPouchLink.js:598](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L598)

Get PouchDB database info
See https://pouchdb.com/api.html#database_information

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doctype` | `string` | The PouchDB database's doctype |

*Returns*

`Promise`<`PouchDBInfo`>

The db info

***

### getPouch()

> **getPouch**(`doctype`): `any`

Defined in: [CozyPouchLink.js:492](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L492)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doctype` | `any` |

*Returns*

`any`

***

### getQueryEngineFromDoctype()

> **getQueryEngineFromDoctype**(`doctype`, `options?`): `any`

Defined in: [CozyPouchLink.js:468](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L468)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doctype` | `any` | The doctype |
| `options?` | `QueryOptions` | Optional query options |

*Returns*

`any`

***

### getReplicationURL()

> **getReplicationURL**(`doctype`, `replicationOptions?`): `string`

Defined in: [CozyPouchLink.js:169](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L169)

Get the authenticated replication URL for a specific doctype

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doctype` | `string` | The document type to replicate (e.g., 'io.cozy.files') |
| `replicationOptions?` | `DoctypeReplicationOptions` | Replication options. Its driveId is the ID of the shared drive to replicate (for shared drives) |

*Returns*

`string`

The authenticated replication URL

***

### getSharedDriveDoctypes()

> **getSharedDriveDoctypes**(): `string`\[]

Defined in: [CozyPouchLink.js:918](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L918)

*Returns*

`string`\[]

***

### getSyncInfo()

> **getSyncInfo**(`doctype`): `SyncInfo`

Defined in: [CozyPouchLink.js:445](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L445)

Get the synchronization information of a doctype

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doctype` | `string` | The doctype |

*Returns*

`SyncInfo`

The date and the status of its last synchronization

***

### handleDoctypeSyncEnd()

> **handleDoctypeSyncEnd**(`doctype`): `void`

Defined in: [CozyPouchLink.js:335](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L335)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doctype` | `any` |

*Returns*

`void`

***

### handleDoctypeSyncStart()

> **handleDoctypeSyncStart**(`doctype`): `void`

Defined in: [CozyPouchLink.js:330](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L330)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doctype` | `any` |

*Returns*

`void`

***

### handleOnSync()

> **handleOnSync**(`doctypeUpdates`): `void`

Defined in: [CozyPouchLink.js:308](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L308)

Receives PouchDB updates (documents grouped by doctype).
Normalizes the data (.id -> .\_id, .rev -> \_rev).
Passes the data to the client and to the onSync handler.

Emits an event (pouchlink:sync:end) when the sync (all doctypes) is done

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doctypeUpdates` | `any` |

*Returns*

`void`

***

### hasIndex()

> **hasIndex**(`name`): `boolean`

Defined in: [CozyPouchLink.js:676](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L676)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `name` | `any` |

*Returns*

`boolean`

***

### migrateAdapter()

> **migrateAdapter**(`params`): `Promise`<`void`>

Defined in: [CozyPouchLink.js:203](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L203)

Migrate the current adapter

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params` | `MigrationParams` | Migration params |

*Returns*

`Promise`<`void`>

***

### needsToWaitWarmup()

> **needsToWaitWarmup**(`doctype`): `Promise`<`boolean`>

Defined in: [CozyPouchLink.js:662](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L662)

Check if there is warmup queries for this doctype
and return if those queries are already warmed up or not

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doctype` | `string` | Doctype to check |

*Returns*

`Promise`<`boolean`>

the need to wait for the warmup

***

### onLogin()

> **onLogin**(): `Promise`<`void`>

Defined in: [CozyPouchLink.js:222](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L222)

*Returns*

`Promise`<`void`>

***

### onSyncError()

> **onSyncError**(`error`): `Promise`<`void`>

Defined in: [CozyPouchLink.js:413](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L413)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `error` | `any` |

*Returns*

`Promise`<`void`>

***

### persistCozyData()

> **persistCozyData**(`doc`, `forward?`): `Promise`<`any`>

Defined in: [CozyPouchLink.js:613](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L613)

We persist in the local Pouch database all the documents that do not
exist on the remote Couch database.

Those documents are computed by the cozy-stack then are sent to the
client using JSON-API format

*Parameters*

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `doc` | `any` | `undefined` |
| `forward?` | (`operation`, `result`) => `void` | `doNothing` |

*Returns*

`Promise`<`any`>

*Overrides*

`CozyLink.persistCozyData`

***

### registerClient()

> **registerClient**(`client`): `Promise`<`void`>

Defined in: [CozyPouchLink.js:188](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L188)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `client` | `any` |

*Returns*

`Promise`<`void`>

***

### removeDoctype()

> **removeDoctype**(`doctype`): `Promise`<`void`>

Defined in: [CozyPouchLink.js:912](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L912)

Removes a doctype from the list of managed doctypes, deletes its replication options,
and removes it from the pouches.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doctype` | `string` | The name of the doctype to remove. |

*Returns*

`Promise`<`void`>

***

### request()

> **request**(`operation`, `options`, `result?`, `forward?`): `Promise`<`any`>

Defined in: [CozyPouchLink.js:522](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L522)

Request the given operation from the link

*Parameters*

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `operation` | `any` | `undefined` | The operation to request |
| `options` | `any` | `undefined` | The request options |
| `result?` | `any` | `null` | The result from the previous request of the chain |
| `forward?` | (`operation`, `result`) => `void` | `doNothing` | The next request of the chain |

*Returns*

`Promise`<`any`>

*Overrides*

`CozyLink.request`

***

### reset()

> **reset**(): `Promise`<`void`>

Defined in: [CozyPouchLink.js:291](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L291)

Reset the link data

*Returns*

`Promise`<`void`>

*Overrides*

`CozyLink.reset`

***

### startReplication()

> **startReplication**(`options?`): `void`

Defined in: [CozyPouchLink.js:369](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L369)

User of the link can call this to start ongoing replications.
Typically, it can be used when the application regains focus.

Emits pouchlink:sync:start event when the replication begins

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | { `waitForReplications?`: `boolean`; } | The options |
| `options.waitForReplications?` | `boolean` | Whether the others replication process should be waited |

*Returns*

`void`

***

### startReplicationWithDebounce()

> **startReplicationWithDebounce**(`options?`): `void`

Defined in: [CozyPouchLink.js:386](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L386)

Debounced version of startReplication() method

Debounce delay can be configured through constructor's `syncDebounceDelayInMs` option

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | { `waitForReplications?`: `boolean`; } | The options |
| `options.waitForReplications?` | `boolean` | Whether the others replication process should be waited |

*Returns*

`void`

***

### stopReplication()

> **stopReplication**(): `void`

Defined in: [CozyPouchLink.js:405](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L405)

User of the link can call this to stop ongoing replications.
Typically, it can be used when the applications loses focus.

Emits pouchlink:sync:stop event

*Returns*

`void`

***

### supportsOperation()

> **supportsOperation**(`operation`, `options`): `boolean`

Defined in: [CozyPouchLink.js:500](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L500)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `operation` | `any` |
| `options` | `any` |

*Returns*

`boolean`

***

### syncImmediately()

> **syncImmediately**(): `Promise`<`void`>

Defined in: [CozyPouchLink.js:868](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L868)

*Returns*

`Promise`<`void`>

***

### updateDocument()

> **updateDocument**(`mutation`): `Promise`<`any`>

Defined in: [CozyPouchLink.js:792](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L792)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `mutation` | `any` |

*Returns*

`Promise`<`any`>

***

### updateDocuments()

> **updateDocuments**(`mutation`): `Promise`<`any`\[]>

Defined in: [CozyPouchLink.js:797](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L797)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `mutation` | `any` |

*Returns*

`Promise`<`any`\[]>

***

### getPouchAdapterName()

> `static` **getPouchAdapterName**(`localStorage`): `Promise`<`string`>

Defined in: [CozyPouchLink.js:157](https://github.com/linagora/cozy-client/blob/master/packages/cozy-pouch-link/src/CozyPouchLink.js#L157)

Return the PouchDB adapter name.
Should be IndexedDB for newest adapters.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `localStorage` | `LocalStorage` | Methods to access local storage |

*Returns*

`Promise`<`string`>

The adapter name
