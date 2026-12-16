[cozy-client](../README.md) / [models](models.md) / folder

# folder

## Variables

### MAGIC_FOLDERS

> `const` **MAGIC_FOLDERS**: `object`

Defined in: [models/folder.js:11](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/folder.js#L11)

*Type Declaration*

##### ADMINISTRATIVE

> **ADMINISTRATIVE**: `string`

##### COACH_CO2

> **COACH_CO2**: `string`

##### HOME

> **HOME**: `string`

##### MAIL

> **MAIL**: `string`

##### NOTES

> **NOTES**: `string`

##### PAPERS

> **PAPERS**: `string`

##### PHOTOS

> **PHOTOS**: `string`

##### PHOTOS_BACKUP

> **PHOTOS_BACKUP**: `string`

##### PHOTOS_UPLOAD

> **PHOTOS_UPLOAD**: `string`

## Functions

### createFolderWithReference()

> **createFolderWithReference**(`client`, `path`, `document`): `Promise`<`IOCozyFolder`>

Defined in: [models/folder.js:72](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/folder.js#L72)

Create a folder with a reference to the given document

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | cozy-client instance |
| `path` | `string` | Folder path |
| `document` | `CozyClientDocument` | Document to make reference to. Any doctype. |

*Returns*

`Promise`<`IOCozyFolder`>

Folder document

***

### ensureMagicFolder()

> **ensureMagicFolder**(`client`, `id`, `path`): `Promise`<`IOCozyFolder`>

Defined in: [models/folder.js:32](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/folder.js#L32)

Returns a "Magic Folder", given its id. See https://docs.cozy.io/en/cozy-doctypes/docs/io.cozy.apps/#special-iocozyapps-doctypes

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | cozy-client instance |
| `id` | `string` | Magic Folder id. `CozyFolder.magicFolders` contains the ids of folders that can be magic folders. |
| `path` | `string` | Default path to use if magic folder does not exist |

*Returns*

`Promise`<`IOCozyFolder`>

Folder document

***

### getReferencedFolder()

> **getReferencedFolder**(`client`, `document`): `Promise`<`IOCozyFolder`>

Defined in: [models/folder.js:93](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/folder.js#L93)

Returns the most recent folder referenced by the given document

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | cozy-client instance |
| `document` | `CozyClientDocument` | Document to get references from |

*Returns*

`Promise`<`IOCozyFolder`>

Folder referenced by the given document
