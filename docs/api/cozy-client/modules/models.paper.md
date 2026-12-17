[cozy-client](../README.md) / [models](models.md) / paper

# paper

## Type Aliases

### IOCozyFile

> **IOCozyFile** = `CozyClientDocument` & `FileDocument`

Defined in: [types.js:652](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/types.js#L652)

An io.cozy.files document

*Type Parameters*

| Type Parameter |
| ------ |

***

### MetadataQualificationType

> **MetadataQualificationType** = `"date"` | `"information"` | `"contact"` | `"other"` | `"bills"`

Defined in: [models/paper.js:287](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L287)

*Type Parameters*

| Type Parameter |
| ------ |

## Variables

### KNOWN_BILLS_ATTRIBUTES_NAMES

> `const` **KNOWN_BILLS_ATTRIBUTES_NAMES**: `string`\[]

Defined in: [models/paper.js:58](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L58)

***

### KNOWN_DATE_METADATA_NAMES

> `const` **KNOWN_DATE_METADATA_NAMES**: `string`\[]

Defined in: [models/paper.js:32](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L32)

***

### KNOWN_INFORMATION_METADATA_NAMES

> `const` **KNOWN_INFORMATION_METADATA_NAMES**: `string`\[]

Defined in: [models/paper.js:45](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L45)

***

### KNOWN_OTHER_METADATA_NAMES

> `const` **KNOWN_OTHER_METADATA_NAMES**: `string`\[]

Defined in: [models/paper.js:57](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L57)

## Functions

### computeExpirationDate()

> **computeExpirationDate**(`file`): `Date`

Defined in: [models/paper.js:133](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L133)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](#iocozyfile) | io.cozy.files document |

*Returns*

`Date`

Expiration date

*Description*

Computes et returns the expiration date of the given file, or null if it is not expiring

***

### computeExpirationNoticeDate()

> **computeExpirationNoticeDate**(`file`): `Date`

Defined in: [models/paper.js:169](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L169)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](#iocozyfile) | io.cozy.files document |

*Returns*

`Date`

Expiration notice date

*Description*

Computes et returns the expiration notice date of the given file, or null if it is not expiring

***

### computeExpirationNoticeLink()

> **computeExpirationNoticeLink**(`file`): `string`

Defined in: [models/paper.js:188](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L188)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](#iocozyfile) | io.cozy.files document |

*Returns*

`string`

Expiration notice link

*Description*

Computes and returns the expiration notice link of the given file, or null if it has none

***

### formatContactValue()

> **formatContactValue**(`contacts`): `string`

Defined in: [models/paper.js:459](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L459)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contacts` | `IOCozyContact`\[] | An array of contact |

*Returns*

`string`

Formatted and translated value of an array of contact

***

### formatDateMetadataValue()

> **formatDateMetadataValue**(`value`, `options`): `string`

Defined in: [models/paper.js:337](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L337)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `string` | The value of a metadata of type date |
| `options` | { `f`: `Function`; `lang`: `string`; } | Options |
| `options.f` | `Function` | Date formatting function |
| `options.lang` | `string` | Lang requested for the translation |

*Returns*

`string`

Formatted and translated value for the metadata

***

### formatInformationMetadataValue()

> **formatInformationMetadataValue**(`value`, `options`): `string`

Defined in: [models/paper.js:380](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L380)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `string` | The value of a metadata of type information |
| `options` | { `lang`: `string`; `name`: `string`; `qualificationLabel`: `string`; } | Options |
| `options.lang` | `string` | Lang requested for the translation |
| `options.name` | `string` | The name of the metadata |
| `options.qualificationLabel` | `string` | The qualification label of the metadata |

*Returns*

`string`

Formatted and translated value for the metadata

***

### formatMetadataQualification()

> **formatMetadataQualification**(`metadata`): `object`\[]

Defined in: [models/paper.js:256](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L256)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `metadata` | `any` | An io.cozy.files metadata object |

*Returns*

`object`\[]

Array of displayable metadata

*Description*

Select and format displayable metadata of a paper

***

### formatOtherMetadataValue()

> **formatOtherMetadataValue**(`value`, `options`): `string`

Defined in: [models/paper.js:434](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L434)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `string` | The value of a metadata of type other |
| `options` | { `lang`: `string`; `name`: `string`; } | Options |
| `options.lang` | `string` | Lang requested for the translation |
| `options.name` | `string` | The name of the metadata |

*Returns*

`string`

Formatted and translated value for the metadata

***

### getMetadataQualificationType()

> **getMetadataQualificationType**(`metadataName`): [`MetadataQualificationType`](#metadataqualificationtype)

Defined in: [models/paper.js:295](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L295)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `metadataName` | `string` | A metadata name |

*Returns*

[`MetadataQualificationType`](#metadataqualificationtype)

The type of the metadata

*Description*

Returns the type of the metatada from a metadata name

***

### getTranslatedNameForContact()

> **getTranslatedNameForContact**(`options`): `string`

Defined in: [models/paper.js:449](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L449)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | { `lang`: `string`; } | Options |
| `options.lang` | `string` | Lang requested for the translation |

*Returns*

`string`

Translated name for contact

***

### getTranslatedNameForDateMetadata()

> **getTranslatedNameForDateMetadata**(`name`, `options`): `string`

Defined in: [models/paper.js:324](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L324)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `name` | `string` | The name of a metadata of type date like 'expirationDate' or 'shootingDate' |
| `options` | { `lang`: `string`; } | Options |
| `options.lang` | `string` | Lang requested for the translation like 'fr' or 'en' |

*Returns*

`string`

Translated name for the metadata

***

### getTranslatedNameForInformationMetadata()

> **getTranslatedNameForInformationMetadata**(`name`, `options`): `string`

Defined in: [models/paper.js:357](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L357)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `name` | `string` | The name of a metadata of type information like 'national_id_card' or 'fine' |
| `options` | { `lang`: `string`; `qualificationLabel`: `string`; } | Options |
| `options.lang` | `string` | Lang requested for the translation |
| `options.qualificationLabel` | `string` | The qualification label of the metadata |

*Returns*

`string`

Translated name for the metadata

***

### getTranslatedNameForOtherMetadata()

> **getTranslatedNameForOtherMetadata**(`name`, `options`): `string`

Defined in: [models/paper.js:421](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L421)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `name` | `string` | The name of a metadata of type other like 'page' or 'qualification' |
| `options` | { `lang`: `string`; } | Options |
| `options.lang` | `string` | Lang requested for the translation |

*Returns*

`string`

Translated name for the metadata

***

### isExpired()

> **isExpired**(`file`): `boolean`

Defined in: [models/paper.js:200](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L200)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

*Description*

Tells if the given file is expiring and if today is after its expiration date

***

### isExpiring()

> **isExpiring**(`file`): `boolean`

Defined in: [models/paper.js:115](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L115)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

*Description*

Tells if a given file matches one of the known types of expiring papers

***

### isExpiringSoon()

> **isExpiringSoon**(`file`): `boolean`

Defined in: [models/paper.js:212](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L212)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

*Description*

Tells if the given file is expiring and if today is between its expiration notice date and its expiration date

***

### isForeignPaper()

> **isForeignPaper**(`file`): `boolean`

Defined in: [models/paper.js:512](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L512)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `file` | [`IOCozyFile`](#iocozyfile) | io.cozy.files document |

*Returns*

`boolean`

***

### makeExpirationDescription()

> **makeExpirationDescription**(`expirationDate`, `options`): `string`

Defined in: [models/paper.js:498](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L498)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `expirationDate` | `string` | Expiration date |
| `options` | { `lang`: `string`; } | Options |
| `options.lang` | `string` | Lang requested for the translation |

*Returns*

`string`

***

### makeExpiredMessage()

> **makeExpiredMessage**(`options`): `string`

Defined in: [models/paper.js:470](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L470)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | { `lang`: `string`; } | Options |
| `options.lang` | `string` | Lang requested for the translation |

*Returns*

`string`

***

### makeExpiresInMessage()

> **makeExpiresInMessage**(`expirationDate`, `options`): `string`

Defined in: [models/paper.js:482](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L482)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `expirationDate` | `string` | Expiration date |
| `options` | { `lang`: `string`; } | Options |
| `options.lang` | `string` | Lang requested for the translation |

*Returns*

`string`

***

### makeMetadataQualification()

> **makeMetadataQualification**(`params`): `object`

Defined in: [models/paper.js:231](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/paper.js#L231)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params` | { `knownMetadataPath`: `string`; `metadata`: `any`; `value?`: `string`; } | - |
| `params.knownMetadataPath` | `string` | Path of the metadata |
| `params.metadata` | `any` | An io.cozy.files metadata object |
| `params.value?` | `string` | Value of the metadata |

*Returns*

`object`

displayable metadata

##### name

> **name**: `string`

##### value

> **value**: `string`
