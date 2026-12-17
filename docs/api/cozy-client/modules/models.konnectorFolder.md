[cozy-client](../README.md) / [models](models.md) / konnectorFolder

# konnectorFolder

## Functions

### buildFolderPath()

> **buildFolderPath**(`konnector`, `account`, `magicFolders?`): `string`

Defined in: [models/konnectorFolder.js:176](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/konnectorFolder.js#L176)

Build folder path for a given konnector and a given account.

If konnector.folders\[0].defaultDir exists, it is used as default directory.

Occurrences of following strings in base directory are replaced by:

*   `$administrative`: Administrative folder
*   `$photos`: Photos folder

Occurrences of following strings in path are replaced by:

*   `$account: Account label (id or name)`
*   `$konnector`: Konnector name

If no konnectors.folders\[0].defaultDir is set, the default dir used is

*   `$administrative/$konnector/$account`

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `konnector` | `IOCozyKonnector` | Konnector document |
| `account` | `IOCozyAccount` | Account document |
| `magicFolders?` | { } | Object containing a mapping from folder identifiers (ex: $administrative) to their localized values (ex: Administratif). |

*Returns*

`string`

The result path

***

### buildFolderPermission()

> **buildFolderPermission**(`folder`): `any`

Defined in: [models/konnectorFolder.js:364](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/konnectorFolder.js#L364)

Returns a permission ready to be passed to
client.collection('io.cozy.permissions').add().

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `folder` | `IOCozyFolder` | The folder which the konnector should have access |

*Returns*

`any`

Permission object

***

### buildMainFolderPath()

> **buildMainFolderPath**(`konnector`, `magicFolders?`): `string`

Defined in: [models/konnectorFolder.js:225](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/konnectorFolder.js#L225)

Build konnector main folder path for a given konnector.

If konnector.folders\[0].defaultDir exists, it is used as default directory.

Occurrences of following strings in base directory are replaced by:

*   `$administrative`: Administrative folder
*   `$photos`: Photos folder

Occurrences of following strings in path are replaced by:

*   `$konnector`: Konnector name

If no konnectors.folders\[0].defaultDir is set, the default dir used is

*   `$administrative/$konnector`

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `konnector` | `IOCozyKonnector` | Konnector document |
| `magicFolders?` | { } | Object containing a mapping from folder identifiers (ex: $administrative) to their localized values (ex: Administratif). |

*Returns*

`string`

The result path

***

### createDirectoryByPath()

> **createDirectoryByPath**(`client`, `path`): `Promise`<`IOCozyFolder`>

Defined in: [models/konnectorFolder.js:113](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/konnectorFolder.js#L113)

Creates a directory from a given path

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | CozyClient |
| `path` | `string` | Directory path |

*Returns*

`Promise`<`IOCozyFolder`>

Directory attributes

***

### ensureKonnectorFolder()

> **ensureKonnectorFolder**(`client`, `options`): `Promise`<`IOCozyFolder`>

Defined in: [models/konnectorFolder.js:28](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/konnectorFolder.js#L28)

Ensures the destination folder of a konnector exists and is initiated with proper permissions and references

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | CozyClient instance |
| `options` | { `account`: `IOCozyAccount`; `konnector`: `IOCozyKonnector`; `lang`: `string`; } | options object |
| `options.account` | `IOCozyAccount` | io.cozy.accounts document |
| `options.konnector` | `IOCozyKonnector` | io.cozy.konnectors document |
| `options.lang` | `string` | instance current language. ex: 'fr' |

*Returns*

`Promise`<`IOCozyFolder`>

***

### findKonnectorAccountFolderByReference()

> **findKonnectorAccountFolderByReference**(`options`): `Promise`<`IOCozyFolder`>

Defined in: [models/konnectorFolder.js:472](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/konnectorFolder.js#L472)

try to find a konnector account folder using file references

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | { `client`: [`CozyClient`](../classes/CozyClient.md); `slug`: `string`; `sourceAccountIdentifier`: `string`; } | options object |
| `options.client` | [`CozyClient`](../classes/CozyClient.md) | CozyClient instance |
| `options.slug` | `string` | konnector slug |
| `options.sourceAccountIdentifier` | `string` | source account identifier |

*Returns*

`Promise`<`IOCozyFolder`>

***

### statDirectoryByPath()

> **statDirectoryByPath**(`client`, `path`): `Promise`<`IOCozyFolder`>

Defined in: [models/konnectorFolder.js:140](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/konnectorFolder.js#L140)

Retrieves a directory from its path

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | CozyClient |
| `path` | `string` | Directory path |

*Returns*

`Promise`<`IOCozyFolder`>

Created io.cozy.files document

*Throws*

will throw an error on any error without status === 404
