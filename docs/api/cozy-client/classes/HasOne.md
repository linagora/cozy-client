[cozy-client](../README.md) / HasOne

# Class: HasOne

Defined in: [associations/HasOne.js:7](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOne.js#L7)

**`Interface`**

Associations are used by components to access related store documents that are
linked in a document. They are also responsible for building the `QueryDefinition` that is
used by the client to automatically fetch relationship data.

Hydrated documents used by components come with Association instances.

## Description

Example: The schema defines an `author` relationship :

```js
const BOOK_SCHEMA = {
  relationships: {
     author: 'has-one'
  }
}
```

Hydrated `books` will have the `author` association instance under the `author` key.
Accessing `hydratedBook.author.data` gives you the author from the store, for example :

```json
{
  "name": "St-Exupery",
  "firstName": "Antoine",
  "_id": "antoine"
}
```

It is the responsibility of the relationship to decide how the relationship data is stored.
For example, here since we use the default `has-one` relationship, the relationship data
is stored in the `relationships` attribute of the original document (in our case here, our book
would be

```json
{
  "title": "Le petit prince",
  "relationships": {
    "author": {
      "data": {
        "doctype": "io.cozy.authors",
        "_id": "antoine"
      }
    }
  }
}
```

In the case of an "in-place" relationship, the relationship data is stored directly under the attribute named
by the relationship (in our case `author`). Our book would be

```json
{
    "title": "Le petit prince",
    "author": "antoine"
}
```

***

Each different type of Association may change:

*   `get raw`: how the relationship data is stored (either as per the JSON API spec or
    in a custom way)
*   `get data`: how the store documents are then fetched from the store to be added to
    the hydrated document (.data method). View components will access
    `hydratedDoc[relationshipName].data`.
*   `get query`: how to build the query to fetch related documents

## Extends

*   [`Association`](Association.md)

## Constructors

### Constructor

> **new HasOne**(`target`, `name`, `doctype`, `options`): `HasOne`

Defined in: [associations/Association.js:87](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L87)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `target` | `CozyClientDocument` | Original object containing raw data |
| `name` | `string` | Attribute under which the association is stored |
| `doctype` | `string` | Doctype of the documents managed by the association |
| `options` | { `dispatch`: `Function`; `get`: `Function`; `mutate`: `Function`; `query`: `Function`; `save`: `Function`; } | Options passed from the client |
| `options.dispatch` | `Function` | Store's dispatch, comes from the client |
| `options.get` | `Function` | Get a document from the store |
| `options.mutate` | `Function` | Execute client mutate |
| `options.query` | `Function` | Execute client query |
| `options.save` | `Function` | Execute client save |

*Returns*

`HasOne`

*Inherited from*

[`Association`](Association.md).[`constructor`](Association.md#constructor)

## Properties

### dispatch

> **dispatch**: `Function`

Defined in: [associations/Association.js:144](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L144)

Dispatch an action on the store.

*Inherited from*

[`Association`](Association.md).[`dispatch`](Association.md#dispatch)

***

### doctype

> **doctype**: `string`

Defined in: [associations/Association.js:109](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L109)

Doctype of the relationship

*Example*

```ts
'io.cozy.authors'
```

*Inherited from*

[`Association`](Association.md).[`doctype`](Association.md#doctype)

***

### get

> **get**: `Function`

Defined in: [associations/Association.js:116](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L116)

Returns the document from the store

*Inherited from*

[`Association`](Association.md).[`get`](Association.md#get)

***

### mutate

> **mutate**: `Function`

Defined in: [associations/Association.js:131](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L131)

**`Function`**

Performs a mutation on the relationship.

*Inherited from*

[`Association`](Association.md).[`mutate`](Association.md#mutate)

***

### name

> **name**: `string`

Defined in: [associations/Association.js:101](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L101)

The name of the relationship.

*Example*

```ts
'author'
```

*Inherited from*

[`Association`](Association.md).[`name`](Association.md#name)

***

### query

> **query**: `Function`

Defined in: [associations/Association.js:124](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L124)

**`Function`**

Performs a query to retrieve relationship documents.

*Param*

**queryDefinition**

*Inherited from*

[`Association`](Association.md).[`query`](Association.md#query)

***

### save

> **save**: `Function`

Defined in: [associations/Association.js:138](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L138)

Saves the relationship in store.

*Inherited from*

[`Association`](Association.md).[`save`](Association.md#save)

***

### target

> **target**: `CozyClientDocument`

Defined in: [associations/Association.js:94](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L94)

The original document declaring the relationship

*Inherited from*

[`Association`](Association.md).[`target`](Association.md#target)

## Accessors

### data

*Get Signature*

> **get** **data**(): `any`

Defined in: [associations/HasOne.js:12](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOne.js#L12)

Returns the document(s) from the store

For document with relationships stored as JSON API spec :

```js
const book = {
  title: 'Moby Dick',
  relationships: {
    author: {
      data: {
        doctype: 'io.cozy.authors',
        id: 'herman'
      }
    }
  }
 }
```

`data` will be

```json
{
  "_id": "herman"
  "_type": "io.cozy.authors",
  "firstName": "herman",
  "name": "Melville"
}
```

Derived `Association`s need to implement this method.

*Returns*

`any`

*Overrides*

[`Association`](Association.md).[`data`](Association.md#data)

***

### raw

*Get Signature*

> **get** **raw**(): `any`

Defined in: [associations/HasOne.js:8](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOne.js#L8)

Returns the raw relationship data as stored in the original document

For a document with relationships stored as JSON API spec:

```js
const book = {
  title: 'Moby Dick',
  relationships: {
    author: {
      data: {
        doctype: 'io.cozy.authors',
        id: 'herman'
      }
    }
  }
 }
```

Raw value will be

```json
{
  "doctype": "io.cozy.authors",
  "id": "herman"
}
```

Derived `Association`s need to implement this method.

*Returns*

`any`

*Overrides*

[`Association`](Association.md).[`raw`](Association.md#raw)

## Methods

### add()

> **add**(`doc`): `CozyClientDocument`

Defined in: [associations/HasOne.js:41](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOne.js#L41)

Add the relationship to the target document

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doc` | `CozyClientDocument` | Document to add as a relationship |

*Returns*

`CozyClientDocument`

The saved target document

***

### dehydrate()

> **dehydrate**(`doc`): `any`

Defined in: [associations/HasOne.js:89](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOne.js#L89)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doc` | `any` |

*Returns*

`any`

***

### remove()

> **remove**(): `CozyClientDocument`

Defined in: [associations/HasOne.js:51](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOne.js#L51)

Remove the relationship from the target document

*Returns*

`CozyClientDocument`

The saved target document

***

### set()

> **set**(`doc`): `void`

Defined in: [associations/HasOne.js:75](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOne.js#L75)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doc` | `any` |

*Returns*

`void`

***

### setRelationship()

> **setRelationship**(`doc`): `void`

Defined in: [associations/HasOne.js:56](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOne.js#L56)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doc` | `any` |

*Returns*

`void`

***

### unset()

> **unset**(): `void`

Defined in: [associations/HasOne.js:82](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOne.js#L82)

*Returns*

`void`

***

### query()

> `static` **query**(`document`, `client`, `assoc`): `CozyClientDocument` | [`QueryDefinition`](QueryDefinition.md)

Defined in: [associations/HasOne.js:27](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOne.js#L27)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `document` | `CozyClientDocument` | Document to query |
| `client` | `any` | The CozyClient instance |
| `assoc` | [`Association`](Association.md) | The query params |

*Returns*

`CozyClientDocument` | [`QueryDefinition`](QueryDefinition.md)

*Overrides*

[`Association`](Association.md).[`query`](Association.md#query-1)
