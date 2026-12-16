[cozy-client](../README.md) / [models](models.md) / note

# note

## Interfaces

*   [FetchURLOptions](../interfaces/models.note.FetchURLOptions.md)

## Functions

### fetchURL()

> **fetchURL**(`client`, `file`, `options?`): `Promise`<`string`>

Defined in: [models/note.js:39](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/note.js#L39)

Fetch and build an URL to open a note.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | CozyClient instance |
| `file` | `CozyClientDocument` | io.cozy.file object |
| `options?` | [`FetchURLOptions`](../interfaces/models.note.FetchURLOptions.md) | Options |

*Returns*

`Promise`<`string`>

url

***

### generatePrivateUrl()

> **generatePrivateUrl**(`notesAppUrl`, `file`, `options?`): `string`

Defined in: [models/note.js:16](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/note.js#L16)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `notesAppUrl` | `string` | URL to the Notes App (https://notes.foo.mycozy.cloud) |
| `file` | `CozyClientDocument` | io.cozy.files object |
| `options?` | { } | - |

*Returns*

`string`

***

### generateUrlForNote()

> **generateUrlForNote**(`notesAppUrl`, `file`): `string`

Defined in: [models/note.js:25](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/note.js#L25)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `notesAppUrl` | `any` |
| `file` | `any` |

*Returns*

`string`
