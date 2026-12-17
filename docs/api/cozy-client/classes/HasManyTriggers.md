[cozy-client](../README.md) / HasManyTriggers

# Class: HasManyTriggers

Defined in: [associations/HasManyTriggers.js:11](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasManyTriggers.js#L11)

Association used for konnectors to retrieve all their related triggers.

## Extends

*   [`HasMany`](HasMany.md)

## Constructors

### Constructor

> **new HasManyTriggers**(`target`, `name`, `doctype`, `options`): `HasManyTriggers`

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

`HasManyTriggers`

*Inherited from*

[`HasMany`](HasMany.md).[`constructor`](HasMany.md#constructor)

## Properties

### dispatch

> **dispatch**: `Function`

Defined in: [associations/Association.js:144](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L144)

Dispatch an action on the store.

*Inherited from*

[`HasMany`](HasMany.md).[`dispatch`](HasMany.md#dispatch)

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

[`HasMany`](HasMany.md).[`doctype`](HasMany.md#doctype)

***

### get

> **get**: `Function`

Defined in: [associations/Association.js:116](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L116)

Returns the document from the store

*Inherited from*

[`HasMany`](HasMany.md).[`get`](HasMany.md#get)

***

### mutate

> **mutate**: `Function`

Defined in: [associations/Association.js:131](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L131)

**`Function`**

Performs a mutation on the relationship.

*Inherited from*

[`HasMany`](HasMany.md).[`mutate`](HasMany.md#mutate)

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

[`HasMany`](HasMany.md).[`name`](HasMany.md#name)

***

### query

> **query**: `Function`

Defined in: [associations/Association.js:124](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L124)

**`Function`**

Performs a query to retrieve relationship documents.

*Param*

**queryDefinition**

*Inherited from*

[`HasMany`](HasMany.md).[`query`](HasMany.md#query)

***

### save

> **save**: `Function`

Defined in: [associations/Association.js:138](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L138)

Saves the relationship in store.

*Inherited from*

[`HasMany`](HasMany.md).[`save`](HasMany.md#save)

***

### target

> **target**: `CozyClientDocument`

Defined in: [associations/Association.js:94](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/Association.js#L94)

The original document declaring the relationship

*Inherited from*

[`HasMany`](HasMany.md).[`target`](HasMany.md#target)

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

*Inherited from*

[`HasMany`](HasMany.md).[`getHasManyItem`](HasMany.md#gethasmanyitem)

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

*Inherited from*

[`HasMany`](HasMany.md).[`getHasManyItems`](HasMany.md#gethasmanyitems)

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

*Inherited from*

[`HasMany`](HasMany.md).[`removeHasManyItem`](HasMany.md#removehasmanyitem)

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

*Inherited from*

[`HasMany`](HasMany.md).[`setHasManyItem`](HasMany.md#sethasmanyitem)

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

*Inherited from*

[`HasMany`](HasMany.md).[`updateHasManyItem`](HasMany.md#updatehasmanyitem)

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

*Inherited from*

[`HasMany`](HasMany.md).[`updateRelationship`](HasMany.md#updaterelationship)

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

*Inherited from*

[`HasMany`](HasMany.md).[`count`](HasMany.md#count)

***

### data

*Get Signature*

> **get** **data**(): `any`

Defined in: [associations/HasManyTriggers.js:12](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasManyTriggers.js#L12)

Returns store documents

*Returns*

`any`

*Overrides*

[`HasMany`](HasMany.md).[`data`](HasMany.md#data)

***

### hasMore

*Get Signature*

> **get** **hasMore**(): `any`

Defined in: [associations/HasMany.js:82](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L82)

*Returns*

`any`

*Inherited from*

[`HasMany`](HasMany.md).[`hasMore`](HasMany.md#hasmore)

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

*Inherited from*

[`HasMany`](HasMany.md).[`raw`](HasMany.md#raw)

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

*Inherited from*

[`HasMany`](HasMany.md).[`add`](HasMany.md#add)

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

*Inherited from*

[`HasMany`](HasMany.md).[`addById`](HasMany.md#addbyid)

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

*Inherited from*

[`HasMany`](HasMany.md).[`addTargetRelationships`](HasMany.md#addtargetrelationships)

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

*Inherited from*

[`HasMany`](HasMany.md).[`containsById`](HasMany.md#containsbyid)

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

*Inherited from*

[`HasMany`](HasMany.md).[`dehydrate`](HasMany.md#dehydrate)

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

*Inherited from*

[`HasMany`](HasMany.md).[`exists`](HasMany.md#exists)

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

*Inherited from*

[`HasMany`](HasMany.md).[`existsById`](HasMany.md#existsbyid)

***

### fetchMore()

> **fetchMore**(): `void`

Defined in: [associations/HasMany.js:100](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L100)

*Returns*

`void`

*Inherited from*

[`HasMany`](HasMany.md).[`fetchMore`](HasMany.md#fetchmore)

***

### getRelationship()

> **getRelationship**(): `any`

Defined in: [associations/HasMany.js:207](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L207)

*Returns*

`any`

*Inherited from*

[`HasMany`](HasMany.md).[`getRelationship`](HasMany.md#getrelationship)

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

*Inherited from*

[`HasMany`](HasMany.md).[`remove`](HasMany.md#remove)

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

*Inherited from*

[`HasMany`](HasMany.md).[`removeById`](HasMany.md#removebyid)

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

*Inherited from*

[`HasMany`](HasMany.md).[`removeTargetRelationships`](HasMany.md#removetargetrelationships)

***

### updateMetaCount()

> **updateMetaCount**(): `void`

Defined in: [associations/HasMany.js:198](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasMany.js#L198)

*Returns*

`void`

*Inherited from*

[`HasMany`](HasMany.md).[`updateMetaCount`](HasMany.md#updatemetacount)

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

*Inherited from*

[`HasMany`](HasMany.md).[`updateRelationship`](HasMany.md#updaterelationship-1)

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

*Inherited from*

[`HasMany`](HasMany.md).[`updateRelationshipData`](HasMany.md#updaterelationshipdata)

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

*Inherited from*

[`HasMany`](HasMany.md).[`updateTargetRelationship`](HasMany.md#updatetargetrelationship)

***

### query()

> `static` **query**(`doc`, `client`): [`QueryDefinition`](QueryDefinition.md)

Defined in: [associations/HasManyTriggers.js:25](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/associations/HasManyTriggers.js#L25)

In this association the query is special, we need to fetch all the triggers
having for the 'konnector' worker, and then filter them based on their
`message.konnector` attribute

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `doc` | `any` |
| `client` | `any` |

*Returns*

[`QueryDefinition`](QueryDefinition.md)

*Overrides*

[`HasMany`](HasMany.md).[`query`](HasMany.md#query-1)
