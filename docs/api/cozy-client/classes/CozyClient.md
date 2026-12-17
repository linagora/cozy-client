[cozy-client](../README.md) / CozyClient

# Class: CozyClient

Defined in: [CozyClient.js:142](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L142)

Responsible for

*   Creating observable queries
*   Hydration
*   Creating plan for saving documents
*   Associations

## Constructors

### Constructor

> **new CozyClient**(`rawOptions?`): `CozyClient`

Defined in: [CozyClient.js:165](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L165)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `rawOptions?` | `ClientOptions` | Options |

*Returns*

`CozyClient`

*Example*

```js
const client = new CozyClient({
  schema: {
    todos: {
      doctype: 'io.cozy.todos',
      relationships: {
        authors: {
          type: 'has-many',
          doctype: 'io.cozy.persons'
        }
      }
    }
  }
})
```

Cozy-Client will automatically call `this.login()` if provided with a token and an uri

## Properties

### appMetadata

> **appMetadata**: `AppMetadata`

Defined in: [CozyClient.js:182](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L182)

***

### autoHydrate

> **autoHydrate**: `boolean`

Defined in: [CozyClient.js:244](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L244)

***

### capabilities

> **capabilities**: `ClientCapabilities`

Defined in: [CozyClient.js:210](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L210)

***

### chain

> **chain**: `any`

Defined in: [CozyClient.js:1921](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1921)

***

### client

> **client**: `any`

Defined in: [CozyClient.js:1779](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1779)

***

### disableStoreForQueries

> **disableStoreForQueries**: `boolean`

Defined in: [CozyClient.js:245](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L245)

***

### instanceOptions

> **instanceOptions**: `object`

Defined in: [CozyClient.js:190](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L190)

***

### isLogged

> **isLogged**: `boolean`

Defined in: [CozyClient.js:189](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L189)

***

### isRevoked

> **isRevoked**: `boolean`

Defined in: [CozyClient.js:507](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L507)

***

### links

> **links**: `any`\[]

Defined in: [CozyClient.js:1917](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1917)

***

### loginPromise

> **loginPromise**: `Promise`<`void`>

Defined in: [CozyClient.js:183](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L183)

***

### options

> **options**: `object`

Defined in: [CozyClient.js:186](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L186)

#### autoHydrate?

> `optional` **autoHydrate?**: `boolean`

If set to true, all documents will be hydrated w.r.t. the provided schema's relationships, even if the relationship does not exist on the doc.

#### backgroundFetching?

> `optional` **backgroundFetching?**: `boolean`

If set to true, backgroundFetching will be enabled by default on every query. Meaning that, when the fetchStatus has already been loaded, it won't be updated during future fetches. Instead, a `isFetching` attribute will be used to indicate when background fetching is started.

#### client?

> `optional` **client?**: `any`

#### disableStoreForQueries?

> `optional` **disableStoreForQueries?**: `boolean`

If set to true, the client will not leverage the redux store to execute queries and store data.

#### oauth?

> `optional` **oauth?**: `any`

#### onError?

> `optional` **onError?**: `Function`

Default callback if a query is errored

#### onTokenRefresh?

> `optional` **onTokenRefresh?**: `Function`

#### stackClient?

> `optional` **stackClient?**: `any`

#### token?

> `optional` **token?**: `any`

#### uri?

> `optional` **uri?**: `string`

#### useCustomStore?

> `optional` **useCustomStore?**: `boolean`

If set to true, the client will not instantiate a Redux store automatically. Use this if you want to merge cozy-client's store with your own redux store. Note will have to call `setStore` eventually. See [here](https://docs.cozy.io/en/cozy-client/react-integration/#1b-use-your-own-redux-store) for more information.

#### warningForCustomHandlers?

> `optional` **warningForCustomHandlers?**: `boolean`

***

### performanceApi

> **performanceApi**: `PerformanceAPI`

Defined in: [CozyClient.js:180](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L180)

***

### plugins

> **plugins**: `object`

Defined in: [CozyClient.js:213](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L213)

***

### queryIdGenerator

> **queryIdGenerator**: `QueryIDGenerator`

Defined in: [CozyClient.js:188](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L188)

***

### schema

> **schema**: `Schema`

Defined in: [CozyClient.js:205](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L205)

***

### stackClient

> **stackClient**: `any`

Defined in: [CozyClient.js:1754](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1754)

***

### store

> **store**: `Store`<`any`, `any`>

Defined in: [CozyClient.js:1684](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1684)

***

### storeAccesors

> **storeAccesors**: `any`

Defined in: [CozyClient.js:238](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L238)

***

### storeAccessors

> **storeAccessors**: `object`

Defined in: [CozyClient.js:1418](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1418)

#### dispatch

> **dispatch**: `any`

#### get

> **get**: `any`

#### mutate

