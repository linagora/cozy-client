[cozy-client](../README.md) / HasOneInPlace

# Class: HasOneInPlace

Defined in: [associations/HasOneInPlace.js:8](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOneInPlace.js#L8)

Here the id of the document is directly set in the attribute
of the document, not in the relationships attribute

## Extends

*   [`Association`](Association.md)

## Constructors

### Constructor

> **new HasOneInPlace**(`target`, `name`, `doctype`, `options`): `HasOneInPlace`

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

`HasOneInPlace`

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

Defined in: [associations/HasOneInPlace.js:13](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOneInPlace.js#L13)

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

Defined in: [associations/HasOneInPlace.js:9](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOneInPlace.js#L9)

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

### dehydrate()

> **dehydrate**(`doc`): `any`

Defined in: [associations/HasOneInPlace.js:32](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOneInPlace.js#L32)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doc` | `any` |

*Returns*

`any`

***

### query()

> `static` **query**(`document`, `client`, `assoc`): `CozyClientDocument` | [`QueryDefinition`](QueryDefinition.md)

Defined in: [associations/HasOneInPlace.js:24](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasOneInPlace.js#L24)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `document` | `CozyClientDocument` | Document to query |
| `client` | [`CozyClient`](CozyClient.md) | The CozyClient instance |
| `assoc` | [`Association`](Association.md) | The query params |

*Returns*

`CozyClientDocument` | [`QueryDefinition`](QueryDefinition.md)

*Overrides*

[`Association`](Association.md).[`query`](Association.md#query-1)
