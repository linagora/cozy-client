[cozy-client](../README.md) / [models](models.md) / doctypes

# doctypes

## Functions

### listAllDoctypes()

> **listAllDoctypes**(`client`): `Promise`<`string`\[]>

Defined in: [models/doctypes/index.js:11](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/doctypes/index.js#L11)

Fetches the list of all doctypes in the current instance.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The CozyClient instance used to make the request. |

*Returns*

`Promise`<`string`\[]>

*   A promise that resolves to an array of strings, each representing a doctype.