> **mutate**: (`def`, `opts`) => `any`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `def` | `any` |
| `opts` | `any` |

*Returns*

`any`

#### query

> **query**: (`def`, `opts`) => `any`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `def` | `any` |
| `opts` | `any` |

*Returns*

`any`

#### save

> **save**: (`document`, `opts`) => `any`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |
| `opts` | `any` |

*Returns*

`any`

***

### useCustomStore

> **useCustomStore**: `boolean`

Defined in: [CozyClient.js:240](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L240)

***

### fetchPolicies

> `static` **fetchPolicies**: `object`

Defined in: [CozyClient.js:1992](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1992)

#### noFetch

> **noFetch**: () => `boolean`

Fetch policy that deactivates any fetching.

*Returns*

`boolean`

#### olderThan

> **olderThan**: (`delay`) => `Function`

Returns a fetchPolicy that will only re-fetch queries that are older
than `<delay>` ms.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `delay` | `number` | Milliseconds since the query has been fetched |

*Returns*

`Function`

Fetch policy to be used with `<Query />`

***

### hooks

> `static` **hooks**: `object`

Defined in: [CozyClient.js:1990](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1990)

***

### version

> `static` **version**: `string`

Defined in: [CozyClient.js:1994](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1994)

## Methods

### \_login()

> **\_login**(`options`): `Promise`<`void`>

Defined in: [CozyClient.js:486](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L486)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `options` | `any` |

*Returns*

`Promise`<`void`>

***

### addSchema()

> **addSchema**(`schemaDefinition`): `void`

Defined in: [CozyClient.js:442](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L442)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `schemaDefinition` | `any` |

*Returns*

`void`

***

### all()

> **all**(`doctype`): [`QueryDefinition`](QueryDefinition.md)

Defined in: [CozyClient.js:588](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L588)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doctype` | `any` |

*Returns*

[`QueryDefinition`](QueryDefinition.md)

***

### authorize()

> **authorize**(`options?`): `Promise`<`any`>

Defined in: [CozyClient.js:1600](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1600)

Creates an OAuth token with needed permissions for the current client.
The authorization page URL generation can be overriding by passing a function pointer as `openURLCallback` parameter
It is possible to skip the session creation process (when using an in-app browser) by passing a sessionCode (see https://docs.cozy.io/en/cozy-stack/auth/#post-authsession_code)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | { `openURLCallback?`: `OpenURLCallback`; `pkceCodes?`: `PKCECodes`; `sessionCode?`: `string`; } | Authorization options |
| `options.openURLCallback?` | `OpenURLCallback` | Receives the URL to present to the user as a parameter, and should return a promise that resolves with the URL the user was redirected to after accepting the permissions. |
| `options.pkceCodes?` | `PKCECodes` | code verifier and a code challenge that should be used in the PKCE verification process. |
| `options.sessionCode?` | `string` | session code than can be added to the authorization URL to automatically create the session. |

*Returns*

`Promise`<`any`>

Contains the fetched token and the client information. These should be stored and used to restore the client.

***

### certifyFlagship()

> **certifyFlagship**(): `Promise`<`void`>

Defined in: [CozyClient.js:1581](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1581)

Perform the Flagship certification process for verifying that the current running app is a genuine Cozy application

This mechanism is described in https://github.com/cozy/cozy-client/blob/master/packages/cozy-client/src/flagship-certification/README.md

*Returns*

`Promise`<`void`>

***

### checkForRevocation()

> **checkForRevocation**(): `Promise`<`any`>

Defined in: [CozyClient.js:1696](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1696)

Returns whether the client has been revoked on the server

*Returns*

`Promise`<`any`>

***

### collection()

> **collection**(`doctype`, `options?`): `DocumentCollection`

Defined in: [CozyClient.js:580](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L580)

Forwards to a stack client instance and returns
a \[DocumentCollection]<https://docs.cozy.io/en/cozy-client/api/cozy-stack-client/#DocumentCollection> instance.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doctype` | `string` | The collection doctype. |
| `options?` | `any` | Options to pass to the collection |

*Returns*

`DocumentCollection`

Collection corresponding to the doctype

***

### create()

> **create**(`type`, `doc`, `references?`, `options?`): `Promise`<`any`>

Defined in: [CozyClient.js:639](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L639)

Creates a document and saves it on the server

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `type` | `string` | Doctype of the document |
| `doc` | {\[`key`: `string`]: `any`; `_type?`: `string`; } | Document to save |
| `doc._type?` | `string` | - |
| `references?` | `ReferenceMap` | References are a special kind of relationship that is not stored inside the referencer document, they are used for example between a photo and its album. You should not need to use it normally. |
| `options?` | `Partial`<`MutationOptions`> | Mutation options |

*Returns*

`Promise`<`any`>

*Example*

