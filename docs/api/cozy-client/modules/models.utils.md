[cozy-client](../README.md) / [models](models.md) / utils

# utils

## Functions

### getCreatedByApp()

> **getCreatedByApp**(`doc`): `string`

Defined in: [models/utils.js:23](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/utils.js#L23)

Gets the app that created a document

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doc` | `any` | The document to check |

*Returns*

`string`

*   The slug of the app that created the document

***

### getFlagshipDownloadLink()

> **getFlagshipDownloadLink**(`lang`): `string`

Defined in: [models/utils.js:31](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/utils.js#L31)

Gets the download link for the Cozy Flagship app and his white-labels versions

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `lang` | `string` | The language code for the download page |

*Returns*

`string`

*   The URL of the download page

***

### hasBeenUpdatedByApp()

> **hasBeenUpdatedByApp**(`doc`, `appSlug`): `boolean`

Defined in: [models/utils.js:12](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/utils.js#L12)

Checks if a document has been updated by a specific app

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doc` | `any` | The document to check |
| `appSlug` | `string` | The slug of the app to check |

*Returns*

`boolean`

*   True if the document has been updated by the app, false otherwise
