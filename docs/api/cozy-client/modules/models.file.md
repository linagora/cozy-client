[cozy-client](../README.md) / [models](models.md) / file

# file

## Interfaces

*   [FileUploadOptions](../interfaces/models.file.FileUploadOptions.md)

## Variables

### ALBUMS_DOCTYPE

> `const` **ALBUMS_DOCTYPE**: `"io.cozy.photos.albums"` = `'io.cozy.photos.albums'`

Defined in: [models/file.js:16](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L16)

## Functions

### copy()

> **copy**(`client`, `file`, `destination`, `params?`): `Promise`<`any`>

Defined in: [models/file.js:757](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L757)

Copies a file to a specified destination.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The client object used for making API requests. |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | `NextcloudFile` | The file object to be copied. |
| `destination` | `NextcloudFile` | `IOCozyFolder` | The destination object where the file will be copied to. |
| `params?` | { `driveId?`: `string`; } | Parameters |
| `params.driveId?` | `string` | ID of the shared drive in which the file should be saved |

*Returns*

`Promise`<`any`>

*   A promise that resolves with the response from the API.

*Throws*

*   If an error occurs during the API request.

***

### downloadFile()

> **downloadFile**(`params`): `Promise`<`any`>

Defined in: [models/file.js:812](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L812)

Download the requested file

This method can be used in a web page context or in a WebView hosted by a Flagship app

When used in a FlagshipApp WebView context, then the action is redirected to the host app
that will process the download

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params` | { `client`: [`CozyClient`](../classes/CozyClient.md); `driveId?`: `string`; `file`: [`IOCozyFile`](models.paper.md#iocozyfile); `url?`: `string`; `webviewIntent?`: `WebviewService`; } | The download parameters |
| `params.client` | [`CozyClient`](../classes/CozyClient.md) | Instance of CozyClient |
| `params.driveId?` | `string` | ID of the shared drive in which the file can be found |
| `params.file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files metadata of the document to downloaded |
| `params.url?` | `string` | Blob url that should be used to download encrypted files |
| `params.webviewIntent?` | `WebviewService` | webviewIntent that can be used to redirect the download to host Flagship app |

*Returns*

`Promise`<`any`>

***

### ensureFilePath()

> **ensureFilePath**(`file`, `parent?`): `any`

Defined in: [models/file.js:214](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L214)

Ensure the file has a `path` attribute, or build it

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | {\[`key`: `string`]: `any`; `_id?`: `string`; `id?`: `string`; `name?`: `string`; `path?`: `string`; } | object representing the file |
| `file._id?` | `string` | - |
| `file.id?` | `string` | - |
| `file.name?` | `string` | - |
| `file.path?` | `string` | - |
| `parent?` | {\[`key`: `string`]: `any`; `path?`: `string`; } | parent directory for the file |
| `parent.path?` | `string` | - |

*Returns*

`any`

file object with path attribute

***

### fetchBlobFileById()

> **fetchBlobFileById**(`client`, `fileId`, `params?`): `Promise`<`Blob`>

Defined in: [models/file.js:738](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L738)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | Instance of CozyClient |
| `fileId` | `string` | Id of io.cozy.files document |
| `params?` | { `driveId?`: `string`; } | Parameters |
| `params.driveId?` | `string` | ID of the shared drive in which the file should be saved |

*Returns*

`Promise`<`Blob`>

***

### fetchFilesByQualificationRules()

> **fetchFilesByQualificationRules**(`client`, `docRules`): `Promise`<`QueryResult`>

Defined in: [models/file.js:341](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L341)

Helper to query files based on qualification rules

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The CozyClient instance |
| `docRules` | { `count?`: `number`; `rules`: `MangoSelector`; } | the rules containing the searched qualification and the count |
| `docRules.count?` | `number` | - |
| `docRules.rules` | `MangoSelector` | - |

*Returns*

`Promise`<`QueryResult`>

The files found by the rules

***

### generateFileNameForRevision()

> **generateFileNameForRevision**(`file`, `revision`, `f`): `string`

Defined in: [models/file.js:624](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L624)

Generate a file name for a revision

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |
| `revision` | { `updated_at`: `string` | `Date`; } | The revision containing the updated_at |
| `revision.updated_at` | `string` | `Date` | - |
| `f` | `Function` | A function taking a a date and a format as arguments to generate the name. |