```js
await client.create('io.cozy.todos', {
  label: 'My todo',
  relationships: {
    authors: {
      data: [{_id: 1, _type: 'io.cozy.persons'}]
    }
  }
})
```

***

### createAll()

> **createAll**(`docs`, `options?`): `Promise`<`any`>

Defined in: [CozyClient.js:663](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L663)

Create multiple documents in one batch.
WARNING: this method is currently not supported by the stack, but
works with PouchDB

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `docs` | `CozyClientDocument`\[] | Documents to create. Should not have \_id nor \_rev |
| `options?` | `any` | options |

*Returns*

`Promise`<`any`>

***

### createClient()

> **createClient**(): `void`

Defined in: [CozyClient.js:1734](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1734)

If no stack client has been passed in options, creates a default stack
client and attaches handlers for revocation and token refresh.
If a stackClient has been passed in options, ensure it has handlers for
revocation and token refresh.

If `oauth` options are passed, stackClient is an OAuthStackClient.

*Returns*

`void`

***

### destroy()

> **destroy**(`document`, `options?`): `Promise`<`CozyClientDocument`>

Defined in: [CozyClient.js:928](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L928)

Destroys a document. {before,after}:destroy hooks will be fired.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `document` | `CozyClientDocument` | Document to be deleted |
| `options?` | `any` | options |

*Returns*

`Promise`<`CozyClientDocument`>

The document that has been deleted

***

### destroyAll()

> **destroyAll**(`documents`, `options?`): `Promise`<`CozyClientDocument`\[]>

Defined in: [CozyClient.js:942](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L942)

Destroy multiple documents

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `documents` | `CozyClientDocument`\[] | Documents to be deleted |
| `options?` | `any` | options |

*Returns*

`Promise`<`CozyClientDocument`\[]>

The deleted documents

***

### dispatch()

> **dispatch**(`action`): `any`

Defined in: [CozyClient.js:1805](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1805)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `action` | `any` |

*Returns*

`any`

***

### emit()

> **emit**(...`args`): `void`

Defined in: [CozyClient.js:255](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L255)

Gets overrided by MicroEE.mixin
This is here just so typescript does not scream

TODO Find a better way to make TS understand that emit is
a method from cozy-client

*Parameters*

| Parameter | Type |
| ------ | ------ |
| ...`args` | `any`\[] |

*Returns*

`void`

***

### ensureCozyMetadata()

> **ensureCozyMetadata**(`document`, `options?`): `CozyClientDocument`

Defined in: [CozyClient.js:738](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L738)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `document` | `CozyClientDocument` | Document that will be saved |
| `options?` | { `event?`: `string`; } | Event |
| `options.event?` | `string` | Mutation type |

*Returns*

`CozyClientDocument`

***

### ensureQueryExists()

> **ensureQueryExists**(`queryId`, `queryDefinition`, `options?`): `void`

Defined in: [CozyClient.js:965](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L965)

Makes sure that the query exists in the store

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `queryId` | `string` | Id of the query |
| `queryDefinition` | [`QueryDefinition`](QueryDefinition.md) | Definition of the query |
| `options?` | `QueryOptions` | Additional options |

*Returns*

`void`

***

### ensureStore()

> **ensureStore**(): `void`

Defined in: [CozyClient.js:1687](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1687)

*Returns*

`void`

***

### fetch()

> **fetch**(`method`, `path`, `body`, `options?`): `any`

Defined in: [CozyClient.js:584](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L584)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `method` | `any` |
| `path` | `any` |
| `body` | `any` |
| `options?` | { } |

*Returns*

`any`

***

### fetchQueryAndGetFromState()

> **fetchQueryAndGetFromState**(`query`): `Promise`<`QueryState`>

Defined in: [CozyClient.js:1535](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1535)

Executes a query and returns the results from internal store.

Can be useful in pure JS context (without React)
Has a behavior close to <Query /> or useQuery

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `query` | { `definition`: [`QueryDefinition`](QueryDefinition.md); `options`: `QueryOptions`; } | Query with definition and options |
| `query.definition` | [`QueryDefinition`](QueryDefinition.md) | Query Definition |
| `query.options` | `QueryOptions` | Query Options |

*Returns*

`Promise`<`QueryState`>

Query state

***

### find()

> **find**(`doctype`, `selector?`): [`QueryDefinition`](QueryDefinition.md)

Defined in: [CozyClient.js:597](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L597)

*Parameters*

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `doctype` | `any` | `undefined` |
| `selector?` | `any` | `undefined` |

*Returns*

[`QueryDefinition`](QueryDefinition.md)

***

### generateRandomId()

> **generateRandomId**(): `string`

Defined in: [CozyClient.js:1393](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1393)

*Returns*

`string`

***

### get()

> **get**(`doctype`, `id`): [`QueryDefinition`](QueryDefinition.md)

