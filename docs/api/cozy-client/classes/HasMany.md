[cozy-client](../README.md) / HasMany

# Class: HasMany

Defined in: [associations/HasMany.js:68](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L68)

Related documents are stored in the relationships attribute of the object,
following the JSON API spec.

Responsible for

*   Creating relationships
*   Removing relationships

## Description

    const schema = {
      todos: {
         doctype: 'io.cozy.todos',
         relationships: {
           tasks: {
             doctype: 'io.cozy.tasks',
             type: 'has-many'
           }
         }
       }
    }

    const todo = {
      label: "Protect people's privacy",
      relationships: {
        tasks: {
          data: [
            {_id: 1, _type: 'io.cozy.tasks'},
            {_id: 2, _type: 'io.cozy.tasks'}
          ]
        }
      }
    }

## Extends

*   [`Association`](Association.md)

## Extended by

*   [`HasManyTriggers`](HasManyTriggers.md)

## Constructors

### Constructor

> **new HasMany**(`target`, `name`, `doctype`, `options`): `HasMany`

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

`HasMany`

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

***

### getHasManyItem

> `static` **getHasManyItem**: (`doc`, `relName`, `relItemId`) => `any`

Defined in: [associations/HasMany.js:293](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L293)

Gets a relationship item with the relationship name and id

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doc` | `any` | Document to be updated |
| `relName` | `string` | Name of the relationship |
| `relItemId` | `string` | Id of the relationship item |

*Returns*

`any`

***

### getHasManyItems

> `static` **getHasManyItems**: (`doc`, `relName`) => `any`

Defined in: [associations/HasMany.js:298](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L298)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doc` | `any` |
| `relName` | `any` |

*Returns*

`any`

***

### removeHasManyItem

> `static` **removeHasManyItem**: (`doc`, `relName`, `relItemId`) => `any`

Defined in: [associations/HasMany.js:339](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L339)

Remove one relationship item

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doc` | `any` | Document to be updated |
| `relName` | `string` | Name of the relationship |
| `relItemId` | `string` | Id of the relationship item |

*Returns*

`any`

***

### setHasManyItem

> `static` **setHasManyItem**: (`doc`, `relName`, `relItemId`, `relItemAttrs`) => `any`

Defined in: [associations/HasMany.js:321](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L321)

Sets a relationship item with the relationship name and id

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doc` | `any` | Document to be updated |
| `relName` | `string` | Name of the relationship |
| `relItemId` | `string` | Id of the relationship item |
| `relItemAttrs` | `any` | Attributes to be set (at least \_id and \_type) |

*Returns*

`any`

***

### updateHasManyItem

> `static` **updateHasManyItem**: (`doc`, `relName`, `relItemId`, `updater`) => `any`

Defined in: [associations/HasMany.js:356](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L356)

Updates a relationship item with the relationship name and id

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doc` | `any` | Document to be updated |
| `relName` | `string` | Name of the relationship |
| `relItemId` | `string` | Id of the relationship item |
| `updater` | `Function` | receives the current relationship item and should return an updated version. Merge should be used in the updater if previous relationship item fields are to be kept. |

*Returns*

`any`

***

### updateRelationship

> `static` **updateRelationship**: (`doc`, `relName`, `updateFn`) => `any`

Defined in: [associations/HasMany.js:370](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L370)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doc` | `any` |
| `relName` | `any` |
| `updateFn` | `any` |

*Returns*

`any`

## Accessors

### count

*Get Signature*

> **get** **count**(): `number`

Defined in: [associations/HasMany.js:93](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L93)

Returns the total number of documents in the relationship.
Does not handle documents absent from the store. If you want
to do that, you can use .data.length.

*Returns*

`number`

*   Total number of documents in the relationships

***

### data

*Get Signature*

> **get** **data**(): `any`

Defined in: [associations/HasMany.js:76](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L76)

Returns store documents

*Returns*

`any`

*Overrides*