*Returns*

`string`

***

### generateNewFileNameOnConflict()

> **generateNewFileNameOnConflict**(`filenameWithoutExtension`, `conflictOptions?`): `string`

Defined in: [models/file.js:587](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L587)

Method to generate a new filename if there is a conflict

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `filenameWithoutExtension` | `string` | A filename without the extension |
| `conflictOptions?` | `ConflictOptions` | Conflict options |

*Returns*

`string`

A filename with the right suffix

***

### getEncryptiondRef()

> **getEncryptiondRef**(`dir`): `boolean`

Defined in: [models/file.js:96](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L96)

Returns folder encryption reference

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `dir` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

***

### getFullpath()

> **getFullpath**(`client`, `dirId`, `name`, `driveId?`): `Promise`<`string`>

Defined in: [models/file.js:376](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L376)

async getFullpath - Gets a file's path

*Parameters*

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | `undefined` | The CozyClient instance |
| `dirId` | `string` | `undefined` | The id of the parent directory |
| `name` | `string` | `undefined` | The file's name |
| `driveId?` | `any` | `undefined` | - |

*Returns*

`Promise`<`string`>

The full path of the file in the cozy

***

### getParentFolderId()

> **getParentFolderId**(`file`): `string`

Defined in: [models/file.js:228](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L228)

Get the id of the parent folder (`null` for the root folder)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | `any` | io.cozy.files document |

*Returns*

`string`

id of the parent folder, if any

***

### getSharingShortcutStatus()

> **getSharingShortcutStatus**(`file`): `string`

Defined in: [models/file.js:240](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L240)

Returns the status of a sharing shortcut.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`string`

A description of the status

***

### getSharingShortcutTargetDoctype()

> **getSharingShortcutTargetDoctype**(`file`): `string`

Defined in: [models/file.js:260](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L260)

Returns the doctype of the target of the sharing shortcut.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`string`

A doctype

***

### getSharingShortcutTargetMime()

> **getSharingShortcutTargetMime**(`file`): `string`

Defined in: [models/file.js:250](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L250)

Returns the mime type of the target of the sharing shortcut, if it is a file.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`string`

The mime-type of the target file, or an empty string is the target is not a file.

***

### getShortcutImgSrc()

> **getShortcutImgSrc**(`file`): `string`

Defined in: [models/file.js:174](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L174)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`string`

image src that can be used in an <img> tag

***

### hasCertifications()

> **hasCertifications**(`file`): `boolean`

Defined in: [models/file.js:716](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L716)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

***

### hasMetadataAttribute()

> **hasMetadataAttribute**(`params`): `boolean`

Defined in: [models/file.js:365](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L365)

Whether the file's metadata attribute exists

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params` | { `attribute`: `string`; `file`: [`IOCozyFile`](models.paper.md#iocozyfile); } | Param |
| `params.attribute` | `string` | Metadata attribute to check |
| `params.file` | [`IOCozyFile`](models.paper.md#iocozyfile) | An io.cozy.files document |

*Returns*

`boolean`

***

### hasQualifications()

> **hasQualifications**(`file`): `boolean`

Defined in: [models/file.js:708](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L708)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

***

### isDirectory()

> **isDirectory**(`file`): `boolean`

Defined in: [models/file.js:48](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L48)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files |

*Returns*

`boolean`

***

### isDocs()

> **isDocs**(`file`): `boolean`

Defined in: [models/file.js:76](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L76)

Is the given file a Docs note

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | The io.cozy.files |

*Returns*

`boolean`

***

### isEncrypted()

> **isEncrypted**(`file`): `boolean`

Defined in: [models/file.js:86](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L86)

Whether the file is client-side encrypted

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

***

### isEncryptedFileOrFolder()

> **isEncryptedFileOrFolder**(`fileOrdir`): `boolean`

Defined in: [models/file.js:117](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L117)

Whether the file or folder is client-side encrypted

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fileOrdir` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

***

### isEncryptedFolder()

> **isEncryptedFolder**(`dir`): `boolean`

Defined in: [models/file.js:107](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L107)

Whether the folder is client-side encrypted

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `dir` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

***

### isFile()

> **isFile**(`file`): `boolean`

Defined in: [models/file.js:42](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L42)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files |

*Returns*

`boolean`

***

### isFromKonnector()

