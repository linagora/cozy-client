[cozy-client](../README.md) / [models](models.md) / assistant

# assistant

## Interfaces

*   [Assistant](../interfaces/models.assistant.Assistant.md)

## Functions

### createAssistant()

> **createAssistant**(`client`, `assistantData`): `Promise`<[`Assistant`](../interfaces/models.assistant.Assistant.md)>

Defined in: [models/assistant.js:69](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/assistant.js#L69)

Creates a new assistant with the provided data.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | An instance of CozyClient |
| `assistantData` | [`Assistant`](../interfaces/models.assistant.Assistant.md) | Data for the new assistant |

*Returns*

`Promise`<[`Assistant`](../interfaces/models.assistant.Assistant.md)>

*   A promise that resolves with the created assistant document

*Throws*

*   Throws an error if the creation fails

***

### deleteAssistant()

> **deleteAssistant**(`client`, `assistantId`): `Promise`<`void`>

Defined in: [models/assistant.js:122](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/assistant.js#L122)

Deletes an assistant by its ID.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | An instance of CozyClient |
| `assistantId` | `string` | The ID of the assistant to delete |

*Returns*

`Promise`<`void`>

*   A promise that resolves when the assistant is deleted

*Throws*

*   Throws an error if the deletion fails

***

### editAssistant()

> **editAssistant**(`client`, `assistantId`, `assistantData`): `Promise`<`void`>

Defined in: [models/assistant.js:149](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/assistant.js#L149)

Edit assistant with the provided data.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | An instance of CozyClient |
| `assistantId` | `string` | ID of existed assistant |
| `assistantData` | [`Assistant`](../interfaces/models.assistant.Assistant.md) | Data for the editted assistant |

*Returns*

`Promise`<`void`>

*   A promise that resolves when the assistant is edited

*Throws*

*   Throws an error if the edition fails
