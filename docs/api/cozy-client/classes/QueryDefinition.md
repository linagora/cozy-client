[cozy-client](../README.md) / QueryDefinition

# Class: QueryDefinition

Defined in: [queries/dsl.js:35](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L35)

Chainable API to create query definitions to retrieve documents
from a Cozy. `QueryDefinition`s are sent to links.

## Constructors

### Constructor

> **new QueryDefinition**(`options?`): `QueryDefinition`

Defined in: [queries/dsl.js:56](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L56)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | { `bookmark?`: `string`; `cursor?`: `CouchDBViewCursor`; `doctype?`: `string`; `fields?`: `string`\[]; `id?`: `string`; `ids?`: `string`\[]; `includes?`: `string`\[]; `indexedFields?`: `string`\[]; `limit?`: `number`; `partialFilter?`: `MangoPartialFilter`; `referenced?`: `CozyClientDocument`; `selector?`: `MangoSelector`; `sharingId?`: `string`; `skip?`: `number`; `sort?`: `any`\[]; } | Initial options for the query definition |
| `options.bookmark?` | `string` | The bookmark to paginate mango queries. |
| `options.cursor?` | `CouchDBViewCursor` | The cursor to paginate views. |
| `options.doctype?` | `string` | The doctype of the doc. |
| `options.fields?` | `string`\[] | The fields to return. |
| `options.id?` | `string` | The id of the doc. |
| `options.ids?` | `string`\[] | The ids of the docs. |
| `options.includes?` | `string`\[] | The docs to include. |
| `options.indexedFields?` | `string`\[] | The fields to index. |
| `options.limit?` | `number` | The document's limit to return. |
| `options.partialFilter?` | `MangoPartialFilter` | The partial index definition to filter docs. |
| `options.referenced?` | `CozyClientDocument` | The referenced document. |
| `options.selector?` | `MangoSelector` | The selector to query the docs. |
| `options.sharingId?` | `string` | The id of the sharing |
| `options.skip?` | `number` | The number of docs to skip. |
| `options.sort?` | `any`\[] | The sorting params. |

*Returns*

`QueryDefinition`

## Properties

### bookmark

> **bookmark**: `string`

Defined in: [queries/dsl.js:70](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L70)

***

### cursor

> **cursor**: `CouchDBViewCursor`

Defined in: [queries/dsl.js:69](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L69)

***

### doctype

> **doctype**: `string`

Defined in: [queries/dsl.js:57](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L57)

***

### fields

> **fields**: `string`\[]

Defined in: [queries/dsl.js:61](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L61)

***

### id

> **id**: `string`

Defined in: [queries/dsl.js:58](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L58)

***

### ids

> **ids**: `string`\[]

Defined in: [queries/dsl.js:59](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L59)

***

### includes

> **includes**: `string`\[]

Defined in: [queries/dsl.js:65](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L65)

***

### indexedFields

> **indexedFields**: `string`\[]

Defined in: [queries/dsl.js:62](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L62)

***

### limit

> **limit**: `number`

Defined in: [queries/dsl.js:67](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L67)

***

### partialFilter

> **partialFilter**: `MangoPartialFilter`

Defined in: [queries/dsl.js:63](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L63)

***

### referenced

> **referenced**: `CozyClientDocument`

Defined in: [queries/dsl.js:66](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L66)

***

### selector

> **selector**: `MangoSelector`

Defined in: [queries/dsl.js:60](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L60)

***

### sharingId

> **sharingId**: `string`

Defined in: [queries/dsl.js:71](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L71)

***

### skip

> **skip**: `number`

Defined in: [queries/dsl.js:68](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L68)

***

### sort

> **sort**: `any`\[]

Defined in: [queries/dsl.js:64](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L64)

## Methods

### checkSelectFields()

> **checkSelectFields**(`obj`): `void`

Defined in: [queries/dsl.js:161](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L161)

Check if the selected fields are all included in the selectors

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `PartialQueryDefinition` | A partial QueryDefinition to check |

*Returns*

`void`

***

### checkSelector()

> **checkSelector**(`selector`): `void`

Defined in: [queries/dsl.js:124](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L124)

Checks the selector predicates.

It is useful to warn the developer when a partial index might be used.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `selector` | `MangoSelector` | The selector definition |

*Returns*

`void`

***

### checkSortOrder()

> **checkSortOrder**(`obj`): `void`

Defined in: [queries/dsl.js:85](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L85)

Checks if the sort order matches the index' fields order.

When sorting with CouchDB, it is required to:

*   use indexed fields
*   keep the same order than the indexed fields.

See https://docs.cozy.io/en/tutorials/data/queries/#sort-data-with-mango

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `PartialQueryDefinition` | A partial QueryDefinition to check |

*Returns*

`void`

***

### effectiveRecipients()

> **effectiveRecipients**(`fileId`, `options?`): `QueryDefinition`

Defined in: [queries/dsl.js:386](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L386)