Defined in: [CozyClient.js:604](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L604)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doctype` | `any` |
| `id` | `any` |

*Returns*

[`QueryDefinition`](QueryDefinition.md)

***

### getAssociation()

> **getAssociation**(`document`, `associationName`): `any`

Defined in: [CozyClient.js:1400](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1400)

Creates an association that is linked to the store.

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |
| `associationName` | `any` |

*Returns*

`any`

***

### getClient()

> **getClient**(): `any`

Defined in: [CozyClient.js:1787](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1787)

*Returns*

`any`

***

### getCollectionFromState()

> **getCollectionFromState**(`type`): `CozyClientDocument`\[]

Defined in: [CozyClient.js:1436](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1436)

Get a collection of documents from the internal store.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `type` | `string` | Doctype of the collection |

*Returns*

`CozyClientDocument`\[]

Array of documents or null if the collection does not exist.

***

### getDocumentFromState()

> **getDocumentFromState**(`type`, `id`): `CozyClientDocument`

Defined in: [CozyClient.js:1453](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1453)

Get a document from the internal store.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `type` | `string` | Doctype of the document |
| `id` | `string` | Id of the document |

*Returns*

`CozyClientDocument`

Document or null if the object does not exist.

***

### getDocumentSavePlan()

> **getDocumentSavePlan**(`document`, `referencesByName?`): `Mutation` | (`Mutation` | ((`response`) => `Mutation`\[]))\[]

Defined in: [CozyClient.js:837](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L837)

Creates a list of mutations to execute to create a document and its relationships.

```js
const baseDoc = { _type: 'io.cozy.todo', label: 'Go hiking' }
// relations can be arrays or single objects
const relationships = {
  attachments: [{ _id: 12345, _type: 'io.cozy.files' }, { _id: 6789, _type: 'io.cozy.files' }],
  bills: { _id: 9999, _type: 'io.cozy.bills' }
}
client.getDocumentSavePlan(baseDoc, relationships)
```

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `document` | `CozyClientDocument` | Document to create |
| `referencesByName?` | `ReferenceMap` | References to the created document. The relationship class associated to each reference list should support references, otherwise this method will throw. |

*Returns*

`Mutation` | (`Mutation` | ((`response`) => `Mutation`\[]))\[]

One mutation, or the save mutation followed by a function that builds the mutations of the references from its response

***

### getIncludesRelationships()

> **getIncludesRelationships**(`queryDefinition`): `Dictionary`<`any`>

Defined in: [CozyClient.js:1317](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1317)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `queryDefinition` | `any` |

*Returns*

`Dictionary`<`any`>

***

### getInstanceOptions()

> **getInstanceOptions**(): `any`

Defined in: [CozyClient.js:1814](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1814)

getInstanceOptions - Returns current instance options, such as domain or app slug

*Returns*

`any`

***

### getQueryFromState()

> **getQueryFromState**(`id`, `options?`): `QueryState`

Defined in: [CozyClient.js:1474](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1474)

Get a query from the internal store.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `id` | `string` | Id of the query (set via Query.props.as) |
| `options?` | { `hydrated?`: `boolean`; `singleDocData?`: `boolean`; } | Options |
| `options.hydrated?` | `boolean` | Whether documents should be returned already hydrated |
| `options.singleDocData?` | `boolean` | If true, the "data" returned will be a single doc instead of an array for single doc queries. Defaults to false for backward compatibility but will be set to true in the future. |

*Returns*

`QueryState`

*   Query state or null if it does not exist.

***

### getRelationshipStoreAccessors()

> **getRelationshipStoreAccessors**(): `object`

Defined in: [CozyClient.js:1416](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1416)

Returns the accessors that are given to the relationships for them
to deal with the stores.

Relationships need to have access to the store to ping it when
a modification (addById/removeById etc...) has been done. This wakes
the store up, which in turn will update the `<Query>`s and re-render the data.

*Returns*

`object`

##### dispatch

> **dispatch**: `any`

##### get

> **get**: `any`

##### mutate

> **mutate**: (`def`, `opts`) => `any`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `def` | `any` |
| `opts` | `any` |

*Returns*

`any`

##### query

> **query**: (`def`, `opts`) => `any`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `def` | `any` |
| `opts` | `any` |

*Returns*

`any`

##### save

> **save**: (`document`, `opts`) => `any`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |
| `opts` | `any` |

*Returns*

`any`

***

### getSettings()

> **getSettings**<`T`>(`slug`, `keys`): `Promise`<`Record`<`T`, `any`>>

Defined in: [CozyClient.js:1945](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1945)

Query the cozy-app settings corresponding to the given slug and
extract the value corresponding to the given `key`

*Type Parameters*

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-t"></a> `T` *extends* `string` |  |

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `slug` | `string` | the cozy-app's slug containing the setting (can be 'instance' for global settings) |
| `keys` | `T`\[] | The names of the settings to retrieve |

*Returns*

`Promise`<`Record`<`T`, `any`>>

*   The value of the requested setting

***

### getStackClient()

> **getStackClient**(): `any`

Defined in: [CozyClient.js:1794](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1794)

*Returns*

`any`

***

### handleRevocationChange()

> **handleRevocationChange**(`state`): `void`

Defined in: [CozyClient.js:1705](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1705)

Sets public attribute and emits event related to revocation

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `state` | `any` |

*Returns*

`void`

***

### handleTokenRefresh()

> **handleTokenRefresh**(`token`): `void`

Defined in: [CozyClient.js:1716](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1716)

Emits event when token is refreshed

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `token` | `any` |

*Returns*

`void`

***

### hydrateDocument()

> **hydrateDocument**(`document`, `schemaArg?`, `options?`): `HydratedDocument`

Defined in: [CozyClient.js:1363](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1363)

Resolves relationships on a document.

The original document is kept in the target attribute of
the relationship.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `document` | `CozyClientDocument` | for which relationships must be resolved |
| `schemaArg?` | `Schema` | The schema describing the relationships |
| `options?` | { `forceHydratation?`: `boolean`; } | Options |
| `options.forceHydratation?` | `boolean` | If set to true, the doc will be hydrated w.r.t. the provided schema's relationships, even if the relationship does not exist on the doc. |

*Returns*

`HydratedDocument`

***

### hydrateDocuments()

> **hydrateDocuments**(`doctype`, `documents`, `options?`): `HydratedDocument`\[]

Defined in: [CozyClient.js:1339](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1339)

Returns documents with their relationships resolved according to their schema.
If related documents are not in the store, they will not be fetched automatically.
Instead, the relationships will have null documents.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doctype` | `string` | Doctype of the documents being hydrated |
| `documents` | `CozyClientDocument`\[] | Documents to be hydrated |
| `options?` | { `forceHydratation?`: `boolean`; } | Options |
| `options.forceHydratation?` | `boolean` | If set to true, all documents will be hydrated w.r.t. the provided schema's relationships, even if the relationship does not exist on the doc. |

