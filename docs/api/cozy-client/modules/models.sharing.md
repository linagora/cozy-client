[cozy-client](../README.md) / [models](models.md) / sharing

# sharing

## Functions

### makeSharingLink()

> **makeSharingLink**(`client`, `filesIds`, `options?`): `Promise`<`string`>

Defined in: [models/sharing.js:16](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/sharing.js#L16)

Generate Sharing link for one or many files

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | Instance of CozyClient |
| `filesIds` | `string`\[] | Array of io.cozy.files ids |
| `options?` | { `password?`: `string`; `ttl?`: `string`; `verbs?`: `string`\[]; } | Options |
| `options.password?` | `string` | To generate a password-protected link |
| `options.ttl?` | `string` | Time to live (bigduration format, e.g. "4Y3M2D1h30m15s") |
| `options.verbs?` | `string`\[] | Array of verbs to allow on the shared link. Default is \['GET'] |

*Returns*

`Promise`<`string`>

Shared link
