[cozy-client](../README.md) / manifest

# manifest

## Variables

### legacyLoginFields

> `const` **legacyLoginFields**: `string`\[]

Defined in: [models/manifest.js:11](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/manifest.js#L11)

Legacy login fields declared by some konnectors

***

### ROLE_IDENTIFIER

> `const` **ROLE_IDENTIFIER**: `"identifier"` = `'identifier'`

Defined in: [models/manifest.js:6](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/manifest.js#L6)

## Functions

### areTermsValid()

> **areTermsValid**(`terms`): `boolean`

Defined in: [models/manifest.js:63](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/manifest.js#L63)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `terms` | `any` |

*Returns*

`boolean`

***

### getIdentifier()

> **getIdentifier**(`fields?`): `string`

Defined in: [models/manifest.js:161](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/manifest.js#L161)

Returns the key for the field having the role=identifier attribute

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fields?` | `ManifestFields` | Konnector fields |

*Returns*

`string`

The key for the identifier field, example 'login'

***

### isPartnershipValid()

> **isPartnershipValid**(`partnership`): `boolean`

Defined in: [models/manifest.js:67](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/manifest.js#L67)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `partnership` | `any` |

*Returns*

`boolean`

***

### sanitize()

> **sanitize**(`manifest`): `SanitizedManifest`

Defined in: [models/manifest.js:77](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/manifest.js#L77)

Normalize app manifest, retro-compatibility for old manifests

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `manifest` | `Manifest` | app manifest to normalize |

*Returns*

`SanitizedManifest`

***

### sanitizeCategories()

> **sanitizeCategories**(`categories`): `any`\[]

Defined in: [models/manifest.js:56](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/manifest.js#L56)

Filters unauthorized categories. Defaults to \['others'] if no suitable category.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `categories` | `any`\[] | Array of categories |

*Returns*

`any`\[]

sanitized categories

***

### sanitizeIdentifier()

> **sanitizeIdentifier**(`fields`): `ManifestFields`

Defined in: [models/manifest.js:130](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/manifest.js#L130)

Ensures that fields has at least one field with the role 'identifier'

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fields` | `ManifestFields` | Manifest fields |

*Returns*

`ManifestFields`

*   Sanitized manifest fields