> **isFromKonnector**(`file`): `boolean`

Defined in: [models/file.js:727](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L727)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

***

### isNote()

> **isNote**(`file`): `boolean`

Defined in: [models/file.js:56](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L56)

Is file param a correct note

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files |

*Returns*

`boolean`

***

### isOnlyOfficeFile()

> **isOnlyOfficeFile**(`file`): `boolean`

Defined in: [models/file.js:127](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L127)

Whether the file is supported by Only Office

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.file document |

*Returns*

`boolean`

***

### isPlainText()

> **isPlainText**(`mimeType?`, `fileName?`): `boolean`

Defined in: [models/file.js:700](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L700)

*Parameters*

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `mimeType?` | `string` | `''` | Mime type of file |
| `fileName?` | `string` | `''` | Name of file |

*Returns*

`boolean`

***

### ~~isSharingShorcut()~~

> **isSharingShorcut**(`file`): `boolean`

Defined in: [models/file.js:280](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L280)

Returns whether the file is a shortcut to a sharing

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

*Deprecated*

Prefer to use isSharingShortcut.

***

### ~~isSharingShorcutNew()~~

> **isSharingShorcutNew**(`file`): `boolean`

Defined in: [models/file.js:305](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L305)

Returns whether the sharing shortcut is new

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

*Deprecated*

Prefer to use isSharingShortcutNew.

***

### isSharingShortcut()

> **isSharingShortcut**(`file`): `boolean`

Defined in: [models/file.js:270](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L270)

Returns whether the file is a shortcut to a sharing

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

***

### isSharingShortcutNew()

> **isSharingShortcutNew**(`file`): `boolean`

Defined in: [models/file.js:294](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L294)

Returns whether the sharing shortcut is new

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

***

### isShortcut()

> **isShortcut**(`file`): `boolean`

Defined in: [models/file.js:165](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L165)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

true if the file is a shortcut

***

### move()