*Returns*

`HydratedDocument`\[]

***

### hydrateRelationships()

> **hydrateRelationships**(`document`, `schemaRelationships`, `__namedParameters?`): `object`

Defined in: [CozyClient.js:1380](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1380)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |
| `schemaRelationships` | `any` |
| `__namedParameters?` | { `forceHydratation?`: `boolean`; } |
| `__namedParameters.forceHydratation?` | `boolean` |

*Returns*

`object`

***

### isReactNative()

> **isReactNative**(): `boolean`

Defined in: [CozyClient.js:1557](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1557)

*Returns*

`boolean`

***

### loadInstanceOptionsFromDOM()

> **loadInstanceOptionsFromDOM**(`selector?`): `void`

Defined in: [CozyClient.js:1825](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1825)

loadInstanceOptionsFromDOM - Loads the dataset injected by the Stack in web pages and exposes it through getInstanceOptions

*Parameters*

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `selector?` | `string` | `'[role=application]'` | A selector for the node that holds the dataset to load |

*Returns*

`void`

***

### loadInstanceOptionsFromStack()

> **loadInstanceOptionsFromStack**(): `Promise`<`void`>

Defined in: [CozyClient.js:1846](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1846)

loadInstanceOptionsFromStack - Loads the instance options from cozy-stack and exposes it through getInstanceOptions

This method is not iso with loadInstanceOptionsFromDOM for now.

*Returns*

`Promise`<`void`>

***

### login()

> **login**(`options?`): `Promise`<`any`>

Defined in: [CozyClient.js:475](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L475)

Notify the links that they can start and set isLogged to true.

On mobile, where url/token are set after instantiation, use this method
to set the token and uri via options.

Emits

*   "beforeLogin" at the beginning, before links have been set up
*   "login" when the client is fully logged in and links have been set up

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | { `token`: `string`; `uri`: `string`; } | Options |
| `options.token` | `string` | If passed, the token is set on the client |
| `options.uri` | `string` | If passed, the uri is set on the client |

*Returns*

`Promise`<`any`>

*   Resolves when all links have been setup and client is fully logged in

***

### logout()

> **logout**(): `Promise`<`any`>

Defined in: [CozyClient.js:526](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L526)

Logs out the client and reset all the links

Emits

*   "beforeLogout" at the beginning, before links have been reset
*   "logout" when the client is fully logged out and links have been reset

*Returns*

`Promise`<`any`>

*   Resolves when all links have been reset and client is fully logged out

***

### makeObservableQuery()

> **makeObservableQuery**(`queryDefinition`, `options?`): `ObservableQuery`

