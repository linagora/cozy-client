# cozy-client

## Namespaces

*   [manifest](modules/manifest.md)
*   [models](modules/models.md)

## Classes

*   [Association](classes/Association.md)
*   [BlockedCozyError](classes/BlockedCozyError.md)
*   [BulkEditError](classes/BulkEditError.md)
*   [CozyClient](classes/CozyClient.md)
*   [CozyLink](classes/CozyLink.md)
*   [CozyProvider](classes/CozyProvider.md)
*   [DataProxyLink](classes/DataProxyLink.md)
*   [HasMany](classes/HasMany.md)
*   [HasManyInPlace](classes/HasManyInPlace.md)
*   [HasManyTriggers](classes/HasManyTriggers.md)
*   [HasOne](classes/HasOne.md)
*   [HasOneInPlace](classes/HasOneInPlace.md)
*   [InvalidCozyUrlError](classes/InvalidCozyUrlError.md)
*   [InvalidProtocolError](classes/InvalidProtocolError.md)
*   [InvalidRedirectLinkError](classes/InvalidRedirectLinkError.md)
*   [Query](classes/Query.md)
*   [QueryDefinition](classes/QueryDefinition.md)
*   [Registry](classes/Registry.md)
*   [StackLink](classes/StackLink.md)
*   [WebFlagshipLink](classes/WebFlagshipLink.md)

## Variables

### defaultPerformanceApi

> `const` **defaultPerformanceApi**: `PerformanceAPI`

