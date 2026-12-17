[cozy-client](../README.md) / HasManyInPlace

# Class: HasManyInPlace

Defined in: [associations/HasManyInPlace.js:47](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasManyInPlace.js#L47)

Used when related documents are stored directly under the attribute with
only the ids.

## Description

An example document representing a TODO. See as the related
tasks are represented via ids.

```js
const todo = {
  label: "Protect people's privacy",
  tasks: [1, 2]
}
```

Here is the `Schema` that would represent this kind of document.
Components receiving todos via `Query`s would have an instance of `HasManyInPlace`
as their `tasks` attribute.

```js
const schema = {
  todos: {
     doctype: 'io.cozy.todos',
     relationships: {
       tasks: {
         doctype: 'io.cozy.tasks',
         type: 'has-many-in-place'
       }
     }
   }
}

const todo = {
  label: "Get rich",
  tasks: [1, 2]
}
```

## Extends

*   [`Association`](Association.md)

## Constructors

### Constructor

> **new HasManyInPlace**(`target`, `name`, `doctype`, `options`): `HasManyInPlace`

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

`HasManyInPlace`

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

> **get** **data**(): `any`\[]

Defined in: [associations/HasManyInPlace.js:87](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasManyInPlace.js#L87)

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

`any`\[]

*Overrides*

[`Association`](Association.md).[`data`](Association.md#data)

***

### raw

*Get Signature*

> **get** **raw**(): `string`\[]

Defined in: [associations/HasManyInPlace.js:53](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasManyInPlace.js#L53)

Raw property

*Returns*

`string`\[]

*Overrides*

[`Association`](Association.md).[`raw`](Association.md#raw)

## Methods

### addById()

> **addById**(`id`): `void`

Defined in: [associations/HasManyInPlace.js:57](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasManyInPlace.js#L57)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `id` | `any` |

*Returns*

`void`

***

### dehydrate()

> **dehydrate**(`doc`): `any`

Defined in: [associations/HasManyInPlace.js:80](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasManyInPlace.js#L80)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doc` | `any` |

*Returns*

`any`

***

### existsById()

> **existsById**(`id`): `boolean`

Defined in: [associations/HasManyInPlace.js:70](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasManyInPlace.js#L70)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `id` | `any` |

*Returns*

`boolean`

***

### getRelationship()

> **getRelationship**(): `any`

Defined in: [associations/HasManyInPlace.js:75](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasManyInPlace.js#L75)

*Returns*

`any`

***

### removeById()

> **removeById**(`id`): `void`

Defined in: [associations/HasManyInPlace.js:62](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasManyInPlace.js#L62)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `id` | `any` |

*Returns*

`void`

***

### query()

> `static` **query**(`document`, `client`, `assoc`): `CozyClientDocument` | [`QueryDefinition`](QueryDefinition.md)

Defined in: [associations/HasManyInPlace.js:99](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasManyInPlace.js#L99)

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