Defined in: [CozyClient.js:1143](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1143)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `queryDefinition` | `any` |
| `options?` | { } |

*Returns*

`ObservableQuery`

***

### mutate()

> **mutate**(`mutationDefinition`, `params?`): `Promise`<`any`>

Defined in: [CozyClient.js:1161](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1161)

Mutate a document

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `mutationDefinition` | `any` | Describe the mutation |
| `params?` | `Partial`<`MutationOptions`> & `object` | Mutation options |

*Returns*

`Promise`<`any`>

***

### on()

> **on**(...`args`): `void`

Defined in: [CozyClient.js:256](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L256)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| ...`args` | `any`\[] |

*Returns*

`void`

***

### prepareDocumentForSave()

> **prepareDocumentForSave**(`doc`): `CozyClientDocument`

Defined in: [CozyClient.js:808](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L808)

Dehydrates and adds metadata before saving a document

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doc` | `CozyClientDocument` | Document that will be saved |

*Returns*

`CozyClientDocument`

***

### query()

> **query**(`queryDefinition`, `options?`): `Promise`<`any`>

Defined in: [CozyClient.js:992](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L992)

Executes a query and returns its results.

Results from the query will be saved internally and can be retrieved via
`getQueryFromState` or directly using `<Query />`. `<Query />` automatically
executes its query when mounted if no fetch policy has been indicated.

If the query is called under the fetch policy's delay, then the query
is not executed and nothing is returned. If you need a result anyway,
please use `fetchQueryAndGetFromState` instead

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `queryDefinition` | [`QueryDefinition`](QueryDefinition.md) | Definition that will be executed |
| `options?` | `QueryOptions` | Options |

*Returns*

`Promise`<`any`>

The response of the links (see the `QueryResult` type), or nothing when the query is not executed or when its error is given to `onError`

***

### queryAll()

> **queryAll**(`queryDefinition`, `options?`): `Promise`<`any`\[]>

Defined in: [CozyClient.js:1103](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1103)

Will fetch all documents for a `queryDefinition`, automatically fetching more
documents if the total of documents is superior to the pagination limit. Can
result in a lot of network requests.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `queryDefinition` | [`QueryDefinition`](QueryDefinition.md) | Definition to be executed |
| `options?` | `QueryOptions` | Options |

*Returns*

`Promise`<`any`\[]>

All documents matching the query

***

### reducer()

> **reducer**(): (`state`, `action`) => { `documents`: { }; `queries`: { }; } | { `documents`: `any`; `queries`: `QueriesStateSlice`; }

Defined in: [CozyClient.js:1801](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1801)

*Returns*

(`state`, `action`) => { `documents`: { }; `queries`: { }; } | { `documents`: `any`; `queries`: `QueriesStateSlice`; }

***

### register()

> **register**(`cozyURL`): `any`

Defined in: [CozyClient.js:1551](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1551)

Performs a complete OAuth flow using a React Native WebView for auth.
The `register` method's name has been chosen for compat reasons with the Authentication compo.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `cozyURL` | `string` | Receives the URL of the cozy instance. |

*Returns*

`any`

Contains the fetched token and the client information.

***

### registerClientOnLinks()

> **registerClientOnLinks**(): `void`

Defined in: [CozyClient.js:446](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L446)

*Returns*

`void`

***

### registerPlugin()

> **registerPlugin**(`Plugin`, `options`): `any`

Defined in: [CozyClient.js:306](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L306)

A plugin is a class whose constructor receives the client as first argument.
The main mean of interaction with the client should be with events
like "login"/"logout".

The plugin system is meant to encourage separation of concerns, modularity
and testability : instead of registering events at module level, please
create a plugin that subscribes to events.

Plugin instances are stored internally in the `plugins` attribute of the client
and can be accessed via this mean. A plugin class must have the attribute
`pluginName` that will be use as the key in the `plugins` object.

Two plugins with the same `pluginName` cannot co-exist.

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `Plugin` | `any` |
| `options` | `any` |

*Returns*

`any`

*Example*

```js
class AlertPlugin {
  constructor(client, options) {
    this.client = client
    this.options = options
    this.handleLogin = this.handleLogin.bind(this)
    this.handleLogout = this.handleLogout.bind(this)
    this.client.on("login", this.handleLogin)
    this.client.on("logout", this.handleLogout)
  }

  handleLogin() {
    alert(this.options.onLoginAlert)
  }

  handleLogout() {
    alert(this.options.onLogoutAlert)
  }
}

AlertPlugin.pluginName = 'alerts'

client.registerPlugin(AlertPlugin, {
  onLoginAlert: 'client has logged in !',
  onLogoutAlert: 'client has logged out !'
})