Defined in: [performances/defaultPerformanceApi.js:2](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/performances/defaultPerformanceApi.js#L2)

***

### fetchPolicies

> `const` **fetchPolicies**: `object`

Defined in: [policies.js:11](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/policies.js#L11)

Use those fetch policies with `<Query />` to limit the number of re-fetch.

*Type Declaration*

##### noFetch

> **noFetch**: () => `boolean`

Fetch policy that deactivates any fetching.

*Returns*

`boolean`

##### olderThan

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

*Example*

    import { fetchPolicies } from 'cozy-client'
    const olderThan30s = fetchPolicies.olderThan(30 * 1000)
    <Query fetchPolicy={olderThan30s} />

***

### Mutations

> `const` **Mutations**: `object`

Defined in: [queries/dsl.js:562](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L562)

*Type Declaration*

##### addReferencedBy

> **addReferencedBy**: (`document`, `referencedDocuments`) => `object`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |
| `referencedDocuments` | `any` |

*Returns*

`object`

###### document

> **document**: `any`

###### mutationType

> **mutationType**: `"ADD_REFERENCED_BY"` = `MutationTypes.ADD_REFERENCED_BY`

###### referencedDocuments

> **referencedDocuments**: `any`

##### addReferencesTo

> **addReferencesTo**: (`document`, `referencedDocuments`) => `object`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |
| `referencedDocuments` | `any` |

*Returns*

`object`

###### document

> **document**: `any`

###### mutationType

> **mutationType**: `"ADD_REFERENCES_TO"` = `MutationTypes.ADD_REFERENCES_TO`

###### referencedDocuments

> **referencedDocuments**: `any`

##### createDocument

> **createDocument**: (`document`) => `object`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |

*Returns*

`object`

###### document

> **document**: `any`

###### mutationType

> **mutationType**: `"CREATE_DOCUMENT"` = `MutationTypes.CREATE_DOCUMENT`

##### createDocuments

> **createDocuments**: (`documents`) => `object`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `documents` | `any` |

*Returns*

`object`

###### documents

> **documents**: `any`

###### mutationType

> **mutationType**: `"CREATE_DOCUMENTS"` = `MutationTypes.CREATE_DOCUMENTS`

##### deleteDocument

> **deleteDocument**: (`document`) => `object`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |

*Returns*

`object`

###### document

> **document**: `any`

###### mutationType

> **mutationType**: `"DELETE_DOCUMENT"` = `MutationTypes.DELETE_DOCUMENT`

##### deleteDocuments

> **deleteDocuments**: (`documents`) => `object`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `documents` | `any` |

*Returns*

`object`

###### documents

> **documents**: `any`

###### mutationType

> **mutationType**: `"DELETE_DOCUMENTS"` = `MutationTypes.DELETE_DOCUMENTS`

##### removeReferencedBy

> **removeReferencedBy**: (`document`, `referencedDocuments`) => `object`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |
| `referencedDocuments` | `any` |

*Returns*

`object`

###### document

> **document**: `any`

###### mutationType

> **mutationType**: `"REMOVE_REFERENCED_BY"` = `MutationTypes.REMOVE_REFERENCED_BY`

###### referencedDocuments

> **referencedDocuments**: `any`

##### removeReferencesTo

> **removeReferencesTo**: (`document`, `referencedDocuments`) => `object`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |
| `referencedDocuments` | `any` |

*Returns*

`object`

###### document

> **document**: `any`

###### mutationType

> **mutationType**: `"REMOVE_REFERENCES_TO"` = `MutationTypes.REMOVE_REFERENCES_TO`

###### referencedDocuments

> **referencedDocuments**: `any`

##### updateDocument

> **updateDocument**: (`document`) => `object`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |

*Returns*

`object`

###### document

> **document**: `any`

###### mutationType

> **mutationType**: `"UPDATE_DOCUMENT"` = `MutationTypes.UPDATE_DOCUMENT`

##### updateDocuments

> **updateDocuments**: (`documents`) => `object`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `documents` | `any` |

*Returns*

`object`

###### documents

> **documents**: `any`

###### mutationType

> **mutationType**: `"UPDATE_DOCUMENTS"` = `MutationTypes.UPDATE_DOCUMENTS`

##### uploadFile

> **uploadFile**: (`file`, `dirPath`) => `object`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `file` | `any` |
| `dirPath` | `any` |

*Returns*

`object`

###### dirPath

> **dirPath**: `any`

###### file

> **file**: `any`

###### mutationType

> **mutationType**: `"UPLOAD_FILE"` = `MutationTypes.UPLOAD_FILE`

***

### MutationTypes

> `const` **MutationTypes**: `object`

Defined in: [queries/dsl.js:576](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L576)

*Type Declaration*

##### ADD_REFERENCED_BY

> **ADD_REFERENCED_BY**: `"ADD_REFERENCED_BY"`

##### ADD_REFERENCES_TO

> **ADD_REFERENCES_TO**: `"ADD_REFERENCES_TO"`

##### CREATE_DOCUMENT

> **CREATE_DOCUMENT**: `"CREATE_DOCUMENT"`

##### CREATE_DOCUMENTS

> **CREATE_DOCUMENTS**: `"CREATE_DOCUMENTS"`

##### DELETE_DOCUMENT

> **DELETE_DOCUMENT**: `"DELETE_DOCUMENT"`

##### DELETE_DOCUMENTS

> **DELETE_DOCUMENTS**: `"DELETE_DOCUMENTS"`

##### REMOVE_REFERENCED_BY

> **REMOVE_REFERENCED_BY**: `"REMOVE_REFERENCED_BY"`

##### REMOVE_REFERENCES_TO

> **REMOVE_REFERENCES_TO**: `"REMOVE_REFERENCES_TO"`

##### UPDATE_DOCUMENT

> **UPDATE_DOCUMENT**: `"UPDATE_DOCUMENT"`

##### UPDATE_DOCUMENTS

> **UPDATE_DOCUMENTS**: `"UPDATE_DOCUMENTS"`

##### UPLOAD_FILE

> **UPLOAD_FILE**: `"UPLOAD_FILE"`

***

### RealTimeQueries

> **RealTimeQueries**: `MemoExoticComponent`<(`options`) => `null`>

Defined in: [RealTimeQueries.jsx:64](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/RealTimeQueries.jsx#L64)

***

### webPerformanceApi

> `const` **webPerformanceApi**: `PerformanceAPI`

Defined in: [performances/webPerformanceApi.js:42](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/performances/webPerformanceApi.js#L42)

## Functions

### cancelable()

> **cancelable**(`promise`): `CancelablePromise`

Defined in: [utils.js:18](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/utils.js#L18)

Wraps a promise so that it can be canceled

Rejects with canceled: true as soon as cancel is called

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `promise` | `Promise`<`any`> | Promise |

*Returns*

`CancelablePromise`

*   Promise with .cancel method

***

### createFakeClient()

> **createFakeClient**(`options?`): [`CozyClient`](classes/CozyClient.md)

Defined in: [mock.js:92](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/mock.js#L92)

Creates a client with pre-filled store
This can be useful for demo in documentation (e.g. storybook)

*   client.{query,save} are replaced with empty functions
*   client.stackClient.fetchJSON is replaced with empty functions

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | { `clientFunctions?`: `any`; `clientOptions?`: `any`; `queries?`: `any`; `remote?`: `any`; } | Options |
| `options.clientFunctions?` | `any` | Functions to overide client functions useful for testing |
| `options.clientOptions?` | `any` | Options passed to the client |
| `options.queries?` | `any` | Prefill queries inside the store |
| `options.remote?` | `any` | Mock data from the server |

*Returns*

[`CozyClient`](classes/CozyClient.md)

***

### createMockClient()

> **createMockClient**(`options?`): [`CozyClient`](classes/CozyClient.md)

Defined in: [mock.js:48](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/mock.js#L48)

Creates a client suitable for use in tests

*   client.{query,save} are mocked
*   client.stackClient.fetchJSON is mocked

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | { `clientFunctions?`: `any`; `clientOptions?`: `any`; `queries?`: `any`; `remote?`: `any`; } | Options |
| `options.clientFunctions?` | `any` | Functions to overide client functions |
| `options.clientOptions?` | `any` | Options passed to the client |
| `options.queries?` | `any` | Prefill queries inside the store |
| `options.remote?` | `any` | Mock data from the server |

*Returns*

[`CozyClient`](classes/CozyClient.md)

***

### deconstructCozyWebLinkWithSlug()

> **deconstructCozyWebLinkWithSlug**(`webLink`, `subDomainType?`): `CozyLinkData`

Defined in: [helpers/urlHelper.js:64](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/helpers/urlHelper.js#L64)

Deconstruct the given link in order to retrieve useful data like Cozy's name, domain, or slug

The given link MUST contain a slug

*Parameters*

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `webLink` | `string` | `undefined` | link to deconstruct. It should be a link from a Cozy and containing a slug |
| `subDomainType?` | `SubdomainType` | `'flat'` | whether the cozy is using flat or nested subdomains. |

*Returns*

`CozyLinkData`

Deconstructed link

***

### deconstructRedirectLink()

> **deconstructRedirectLink**(`redirectLink`): `RedirectLinkData`

Defined in: [helpers/urlHelper.js:131](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/helpers/urlHelper.js#L131)

Deconstruct the given redirect link in order to retrieve slug, pathname and hash

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `redirectLink` | `string` | redirect link to deconstruct (i.e. 'drive/public/#/folder/SOME_ID') |

*Returns*

`RedirectLinkData`

Deconstructed link

*Throws*

Thrown when the slug is invalid or the hash is not a path inside the app (it must start with a single '/', also once dot segments are resolved, and contain no backslash, tab or newline)

***

### dehydrate()

> **dehydrate**(`document`): `object`

Defined in: [helpers/dehydrateHelper.js:3](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/helpers/dehydrateHelper.js#L3)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |

*Returns*

`object`

***

### dispatchCreate()

> **dispatchCreate**(`client`, `doctype`, `couchDBDoc`, `options?`): `Promise`<`void`>

Defined in: [store/realtime.js:80](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/store/realtime.js#L80)

Dispatches a create action for a document to update CozyClient store from realtime callbacks.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](classes/CozyClient.md) | CozyClient instance |
| `doctype` | `string` | Doctype of the document to create |
| `couchDBDoc` | `CouchDBDocument` | Document to create |
| `options?` | `DispatchOptions` | Options |

*Returns*

`Promise`<`void`>

***

### dispatchDelete()

> **dispatchDelete**(`client`, `doctype`, `couchDBDoc`, `options?`): `Promise`<`void`>

Defined in: [store/realtime.js:124](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/store/realtime.js#L124)

Dispatches a delete action for a document to update CozyClient store from realtime callbacks.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](classes/CozyClient.md) | CozyClient instance |
| `doctype` | `string` | Doctype of the document to create |
| `couchDBDoc` | `CouchDBDocument` | Document to create |
| `options?` | `DispatchOptions` | Options |

*Returns*

`Promise`<`void`>

***

### dispatchUpdate()

> **dispatchUpdate**(`client`, `doctype`, `couchDBDoc`, `options?`): `Promise`<`void`>

Defined in: [store/realtime.js:102](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/store/realtime.js#L102)

Dispatches a update action for a document to update CozyClient store from realtime callbacks.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](classes/CozyClient.md) | CozyClient instance |
| `doctype` | `string` | Doctype of the document to create |
| `couchDBDoc` | `CouchDBDocument` | Document to create |
| `options?` | `DispatchOptions` | Options |

*Returns*

`Promise`<`void`>

***

### ensureFirstSlash()

> **ensureFirstSlash**(`path`): `any`

Defined in: [helpers/urlHelper.js:1](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/helpers/urlHelper.js#L1)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `path` | `any` |

*Returns*

`any`

***

### fetchRegistrationDetails()

> **fetchRegistrationDetails**(`url`): `Promise`<`RegistrationDetails`>

Defined in: [helpers/urlHelper.js:434](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/helpers/urlHelper.js#L434)

registrationDetails - Get the root URL and prelogin info of a Cozy from more
precise ones

The goal is to allow users to use any URL copied from their browser as their
Cozy URL rather than trying to explain to them what we expect (e.g. when
requesting the Cozy URL to connect an app).
If we can't get the root URL either because there's no Cozy or the domain
does not exist or anything else, we'll throw an InvalidCozyUrlError.
Also, since we communicate only via HTTP or HTTPS, we'll throw an
InvalidProtocolError if any other protocol is used.

This function expects a fully qualified URL thus with a protocol and a valid
hostname. If your application accepts Cozy intances as input (e.g. `claude`
when the Cozy can be found at `https://claude.mycozy.cloud`), it is your
responsibility to add the appropriate domain to the hostname before calling
this function.

Examples:

1.  getting the root URL when your user gives you its instance name

const userInput = 'claude'
const details = await fetchRegistrationDetails(new URL(`https://${userInput}.mycozy.cloud`))
// → returns { rootUrl: new URL('https://claude.mycozy.cloud'), isOIDC: false }

2.  getting the root URL when your user gives you a Cozy Drive URL

const userInput = 'https://claude-drive.mycozy.cloud/#/folder/io.cozy.files.root-dir'
const rootUrl = await fetchRegistrationDetails(new URL(userInput))
// → returns { rootUrl: new URL('https://claude.mycozy.cloud'), isOIDC: false }

3.  getting the root URL when the Cozy uses nested sub-domains

const userInput = 'http://photos.camille.nimbus.com:8080/#/album/1234567890'
const rootCozyUrl = await fetchRegistrationDetails(new URL(userInput))
// → returns { rootUrl: new URL('http://camille.nimbus.com:8080'), isOIDC: false }

4.  getting the root URL when your user gives you an instance from OIDC partners

const details = await fetchRegistrationDetails(new URL(`https://alice.someoidcpartener.com`))
// → returns { rootUrl: new URL('https://alice.someoidcpartener.com'), isOIDC: true }

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `url` | `URL` | The URL from which we'll try to get the root Cozy URL |

*Returns*

`Promise`<`RegistrationDetails`>

The root Cozy URL

***

### generateWebLink()

> **generateWebLink**(`options`): `string`

Defined in: [helpers/urlHelper.js:27](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/helpers/urlHelper.js#L27)

generateWebLink - Construct a link to a web app

This function does not get its cozy url from a CozyClient instance so it can
be used to build urls that point to other Cozies than the user's own Cozy.
This is useful when pointing to the Cozy of the owner of a shared note for
example.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | { `cozyUrl`: `string`; `hash?`: `string`; `pathname?`: `string`; `searchParams?`: `any`\[]; `slug?`: `string`; `subDomainType?`: `string`; } | Object of options |
| `options.cozyUrl` | `string` | Base URL of the cozy, eg. cozy.tools or test.mycozy.cloud |
| `options.hash?` | `string` | Path inside the app, eg. /files/test.jpg |
| `options.pathname?` | `string` | Path to a specific part of the app, eg. /public |
| `options.searchParams?` | `any`\[] | Array of search parameters as \[key, value] arrays, eg. \['username', 'bob'] |
| `options.slug?` | `string` | Slug of the app |
| `options.subDomainType?` | `string` | Whether the cozy is using flat or nested subdomains. Defaults to flat. |

*Returns*

`string`

Generated URL

***

### getDoctypeFromOperation()

> **getDoctypeFromOperation**(`operation`): `any`

Defined in: [queries/dsl.js:534](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L534)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `operation` | `any` |

*Returns*

`any`

***

### getQueryFromState()

> **getQueryFromState**(`state`, `queryId`): `any`

Defined in: [store/stateHelpers.js:22](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/store/stateHelpers.js#L22)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `state` | `any` |
| `queryId` | `any` |

*Returns*

`any`

***

### getReferencedBy()

> **getReferencedBy**(`file`, `referencedBy`): `Reference`\[]

Defined in: [associations/helpers.js:134](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/helpers.js#L134)

Get array of reference by an specific doctype

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](modules/models.paper.md#iocozyfile) | io.cozy.files document |
| `referencedBy` | `string` | Doctype where document is referenced |

*Returns*

`Reference`\[]

Array of references found

***

### getReferencedById()

> **getReferencedById**(`file`, `referencedBy`, `referencedId`): `Reference`\[]

Defined in: [associations/helpers.js:148](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/helpers.js#L148)

Get array of reference by an specific doctype and a specific Id of that reference

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](modules/models.paper.md#iocozyfile) | io.cozy.files document |
| `referencedBy` | `string` | Doctype where document is referenced |
| `referencedId` | `string` | Id of the referenced document |

*Returns*

`Reference`\[]

Array of the reference found

***

### hasQueriesBeenLoaded()

> **hasQueriesBeenLoaded**(`queriesResults`): `boolean`

Defined in: [utils.js:68](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/utils.js#L68)

Returns whether queries have been loaded at least once

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `queriesResults` | `any` |

*Returns*

`boolean`

***

### hasQueryBeenLoaded()

> **hasQueryBeenLoaded**(`col`): `any`

Defined in: [utils.js:52](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/utils.js#L52)

Returns whether a query has been loaded at least once

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `col` | `any` |

*Returns*

`any`

***

### isInAppPath()

> **isInAppPath**(`path`): `boolean`

Defined in: [helpers/urlHelper.js:110](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/helpers/urlHelper.js#L110)

Check that a path taken from a URL (a query parameter, the hash of a
redirect link) stays inside the app once given to a router's navigate()

The path must start with a single '/', also once dot segments are resolved,
and contain no backslash, tab or newline: react-router 6 resolves '//host'
and '/\host' to another origin, and URL parsing drops tabs and newlines
('/\t/host') and resolves dot segments ('/..//host', '/%2e%2e//host').

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `path` | `any` | Path to check |

*Returns*

`boolean`

true if the path is a non-empty string that stays inside the app, false otherwise (including an empty or missing path)

***

### isQueriesLoading()

> **isQueriesLoading**(`queriesResults`): `boolean`

Defined in: [utils.js:59](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/utils.js#L59)

Returns whether the result of queries are loading

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `queriesResults` | `any` |

*Returns*

`boolean`

***

### isQueryLoading()

> **isQueryLoading**(`col`): `boolean`

Defined in: [utils.js:41](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/utils.js#L41)

Returns whether the result of a query (given via queryConnect or Query)
is loading.

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `col` | `any` |

*Returns*

`boolean`

***

### isReferencedBy()

> **isReferencedBy**(`file`, `referencedBy`): `boolean`

Defined in: [associations/helpers.js:102](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/helpers.js#L102)

Checks if the file is referenced by a specific doctype

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](modules/models.paper.md#iocozyfile) | io.cozy.files document |
| `referencedBy` | `string` | Doctype where document is referenced |

*Returns*

`boolean`

If a reference is found

***

### isReferencedById()

> **isReferencedById**(`file`, `referencedBy`, `referencedId`): `boolean`

Defined in: [associations/helpers.js:117](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/helpers.js#L117)

Checks if the file is referenced by a specific doctype and a specific Id of that reference

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](modules/models.paper.md#iocozyfile) | io.cozy.files document |
| `referencedBy` | `string` | Doctype where document is referenced |
| `referencedId` | `string` | Id of the referenced document |

*Returns*

`boolean`

If a reference is found

***

### Q()

> **Q**(`doctype`): [`QueryDefinition`](classes/QueryDefinition.md)

Defined in: [queries/dsl.js:437](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L437)

Helper to create a QueryDefinition. Recommended way to create
query definitions.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doctype` | `string` | Doctype of the query definition |

*Returns*

[`QueryDefinition`](classes/QueryDefinition.md)

*Example*

    import { Q } from 'cozy-client'

    const qDef = Q('io.cozy.todos').where({ _id: '1234' })

***

### queryConnect()

> **queryConnect**(`querySpecs`): `Function`

Defined in: [hoc.jsx:74](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hoc.jsx#L74)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `querySpecs` | `any` | Definition of the queries |

*Returns*

`Function`

*   HOC to apply to a component

*Description*

HOC creator to connect component to several queries in a declarative manner

***

### queryConnectFlat()

> **queryConnectFlat**(`querySpecs`): `Function`

Defined in: [hoc.jsx:90](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hoc.jsx#L90)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `querySpecs` | `any` | Definition of the queries |

*Returns*

`Function`

*   HOC to apply to a component

*Description*

HOC creator to connect component to several queries in a declarative manner
The only difference with queryConnect is that it does not wrap the component in N component
if there are N queries, only 1 extra level of nesting is introduced.

***

### resolveForceLink()

> **resolveForceLink**(`options?`): `string`

Defined in: [links/forceLink.js:18](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/links/forceLink.js#L18)

**`Internal`**

Resolves the effective forceLink target, mapping the deprecated forceStack option onto forceLink:'stack'.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | { `forceLink?`: `string`; `forceStack?`: `boolean`; } | Query options |
| `options.forceLink?` | `string` | - |
| `options.forceStack?` | `boolean` | - |

*Returns*

`string`

***

### rootCozyUrl()

> **rootCozyUrl**(`url`): `Promise`<`URL`>

Defined in: [helpers/urlHelper.js:305](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/helpers/urlHelper.js#L305)

rootCozyUrl - Get the root URL of a Cozy from more precise ones

The goal is to allow users to use any URL copied from their browser as their
Cozy URL rather than trying to explain to them what we expect (e.g. when
requesting the Cozy URL to connect an app).
If we can't get the root URL either because there's no Cozy or the domain
does not exist or anything else, we'll throw an InvalidCozyUrlError.
Also, since we communicate only via HTTP or HTTPS, we'll throw an
InvalidProtocolError if any other protocol is used.

This function expects a fully qualified URL thus with a protocol and a valid
hostname. If your application accepts Cozy intances as input (e.g. `claude`
when the Cozy can be found at `https://claude.mycozy.cloud`), it is your
responsibility to add the appropriate domain to the hostname before calling
this function.

Examples:

1.  getting the root URL when your user gives you its instance name

const userInput = 'claude'
const rootUrl = await rootCozyUrl(new URL(`https://${userInput}.mycozy.cloud`))
// → returns new URL('https://claude.mycozy.cloud')

2.  getting the root URL when your user gives you a Cozy Drive URL

const userInput = 'https://claude-drive.mycozy.cloud/#/folder/io.cozy.files.root-dir'
const rootUrl = await rootCozyUrl(new URL(userInput))
// → returns new URL('https://claude.mycozy.cloud')

3.  getting the root URL when the Cozy uses nested sub-domains

const userInput = 'http://photos.camille.nimbus.com:8080/#/album/1234567890'
const rootCozyUrl = await rootCozyUrl(new URL(userInput))
// → returns new URL('http://camille.nimbus.com:8080')

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `url` | `URL` | The URL from which we'll try to get the root Cozy URL |

*Returns*

`Promise`<`URL`>

The root Cozy URL

***

### useAppLinkWithStoreFallback()

> **useAppLinkWithStoreFallback**(`slug`, `client`, `path?`): `object`

Defined in: [hooks/useAppLinkWithStoreFallback.jsx:9](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hooks/useAppLinkWithStoreFallback.jsx#L9)

*Parameters*

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `slug` | `any` | `undefined` |
| `client` | `any` | `undefined` |
| `path?` | `string` | `''` |

*Returns*

`object`

##### fetchStatus

> **fetchStatus**: `string`

##### isInstalled

> **isInstalled**: `boolean`

##### url

> **url**: `any`

***

### useAppsInMaintenance()

> **useAppsInMaintenance**(): `AppInMaintenance`\[]

Defined in: [hooks/useAppsInMaintenance.jsx:18](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hooks/useAppsInMaintenance.jsx#L18)

Returns all apps in maintenance

*Returns*

`AppInMaintenance`\[]

An array with all apps in maintenance

***

### useCapabilities()

> **useCapabilities**(`client`): `object`

Defined in: [hooks/useCapabilities.jsx:5](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hooks/useCapabilities.jsx#L5)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `client` | `any` |

*Returns*

`object`

##### capabilities

> **capabilities**: `undefined`

##### fetchStatus

> **fetchStatus**: `string`

***

### useClient()

> **useClient**(): [`CozyClient`](classes/CozyClient.md)

Defined in: [hooks/useClient.js:10](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hooks/useClient.js#L10)

Returns the cozy client from the context

*Returns*

[`CozyClient`](classes/CozyClient.md)

*   Current cozy client

***

### useFetchHomeShortcuts()

> **useFetchHomeShortcuts**(): `any`\[]

Defined in: [hooks/useFetchHomeShortcuts.jsx:7](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hooks/useFetchHomeShortcuts.jsx#L7)

*Returns*

`any`\[]

***

### useFetchShortcut()

> **useFetchShortcut**(`client`, `id`, `driveId?`): `object`

Defined in: [hooks/useFetchShortcut.jsx:24](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hooks/useFetchShortcut.jsx#L24)

Fetch a shortcut and the icon to display for it.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](classes/CozyClient.md) | A CozyClient instance |
| `id` | `string` | The shortcut file id |
| `driveId?` | `string` | Id of the shared drive the shortcut belongs to |

*Returns*

`object`

##### fetchStatus

> **fetchStatus**: `string`

##### shortcutImg

> **shortcutImg**: `any`

##### shortcutInfos

> **shortcutInfos**: `any`

***

### useInstanceInfo()

> **useInstanceInfo**(): `InstanceInfo`

Defined in: [hooks/useInstanceInfo.js:11](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hooks/useInstanceInfo.js#L11)

Retrieve intance info like context, uuid, disk usage etc

*Returns*

`InstanceInfo`

***

### useMutation()

> **useMutation**(`__namedParameters?`): `UseMutationReturnValue`

Defined in: [hooks/useMutation.jsx:11](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hooks/useMutation.jsx#L11)

This hook manages the state during the saving of a document

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `__namedParameters?` | { `onError?`: `any`; `onSuccess?`: `any`; } |
| `__namedParameters.onError?` | `any` |
| `__namedParameters.onSuccess?` | `any` |

*Returns*

`UseMutationReturnValue`

***

### useQueries()

> **useQueries**(`querySpecs`): `object`

Defined in: [hooks/useQuery.js:95](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hooks/useQuery.js#L95)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `querySpecs` | `any` |

*Returns*

`object`

***

### useQuery()

> **useQuery**(`queryDefinition`, `options`): `UseQueryReturnValue`

Defined in: [hooks/useQuery.js:30](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hooks/useQuery.js#L30)

Fetches a queryDefinition and returns the queryState

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `queryDefinition` | [`QueryDefinition`](classes/QueryDefinition.md) | (() => [`QueryDefinition`](classes/QueryDefinition.md)) | Definition created with Q() |
| `options` | `QueryOptions` | Options created with Q() |

*Returns*

`UseQueryReturnValue`

***

### useQueryAll()

> **useQueryAll**(`queryDefinition`, `options`): `UseQueryReturnValue`

Defined in: [hooks/useQueryAll.jsx:14](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hooks/useQueryAll.jsx#L14)

Fetches a queryDefinition and run fetchMore on the query until the query is fully loaded

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `queryDefinition` | [`QueryDefinition`](classes/QueryDefinition.md) | Definition created with Q() |
| `options` | `QueryOptions` | Options created with Q() |

*Returns*

`UseQueryReturnValue`

***

### useSettings()

> **useSettings**<`T`>(`slug`, `keys`): `UseSettingsReturnValue`<`T`>

Defined in: [hooks/useSetting.js:24](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hooks/useSetting.js#L24)

Query the cozy-app settings corresponding to the given slug and
return:

*   the values corresponding to the given `keys`
*   the `save()` method that can be used to edit the setting's value
*   the query that manages the state during the fetching of the setting
*   the mutation that manages the state during the saving of the setting

*Type Parameters*

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-t"></a> `T` *extends* `string` |  |

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `slug` | `string` | the cozy-app's slug containing the setting (special cases are: 'instance' for global settings and 'passwords' for bitwarden settings) |
| `keys` | `T`\[] | The name of the setting to retrieve |

*Returns*

`UseSettingsReturnValue`<`T`>

***

### withClient()

> **withClient**(`WrappedComponent`): `Function`

Defined in: [hoc.jsx:16](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/hoc.jsx#L16)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `WrappedComponent` | `Component`<`any`, `any`, `any`> | wrapped component |

*Returns*

`Function`

*   Component that will receive client as prop

*Description*

HOC to provide client from context as prop

***

### withMutation()

> **withMutation**(`mutation`, `options?`): `Function`

Defined in: [withMutation.jsx:8](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/withMutation.jsx#L8)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `mutation` | `any` |
| `options?` | { } |

*Returns*

`Function`

***

### ~~withMutations()~~

> **withMutations**(...`mutations`): `Function`

Defined in: [withMutations.jsx:24](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/withMutations.jsx#L24)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`mutations` | `Function`\[] | One ore more mutations, which are function taking CozyClient as parameter and returning an object containing one or more mutations as attributes. |

*Returns*

`Function`

*   Component that will receive mutations as props

*Description*

HOC to provide mutations to components. Needs client in context or as prop.

*Deprecated*

Prefer to use withClient and access directly the client.