> **move**(`client`, `file`, `destination`, `options?`): `Promise`<{ `deleted`: `string`\[]; `moved`: [`IOCozyFile`](models.paper.md#iocozyfile); }>

Defined in: [models/file.js:411](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L411)

Move file to destination.
Manage 4 cases :

*   Move inside a Cozy server
*   Move inside a Nextcloud server
*   Move from a Nextcloud server to Cozy
*   Move from Cozy to a Nextcloud server

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The CozyClient instance |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | `NextcloudFile` | The file to move (required) |
| `destination` | `NextcloudFile` | `IOCozyFolder` | The destination folder (required) |
| `options?` | { `driveId?`: `string`; `force?`: `boolean`; } | The options |
| `options.driveId?` | `string` | The ID of the shared drive in which the file should be moved i.e. put to trash, the destination in case of conflict (defaults to false). |
| `options.force?` | `boolean` | Whether we should overwrite, |

*Returns*

`Promise`<{ `deleted`: `string`\[]; `moved`: [`IOCozyFile`](models.paper.md#iocozyfile); }>

*   A promise that returns the move action response (if any)
    and the deleted file id (if any) if resolved or an Error if rejected

***

### moveRelateToSharedDrive()

> **moveRelateToSharedDrive**(`client`, `source`, `dest`, `isCopy`): `Promise`<{ `deleted`: `string`\[]; `moved`: [`IOCozyFile`](models.paper.md#iocozyfile); }>

Defined in: [models/file.js:517](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L517)

Move or copy a file or a directory between locations (personal drive and/or shared drives).
Manage 3 cases :

*   From a shared drive to another shared drive (same stack or cross-stack)
*   From a shared drive to a personal drive
*   From a personal drive to a shared drive

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The CozyClient instance. |
| `source` | { `dir_id?`: `string`; `file_id?`: `string`; `instance?`: `string`; `sharing_id?`: `string`; } | The source file/folder to move/copy (required) At least one side (source or destination) must be a shared drive. |
| `source.dir_id?` | `string` | folder needs to move Exactly one of `source.file_id` or `source.dir_id` must be provided. |
| `source.file_id?` | `string` | file needs to move |
| `source.instance?` | `string` | omit for personal drive If `source.instance` is provided, `source.sharing_id` is required. |
| `source.sharing_id?` | `string` | required when instance is set |
| `dest` | { `dir_id`: `string`; `instance?`: `string`; `sharing_id?`: `string`; } | The destination folder (required) |
| `dest.dir_id` | `string` | destination directory id (required) |
| `dest.instance?` | `string` | omit for personal drive If `dest.instance` is provided, `dest.sharing_id` is required. |
| `dest.sharing_id?` | `string` | required when instance is set |
| `isCopy` | `boolean` | controls whether the operation is a move (default) or copy. When `copy: false` (default): The source file/directory is moved to the destination and deleted from the source. When `copy: true`: The source file/directory is copied to the destination but remains in the source location. |

*Returns*

`Promise`<{ `deleted`: `string`\[]; `moved`: [`IOCozyFile`](models.paper.md#iocozyfile); }>

*   A promise that returns the move/copy action response (if any)

***

### normalize()

> **normalize**(`file`): `any`

Defined in: [models/file.js:200](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L200)

Normalizes an object representing a io.cozy.files object

Ensures existence of `_id` and `_type`

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | {\[`key`: `string`]: `any`; `_id?`: `string`; `_type?`: `string`; `id?`: `string`; } | object representing the file |
| `file._id?` | `string` | - |
| `file._type?` | `string` | - |
| `file.id?` | `string` | - |

*Returns*

`any`

full normalized object

***

### overrideFileForPath()

> **overrideFileForPath**(`client`, `dirPath`, `file`, `metadata`, `params?`): `Promise`<[`IOCozyFile`](models.paper.md#iocozyfile)>

Defined in: [models/file.js:547](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L547)

Method to upload a file even if a file with the same name already exists.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The CozyClient instance |
| `dirPath` | `string` | Fullpath of directory to upload to ex: path/to/ |
| `file` | `File` | HTML Object file |
| `metadata` | `any` | An object containing the wanted metadata to attach |
| `params?` | { `driveId?`: `string`; } | Parameters |
| `params.driveId?` | `string` | ID of the shared drive in which the file should be saved |

*Returns*

`Promise`<[`IOCozyFile`](models.paper.md#iocozyfile)>

The overrided file

***

### saveFileQualification()

> **saveFileQualification**(`client`, `file`, `qualification`, `params?`): `Promise`<[`IOCozyFile`](models.paper.md#iocozyfile)>

Defined in: [models/file.js:322](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L322)

Save the file with the given qualification

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The CozyClient instance |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | The file to qualify |
| `qualification` | `any` | The file qualification |
| `params?` | { `driveId?`: `string`; } | Parameters |
| `params.driveId?` | `string` | ID of the shared drive in which the file should be saved |

*Returns*

`Promise`<[`IOCozyFile`](models.paper.md#iocozyfile)>

The saved file

***

### shouldBeOpenedByOnlyOffice()

> **shouldBeOpenedByOnlyOffice**(`file`): `boolean`

Defined in: [models/file.js:153](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L153)

Whether the file should be opened by only office
We want to be consistent with the stack so we check the class attributes
But we want to exclude .txt, .md and other plain text files not supported
by only office (.vcf, .ics...) because the CozyUI Viewer can already show them

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | io.cozy.file document |

*Returns*

`boolean`

***

### splitFilename()

> **splitFilename**(`file`): `object`

Defined in: [models/file.js:26](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L26)

Returns base filename and extension

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](models.paper.md#iocozyfile) | An io.cozy.files |

*Returns*

`object`

##### extension

> **extension**: `string`

##### filename

> **filename**: `string`

***

### uploadFileWithConflictStrategy()

> **uploadFileWithConflictStrategy**(`client`, `file`, `options`): `any`

Defined in: [models/file.js:658](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/file.js#L658)

The goal of this method is to upload a file based on a conflict strategy.
Be careful: We need to check if the file exists by doing a statByPath query
before trying to upload the file since if we post and the stack return a
409 conflict, we will get a SPDY_ERROR_PROTOCOL on Chrome. This is the only
viable workaround
If there is no conflict, then we upload the file.
If there is a conflict, then we apply the conflict strategy : `erase` or `rename`:

*   The `erase` strategy means an upload with a new version
*   The `rename` strategy means a new upload with a new name

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The CozyClient instance |
| `file` | `string` | `ArrayBuffer` | Can be the file path (file://) or the binary itself |
| `options` | [`FileUploadOptions`](../interfaces/models.file.FileUploadOptions.md) | The upload options |

*Returns*

`any`