[`Association`](Association.md).[`data`](Association.md#data)

***

### hasMore

*Get Signature*

> **get** **hasMore**(): `any`

Defined in: [associations/HasMany.js:82](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L82)

*Returns*

`any`

***

### raw

*Get Signature*

> **get** **raw**(): `any`

Defined in: [associations/HasMany.js:69](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L69)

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

> **add**(`docsArg`): `CozyClientDocument`

Defined in: [associations/HasMany.js:124](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L124)

Add the relationships to the target document

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `docsArg` | `CozyClientDocument`\[] | Documents to add as relationships |

*Returns*

`CozyClientDocument`

The saved target document

***

### addById()

> **addById**(`idsArg`): `any`

Defined in: [associations/HasMany.js:174](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L174)

Add a referenced document by id. You need to call save()
in order to synchronize your document with the store.

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `idsArg` | `any` |

*Returns*

`any`

*Todo*

We shouldn't create the array of relationship manually since
it'll not be present in the store as well.
We certainly should use something like `updateRelationship`

***

### addTargetRelationships()

> **addTargetRelationships**(`idsArg`): `void`

Defined in: [associations/HasMany.js:147](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L147)

Update target document with relationships

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `idsArg` | `string`\[] | The ids to add as a relationship |

*Returns*

`void`

***

### containsById()

> **containsById**(`id`): `boolean`

Defined in: [associations/HasMany.js:108](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L108)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `id` | `any` |

*Returns*

`boolean`

***

### dehydrate()

> **dehydrate**(`doc`): `any`

Defined in: [associations/HasMany.js:256](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L256)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doc` | `any` |

*Returns*

`any`

***

### exists()

> **exists**(`document`): `boolean`

Defined in: [associations/HasMany.js:104](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L104)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `document` | `any` |

*Returns*

`boolean`

***

### existsById()

> **existsById**(`id`): `boolean`

Defined in: [associations/HasMany.js:114](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L114)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `id` | `any` |

*Returns*

`boolean`

***

### fetchMore()

> **fetchMore**(): `void`

Defined in: [associations/HasMany.js:100](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L100)

*Returns*

`void`

***

### getRelationship()

> **getRelationship**(): `any`

Defined in: [associations/HasMany.js:207](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L207)

*Returns*

`any`

***

### remove()

> **remove**(`docsArg`): `CozyClientDocument`

Defined in: [associations/HasMany.js:136](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L136)

Remove the relationships from the target document

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `docsArg` | `CozyClientDocument`\[] | Documents to remove as relationships |

*Returns*

`CozyClientDocument`

The saved target document

***

### removeById()

> **removeById**(`idsArg`): `any`

Defined in: [associations/HasMany.js:193](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L193)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `idsArg` | `any` |

*Returns*

`any`

***

### removeTargetRelationships()

> **removeTargetRelationships**(`idsArg`): `void`

Defined in: [associations/HasMany.js:184](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L184)

Remove relationships from target document

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `idsArg` | `string`\[] | The ids to remove from the target relationships |

*Returns*

`void`

***

### updateMetaCount()

> **updateMetaCount**(): `void`

Defined in: [associations/HasMany.js:198](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L198)

*Returns*

`void`

***

### updateRelationship()

> **updateRelationship**(`target`, `updateFn`): `any`

Defined in: [associations/HasMany.js:228](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L228)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `target` | `any` |
| `updateFn` | `any` |

*Returns*

`any`

***

### updateRelationshipData()

> **updateRelationshipData**(`getUpdatedRelationshipData`): (`dispatch`, `getState`) => `void`

Defined in: [associations/HasMany.js:232](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L232)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `getUpdatedRelationshipData` | `any` |

*Returns*

(`dispatch`, `getState`) => `void`

***

### updateTargetRelationship()

> **updateTargetRelationship**(`store`, `updateFn`): `void`

Defined in: [associations/HasMany.js:221](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L221)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `store` | `any` |
| `updateFn` | `any` |

*Returns*

`void`

***

### query()

> `static` **query**(`document`, `client`, `assoc`): `CozyClientDocument` | [`QueryDefinition`](QueryDefinition.md)

Defined in: [associations/HasMany.js:275](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L275)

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