// the instance of the plugin is accessible via
client.plugins.alerts
```

***

### removeListener()

> **removeListener**(...`args`): `void`

Defined in: [CozyClient.js:257](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L257)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| ...`args` | `any`\[] |

*Returns*

`void`

***

### renewAuthorization()

> **renewAuthorization**(): `any`

Defined in: [CozyClient.js:1646](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1646)

Renews the token if, for instance, new permissions are required or token
has expired.

*Returns*

`any`

Contains the fetched token and the client information.

***

### requestMutation()

> **requestMutation**(`definition`, `options`): `any`

Defined in: [CozyClient.js:1301](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1301)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `definition` | `any` |
| `options` | `any` |

*Returns*

`any`

***

### resetQuery()

> **resetQuery**(`queryId`): `Promise`<`QueryResult`>

Defined in: [CozyClient.js:1974](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1974)

Reset a query

This method will reset the query state to its initial state and refetch it.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `queryId` | `string` | Query id |

*Returns*

`Promise`<`QueryResult`>

*   Result of the query, or null if the query does not exist

***

### save()

> **save**(`doc`, `options?`): `Promise`<`any`>

Defined in: [CozyClient.js:674](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L674)

Create or update a document

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doc` | {\[`key`: `string`]: `any`; `_type?`: `string`; } | Document to save |
| `doc._type?` | `string` | - |
| `options?` | `any` | options |

*Returns*

`Promise`<`any`>

***

### saveAfterFetchSettings()

> **saveAfterFetchSettings**<`T`>(`slug`, `itemsOrSetter`, `setterKeys`): `Promise`<`any`>

Defined in: [CozyClient.js:1962](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1962)

Save the given value into the corresponding cozy-app setting

This methods will first query the cozy-app's settings before injecting the new value and then
save the new resulting settings into database

*Type Parameters*

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-t-1"></a> `T` *extends* `string` |  |

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `slug` | `string` | the cozy-app's slug containing the setting (can be 'instance' for global settings) |
| `itemsOrSetter` | `Record`<`string`, `any`> | ((`oldValue`) => `Record`<`T`, `any`>) | The new values of the settings to save. It can be a raw dictionary, or a callback that should return a new dictionary |
| `setterKeys` | `T`\[] | The new values of the settings to save. It can be a raw dictionary, or a callback that should return a new dictionary |

*Returns*

`Promise`<`any`>

*   The result of the `client.save()` call

***

### saveAll()

> **saveAll**(`docs`, `options?`): `Promise`<`void`>

Defined in: [CozyClient.js:707](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L707)

Create or update multiple documents in one batch

*   Can only be called with documents from the same doctype
*   Can either be creation (no \_id nor \_rev) or update, not both
*   Does not support automatic creation of references

WARNING: multiple creations is currently not supported by the stack, but
works with PouchDB

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `docs` | `CozyClientDocument`\[] | Documents from the same doctype |
| `options?` | `any` | options |

*Returns*

`Promise`<`void`>

***

### setAppMetadata()

> **setAppMetadata**(`newAppMetadata`): `void`

Defined in: [CozyClient.js:1900](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1900)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `newAppMetadata` | `AppMetadata` | AppMetadata to update |

*Returns*

`void`

***

### setData()

> **setData**(`data`): `void`

Defined in: [CozyClient.js:1873](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1873)

Directly set the data in the store, without using a query
This is useful for cases like Pouch replication, which wants to
set some data in the store.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `data` | `any` | Data that is inserted in the store. Shape: { doctype: \[data] } |

*Returns*

`void`

***

### setLinks()

> **setLinks**(`links`): `Promise`<`void`>

Defined in: [CozyClient.js:1914](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1914)

Set links, e.g. PouchLink or StackLink.
When this method is called manually, i.e. after a client instanciation,
we manually call the links onLogin methods

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `links` | (`Link` | `LinkHandler`)\[] | The links to handle: links or handler functions |

*Returns*

`Promise`<`void`>

***

### setOnError()

> **setOnError**(`onError?`): `void`

Defined in: [CozyClient.js:1886](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1886)

At any time put an error function

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `onError?` | `Function` | Set a callback for queries which are errored |

*Returns*

`void`

*Throws*

onError should not have been defined yet

***

### setStore()

> **setStore**(`store`, `options?`): `void`

Defined in: [CozyClient.js:1672](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1672)

Sets the internal store of the client. Use this when you want to have cozy-client's
internal store colocated with your existing Redux store.

Typically, you would need to do this only once in your application, this is why
setStore throws if you do it twice. If you really need to set the store again,
use options.force = true.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `store` | `Store`<`any`, `any`> | A redux store |
| `options?` | { `force?`: `boolean`; } | Options |
| `options.force?` | `boolean` | Will deactivate throwing when client's store already exists |

*Returns*

`void`

