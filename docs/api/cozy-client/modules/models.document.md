[cozy-client](../README.md) / [models](models.md) / document

# document

## Namespaces

*   [helpers](models.document.helpers.md)
*   [locales](models.document.locales.md)
*   [themes](models.document.themes.md)

## Classes

*   [Qualification](../classes/models.document.Qualification.md)

## Functions

### getQualification()

> **getQualification**(`document`): `QualificationAttributes`

Defined in: [models/document/qualification.js:289](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L289)

Helper to get the qualification from a document

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `document` | {\[`key`: `string`]: `any`; `metadata?`: { `qualification?`: [`Qualification`](../classes/models.document.Qualification.md) | `QualificationAttributes`; }; } | The document |
| `document.metadata?` | { `qualification?`: [`Qualification`](../classes/models.document.Qualification.md) | `QualificationAttributes`; } | - |
| `document.metadata.qualification?` | [`Qualification`](../classes/models.document.Qualification.md) | `QualificationAttributes` | - |

*Returns*

`QualificationAttributes`

*   The document qualification

***

### setQualification()

> **setQualification**<`T`>(`document`, `qualification`): `any`

Defined in: [models/document/qualification.js:265](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L265)

Set the qualification to the document metadata

*Type Parameters*

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-t"></a> `T` |  |

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `document` | `any` | The document to set the qualification |
| `qualification` | [`Qualification`](../classes/models.document.Qualification.md) | `QualificationAttributes` | The qualification to set |

*Returns*

`any`

*   The qualified document
