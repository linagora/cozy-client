[cozy-client](../README.md) / Association

# Class: Association

Defined in: [associations/Association.js:75](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L75)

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

## Extended by

*   [`HasMany`](HasMany.md)
*   [`HasOne`](HasOne.md)
*   [`HasOneInPlace`](HasOneInPlace.md)
*   [`HasManyInPlace`](HasManyInPlace.md)

## Constructors

### Constructor

> **new Association**(`target`, `name`, `doctype`, `options`): `Association`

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

`Association`

## Properties

### dispatch

> **dispatch**: `Function`

Defined in: [associations/Association.js:144](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L144)

Dispatch an action on the store.

***

### doctype

> **doctype**: `string`

Defined in: [associations/Association.js:109](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L109)

Doctype of the relationship

*Example*

```ts
'io.cozy.authors'
```

***

### get

> **get**: `Function`

Defined in: [associations/Association.js:116](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L116)

Returns the document from the store

***

### mutate

> **mutate**: `Function`

Defined in: [associations/Association.js:131](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L131)

**`Function`**

Performs a mutation on the relationship.

***

### name

> **name**: `string`

Defined in: [associations/Association.js:101](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L101)

The name of the relationship.

*Example*

```ts
'author'
```

***

### query

> **query**: `Function`

Defined in: [associations/Association.js:124](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L124)

**`Function`**

Performs a query to retrieve relationship documents.

*Param*

**queryDefinition**

***

### save

> **save**: `Function`

Defined in: [associations/Association.js:138](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L138)

Saves the relationship in store.

***

### target

> **target**: `CozyClientDocument`

Defined in: [associations/Association.js:94](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L94)

The original document declaring the relationship

## Accessors

### data

*Get Signature*

> **get** **data**(): `any`

Defined in: [associations/Association.js:218](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L218)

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

***

### raw

*Get Signature*

> **get** **raw**(): `any`

Defined in: [associations/Association.js:180](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L180)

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

## Methods

### query()

> `static` **query**(`document`, `client`, `assoc`): `CozyClientDocument` | [`QueryDefinition`](QueryDefinition.md)

Defined in: [associations/Association.js:231](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L231)

Derived `Association`s need to implement this method.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `document` | `CozyClientDocument` | Document to query |
| `client` | `any` | The CozyClient instance |
| `assoc` | `Association` | Association containing info on how to build the query to fetch related documents |

*Returns*

`CozyClientDocument` | [`QueryDefinition`](QueryDefinition.md)
