[cozy-client](../README.md) / [models](models.md) / contact

# contact

## Type Aliases

### FullnameAttributes

> **FullnameAttributes** = `"namePrefix"` | `"givenName"` | `"additionalName"` | `"familyName"` | `"nameSuffix"`

Defined in: [models/contact.js:9](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L9)

*Type Parameters*

| Type Parameter |
| ------ |

## Variables

### CONTACTS_DOCTYPE

> `const` **CONTACTS_DOCTYPE**: `"io.cozy.contacts"` = `'io.cozy.contacts'`

Defined in: [models/contact.js:6](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L6)

## Functions

### cleanFormattedAddress()

> **cleanFormattedAddress**(`formattedAddress`): `string`

Defined in: [models/contact.js:257](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L257)

Removed unwanted characters on contact's formatted address

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `formattedAddress` | `string` | The contact's formatted address |

*Returns*

`string`

***

### getDefaultSortIndexValue()

> **getDefaultSortIndexValue**(`contact`): `string`

Defined in: [models/contact.js:214](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L214)

Returns 'byFamilyNameGivenNameEmailCozyUrl' index of a contact

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   the contact's 'byFamilyNameGivenNameEmailCozyUrl' index

***

### getDisplayName()

> **getDisplayName**(`contact`): `string`

Defined in: [models/contact.js:176](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L176)

Returns a display name for the contact

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   the contact's display name

***

### getFormattedAddress()

> **getFormattedAddress**(`address`, `t`): `string`

Defined in: [models/contact.js:292](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L292)

Returns the contact's formatted address

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `address` | `ContactAddress` | A contact address |
| `t` | `Function` | Translate function |

*Returns*

`string`

*   The contact's formatted address

***

### getFullname()

> **getFullname**(`contact`): `string`

Defined in: [models/contact.js:137](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L137)

Returns the contact's fullname

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   The contact's fullname

***

### ~~getIndexByFamilyNameGivenNameEmailCozyUrl()~~

> **getIndexByFamilyNameGivenNameEmailCozyUrl**(`contact`): `string`

Defined in: [models/contact.js:235](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L235)

Returns 'byFamilyNameGivenNameEmailCozyUrl' index of a contact

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   the contact's 'byFamilyNameGivenNameEmailCozyUrl' index

*Deprecated*

Prefer to use getDefaultSortIndexValue.

***

### getInitials()

> **getInitials**(`contact`): `string`

Defined in: [models/contact.js:23](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L23)

Returns the initials of the contact.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   the contact's initials

***

### getPrimaryAddress()

> **getPrimaryAddress**(`contact`): `string`

Defined in: [models/contact.js:96](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L96)

Returns the contact's main address

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   The contact's main address

***

### getPrimaryCozy()

> **getPrimaryCozy**(`contact`): `string`

Defined in: [models/contact.js:61](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L61)

Returns the contact's main cozy

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `Partial`<`IOCozyContact`> | A contact |

*Returns*

`string`

*   The contact's main cozy

***

### getPrimaryCozyDomain()

> **getPrimaryCozyDomain**(`contact`): `string`

Defined in: [models/contact.js:72](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L72)

Returns the contact's main cozy url without protocol

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `Partial`<`IOCozyContact`> | A contact |

*Returns*

`string`

*   The contact's main cozy url

***

### getPrimaryEmail()

> **getPrimaryEmail**(`contact`): `string`

Defined in: [models/contact.js:50](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L50)

Returns the contact's main email

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `Partial`<`IOCozyContact`> | A contact |

*Returns*

`string`

*   The contact's main email

***

### getPrimaryOrFirst()

> **getPrimaryOrFirst**(`property`): (`obj`) => `any`

Defined in: [models/contact.js:12](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L12)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `property` | `any` |

*Returns*

(`obj`) => `any`

***

### getPrimaryPhone()

> **getPrimaryPhone**(`contact`): `string`

Defined in: [models/contact.js:87](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L87)

Returns the contact's main phone number

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   The contact's main phone number

***

### isContact()

> **isContact**(`doc`): `boolean`

Defined in: [models/contact.js:249](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L249)

Whether the document is a contact

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `doc` | `CozyClientDocument` | A document (from io.cozy.something, or com.bitwarden or anything else) |

*Returns*

`boolean`

***

### makeDefaultSortIndexValue()

> **makeDefaultSortIndexValue**(`contact`): `string`

Defined in: [models/contact.js:190](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L190)

Makes 'byFamilyNameGivenNameEmailCozyUrl' index of a contact

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `Partial`<`IOCozyContact`> | A contact |

*Returns*

`string`

*   the contact's 'byFamilyNameGivenNameEmailCozyUrl' index

***

### makeDisplayName()

> **makeDisplayName**(`contact`, `opts?`): `string`

Defined in: [models/contact.js:152](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L152)

Makes displayName from contact data

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `Partial`<`IOCozyContact`> | A contact |
| `opts?` | { `attributesFullname`: [`FullnameAttributes`](#fullnameattributes)\[]; } | Options |
| `opts.attributesFullname` | [`FullnameAttributes`](#fullnameattributes)\[] | - |

*Returns*

`string`

*   The contact's displayName

***

### makeFullname()

> **makeFullname**(`contact`, `opts?`): `string`

Defined in: [models/contact.js:117](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L117)

Makes fullname from contact name

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `Partial`<`IOCozyContact`> | A contact |
| `opts?` | { `attributesFullname`: [`FullnameAttributes`](#fullnameattributes)\[]; } | Options |
| `opts.attributesFullname` | [`FullnameAttributes`](#fullnameattributes)\[] | - |

*Returns*

`string`

*   The contact's fullname

***

### updateIndexFullNameAndDisplayName()

> **updateIndexFullNameAndDisplayName**(`contact`): `any`

Defined in: [models/contact.js:315](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L315)

Update fullname, displayName and Index values of a contact

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `contact` | `Partial`<`IOCozyContact`> | an io.cozy.contact document |

*Returns*

`any`

an io.cozy.contact document