Query all recipients who can access a file or folder, either through a
direct sharing on the target or through a sharing inherited from an ancestor.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fileId` | `string` | The target file or folder id |
| `options?` | { `driveId?`: `string`; } | Query options; driveId scopes a shared drive and defaults to null |
| `options.driveId?` | `string` | - |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### getById()

> **getById**(`id`): `QueryDefinition`

Defined in: [queries/dsl.js:188](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L188)

Query a single document on its id.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `id` | `string` | The document id. |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### getByIds()

> **getByIds**(`ids`): `QueryDefinition`

Defined in: [queries/dsl.js:201](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L201)

Query several documents on their ids.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `ids` | `any`\[] | The documents ids. |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### include()

> **include**(`includes`): `QueryDefinition`

Defined in: [queries/dsl.js:281](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L281)

Includes documents having a relationships with the ones queried.
For example, query albums including the photos.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `includes` | `any`\[] | The documents to include. |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### indexFields()

> **indexFields**(`indexedFields`): `QueryDefinition`

Defined in: [queries/dsl.js:237](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L237)

Specify which fields should be indexed. This prevent the automatic indexing of the mango fields.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `indexedFields` | `any`\[] | The fields to index. |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### limitBy()

> **limitBy**(`limit`): `QueryDefinition`

Defined in: [queries/dsl.js:294](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L294)

Maximum number of documents returned, useful for pagination. Default is 100.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `limit` | `number` | The document's limit. |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### offset()

> **offset**(`skip`): `QueryDefinition`

Defined in: [queries/dsl.js:311](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L311)

Skip the first ‘n’ documents, where ‘n’ is the value specified.

Beware, this [performs badly](http://docs.couchdb.org/en/stable/ddocs/views/pagination.html#paging-alternate-method) on view's index.
Prefer cursor-based pagination in such situation.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `skip` | `number` | The number of documents to skip. |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### offsetBookmark()

> **offsetBookmark**(`bookmark`): `QueryDefinition`

Defined in: [queries/dsl.js:349](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L349)

Use [bookmark](https://docs.couchdb.org/en/2.2.0/api/database/find.html#pagination) pagination.
Note this only applies for mango-queries (not views) and is way more efficient than skip pagination.
The bookmark is a string returned by the \_find response and can be seen as a pointer in
the index for the next query.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `bookmark` | `string` | The bookmark to continue a previous paginated query. |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### offsetCursor()

> **offsetCursor**(`cursor`): `QueryDefinition`

Defined in: [queries/dsl.js:331](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L331)

Use [cursor-based](https://docs.cozy.io/en/cozy-stack/jsonapi/#pagination) pagination.
*Warning*: this is only useful for views.
The cursor is a \[startkey, startkey_docid] array, where startkey is the view's key,
e.g. \["io.cozy.photos.albums", "album-id"] and startkey_docid is the id of
the starting document of the query, e.g. "file-id".
Use the last docid of each query as startkey_docid to paginate or leave blank for the first query.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `cursor` | `CouchDBViewCursor` | The cursor for pagination. |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### partialIndex()

> **partialIndex**(`partialFilter`): `QueryDefinition`

Defined in: [queries/dsl.js:251](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L251)

Specify a [partial index](https://docs.couchdb.org/en/stable/api/database/find.html#find-partial-indexes).
The filter must follow the same syntax than the selector.

A partial index includes a filter, used to select documents before the indexing.
You can find more information about partial indexes [here](https://docs.cozy.io/en/tutorials/data/advanced/#partial-indexes)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `partialFilter` | `any` | The filter definition. |

*Returns*

`QueryDefinition`

***

### referencedBy()

> **referencedBy**(`document`): `QueryDefinition`

Defined in: [queries/dsl.js:364](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L364)

Use the [file reference system](https://docs.cozy.io/en/cozy-stack/references-docs-in-vfs/)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `document` | `CozyClientDocument` | The reference document |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### select()

> **select**(`fields`): `QueryDefinition`

Defined in: [queries/dsl.js:225](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L225)

Specify which fields of each object should be returned. If it is omitted, the entire object is returned.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fields` | `any`\[] | The fields to return. |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### sharingById()

> **sharingById**(`id`): `QueryDefinition`

Defined in: [queries/dsl.js:374](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L374)

Use a sharingId to query documents coming from a sharing

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `id` | `string` | The sharing doc id |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### sortBy()

> **sortBy**(`sort`): `QueryDefinition`

Defined in: [queries/dsl.js:262](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L262)

Specify how to sort documents, following the [sort syntax](http://docs.couchdb.org/en/latest/api/database/find.html#find-sort)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `sort` | `any`\[] | The list of field name and direction pairs. |

*Returns*

`QueryDefinition`

The QueryDefinition object.

***

### toDefinition()

> **toDefinition**(): `object`

Defined in: [queries/dsl.js:403](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L403)

*Returns*

`object`

##### bookmark

> **bookmark**: `string`

##### cursor

> **cursor**: `CouchDBViewCursor`

##### doctype

> **doctype**: `string`

##### fields

> **fields**: `string`\[]

##### id

> **id**: `string`

##### ids

> **ids**: `string`\[]

##### includes

> **includes**: `string`\[]

##### indexedFields

> **indexedFields**: `string`\[]

##### limit

> **limit**: `number`

##### partialFilter

> **partialFilter**: `MangoPartialFilter`

##### referenced

> **referenced**: `CozyClientDocument`

##### selector

> **selector**: `MangoSelector`

##### sharingId

> **sharingId**: `string`

##### skip

> **skip**: `number`

##### sort

> **sort**: `any`\[]

***

### UNSAFE_noLimit()

> **UNSAFE_noLimit**(): `QueryDefinition`

Defined in: [queries/dsl.js:298](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L298)

*Returns*

`QueryDefinition`

***

### where()

> **where**(`selector`): `QueryDefinition`

Defined in: [queries/dsl.js:212](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/queries/dsl.js#L212)

Query documents with a [mango selector](http://docs.couchdb.org/en/latest/api/database/find.html#find-selectors).
Each field passed in the selector will be indexed, except if the indexField option is used.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `selector` | `MangoSelector` | The Mango selector. |

*Returns*

`QueryDefinition`

The QueryDefinition object.