*Example*

    const client = new CozyClient()
    const store = createStore(combineReducers({
      todos: todoReducer,
      cozy: client.reducer()
    })
    client.setStore(store)

***

### startOAuthFlow()

> **startOAuthFlow**(`openURLCallback`): `Promise`<`any`>

Defined in: [CozyClient.js:1567](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1567)

Performs a complete OAuth flow, including updating the internal token at the end.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `openURLCallback` | `OpenURLCallback` | Receives the URL to present to the user as a parameter, and should return a promise that resolves with the URL the user was redirected to after accepting the permissions. |

*Returns*

`Promise`<`any`>

Contains the fetched token and the client information. These should be stored and used to restore the client.

***

### toJSON()

> **toJSON**(): `CozyClient`

Defined in: [CozyClient.js:1893](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1893)

*Returns*

`CozyClient`

***

### triggerHook()

> **triggerHook**(`name`, `document`): `void`

Defined in: [CozyClient.js:912](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L912)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `name` | `any` |
| `document` | `any` |

*Returns*

`void`

***

### updateAll()

> **updateAll**(`docs`, `options?`): `Promise`<`void`>

Defined in: [CozyClient.js:690](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L690)

Updates multiple documents in one batch. Should have \_id and \_rev

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `docs` | `CozyClientDocument`\[] | Documents from the same doctype |
| `options?` | `any` | options |

*Returns*

`Promise`<`void`>

***

### upload()

> **upload**(`file`, `dirPath`, `options?`): `Promise`<`any`>

Defined in: [CozyClient.js:954](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L954)

Upload a file

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | `any` | File to be uploaded |
| `dirPath` | `string` | Path to upload the file to. ie : /Administative/XXX/ |
| `options?` | `any` | Optionnal request options |

*Returns*

`Promise`<`any`>

Created io.cozy.files

***

### validate()

> **validate**(`document`): `Promise`<{ }>

Defined in: [CozyClient.js:611](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L611)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |

*Returns*

`Promise`<{ }>

***

### watchQuery()

> **watchQuery**(...`args`): `ObservableQuery`

Defined in: [CozyClient.js:1136](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L1136)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| ...`args` | `any`\[] |

*Returns*

`ObservableQuery`

***

### fromDOM()

> `static` **fromDOM**(`options?`, `selector?`): `CozyClient`

Defined in: [CozyClient.js:409](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L409)

When used from an app, CozyClient can be instantiated from the data injected by the stack in
the DOM.

*Parameters*

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `options?` | `any` | `{}` | CozyClient constructor options |
| `selector?` | `string` | `'[role=application]'` | Options |

*Returns*

`CozyClient`

*   CozyClient instance

***

### fromEnv()

> `static` **fromEnv**(`envArg?`, `options?`): `CozyClient`

Defined in: [CozyClient.js:380](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L380)

In konnector/service context, CozyClient can be instantiated from
environment variables

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `envArg?` | `NodeEnvironment` | The environment |
| `options?` | `ClientOptions` & `Record`<`string`, `any`> | Options |

*Returns*

`CozyClient`

***

### fromOldClient()

> `static` **fromOldClient**(`oldClient`, `options`): `CozyClient`

Defined in: [CozyClient.js:330](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L330)

To help with the transition from cozy-client-js to cozy-client, it is possible to instantiate
a client with a cookie-based instance of cozy-client-js.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `oldClient` | `OldCozyClient` | An instance of the deprecated cozy-client |
| `options` | `any` | CozyStackClient options |

*Returns*

`CozyClient`

***

### fromOldOAuthClient()

> `static` **fromOldOAuthClient**(`oldClient`, `options`): `Promise`<`CozyClient`>

Defined in: [CozyClient.js:348](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L348)

To help with the transition from cozy-client-js to cozy-client, it is possible to instantiate
a client with an OAuth-based instance of cozy-client-js.

Warning: unlike other instantiators, this one needs to be awaited.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `oldClient` | `OldCozyClient` | An OAuth instance of the deprecated cozy-client |
| `options` | `any` | CozyStackClient options |

*Returns*

`Promise`<`CozyClient`>

An instance of a client, configured from the old client

***

### registerHook()

> `static` **registerHook**(`doctype`, `name`, `fn`): `void`

Defined in: [CozyClient.js:906](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/CozyClient.js#L906)

Hooks are an observable system for events on documents.
There are at the moment only 2 hooks available.

*   before:destroy, called just before a document is destroyed via CozyClient::destroy
*   after:destroy, called after a document is destroyed via CozyClient::destroy

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doctype` | `string` | Doctype on which the hook will be registered |
| `name` | `string` | Name of the hook |
| `fn` | `Function` | Callback to be executed |

*Returns*

`void`

*Example*

    CozyClient.registerHook('io.cozy.bank.accounts', 'before:destroy', () => {
      console.log('A io.cozy.bank.accounts is being destroyed')
    })
