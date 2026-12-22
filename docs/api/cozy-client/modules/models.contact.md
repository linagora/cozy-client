[cozy-client](../README.md) / [models](models.md) / contact

# Namespace: contact

[models](models.md).contact

## Type aliases

### FullnameAttributes

Ƭ **FullnameAttributes**<>: `"namePrefix"` | `"givenName"` | `"additionalName"` | `"familyName"` | `"nameSuffix"`

*Defined in*

[packages/cozy-client/src/models/contact.js:9](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L9)

## Variables

### CONTACTS_DOCTYPE

• `Const` **CONTACTS_DOCTYPE**: `"io.cozy.contacts"`

*Defined in*

[packages/cozy-client/src/models/contact.js:6](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L6)

## Functions

### cleanFormattedAddress

▸ **cleanFormattedAddress**(`formattedAddress`): `string`

Removed unwanted characters on contact's formatted address

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `formattedAddress` | `string` | The contact's formatted address |

*Returns*

`string`

*Defined in*

[packages/cozy-client/src/models/contact.js:264](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L264)

***

### getDefaultSortIndexValue

▸ **getDefaultSortIndexValue**(`contact`): `string`

Returns 'byFamilyNameGivenNameEmailCozyUrl' index of a contact

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   the contact's 'byFamilyNameGivenNameEmailCozyUrl' index

*Defined in*

[packages/cozy-client/src/models/contact.js:221](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L221)

***

### getDisplayName

▸ **getDisplayName**(`contact`): `string`

Returns a display name for the contact

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   the contact's display name

*Defined in*

[packages/cozy-client/src/models/contact.js:183](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L183)

***

### getFormattedAddress

▸ **getFormattedAddress**(`address`, `t`): `string`

Returns the contact's formatted address

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `address` | `any` | A contact address |
| `t` | `Function` | Translate function |

*Returns*

`string`

*   The contact's formatted address

*Defined in*

[packages/cozy-client/src/models/contact.js:299](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L299)

***

### getFullname

▸ **getFullname**(`contact`): `string`

Returns the contact's fullname

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   The contact's fullname

*Defined in*

[packages/cozy-client/src/models/contact.js:144](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L144)

***

### getIndexByFamilyNameGivenNameEmailCozyUrl

▸ **getIndexByFamilyNameGivenNameEmailCozyUrl**(`contact`): `string`

Returns 'byFamilyNameGivenNameEmailCozyUrl' index of a contact

**`deprecated`** Prefer to use getDefaultSortIndexValue.

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   the contact's 'byFamilyNameGivenNameEmailCozyUrl' index

*Defined in*

[packages/cozy-client/src/models/contact.js:242](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L242)

***

### getInitials

▸ **getInitials**(`contact`): `string`

Returns the initials of the contact.

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   the contact's initials

*Defined in*

[packages/cozy-client/src/models/contact.js:30](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L30)

***

### getPrimaryAddress

▸ **getPrimaryAddress**(`contact`): `string`

Returns the contact's main address

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   The contact's main address

*Defined in*

[packages/cozy-client/src/models/contact.js:103](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L103)

***

### getPrimaryCozy

▸ **getPrimaryCozy**(`contact`): `string`

Returns the contact's main cozy

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   The contact's main cozy

*Defined in*

[packages/cozy-client/src/models/contact.js:68](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L68)

***

### getPrimaryCozyDomain

▸ **getPrimaryCozyDomain**(`contact`): `string`

Returns the contact's main cozy url without protocol

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   The contact's main cozy url

*Defined in*

[packages/cozy-client/src/models/contact.js:79](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L79)

***

### getPrimaryEmail

▸ **getPrimaryEmail**(`contact`): `string`

Returns the contact's main email

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   The contact's main email

*Defined in*

[packages/cozy-client/src/models/contact.js:57](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L57)

***

### getPrimaryOrFirst

▸ **getPrimaryOrFirst**(`property`): (`obj`: `any`) => `any`

*Parameters*

| Name | Type |
| :------ | :------ |
| `property` | `any` |

*Returns*

`fn`

▸ (`obj`): `any`

*Parameters*

| Name | Type |
| :------ | :------ |
| `obj` | `any` |

*Returns*

`any`

*Defined in*

[packages/cozy-client/src/models/contact.js:12](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L12)

***

### getPrimaryPhone

▸ **getPrimaryPhone**(`contact`): `string`

Returns the contact's main phone number

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   The contact's main phone number

*Defined in*

[packages/cozy-client/src/models/contact.js:94](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L94)

***

### isContact

▸ **isContact**(`doc`): `boolean`

Whether the document is a contact

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `doc` | `any` | A document (from io.cozy.something, or com.bitwarden or anything else) |

*Returns*

`boolean`

*Defined in*

[packages/cozy-client/src/models/contact.js:256](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L256)

***

### makeDefaultSortIndexValue

▸ **makeDefaultSortIndexValue**(`contact`): `string`

Makes 'byFamilyNameGivenNameEmailCozyUrl' index of a contact

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |

*Returns*

`string`

*   the contact's 'byFamilyNameGivenNameEmailCozyUrl' index

*Defined in*

[packages/cozy-client/src/models/contact.js:197](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L197)

***

### makeDisplayName

▸ **makeDisplayName**(`contact`, `opts`): `string`

Makes displayName from contact data

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |
| `opts` | `Object` | - |
| `opts.attributesFullname` | [`FullnameAttributes`](models.contact.md#fullnameattributes)\[] | - |

*Returns*

`string`

*   The contact's displayName

*Defined in*

[packages/cozy-client/src/models/contact.js:159](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L159)

***

### makeFullname

▸ **makeFullname**(`contact`, `opts`): `string`

Makes fullname from contact name

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `IOCozyContact` | A contact |
| `opts` | `Object` | - |
| `opts.attributesFullname` | [`FullnameAttributes`](models.contact.md#fullnameattributes)\[] | - |

*Returns*

`string`

*   The contact's fullname

*Defined in*

[packages/cozy-client/src/models/contact.js:124](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L124)

***

### updateIndexFullNameAndDisplayName

▸ **updateIndexFullNameAndDisplayName**(`contact`): `any`

Update fullname, displayName and Index values of a contact

*Parameters*

| Name | Type | Description |
| :------ | :------ | :------ |
| `contact` | `any` | an io.cozy.contact document |

*Returns*

`any`

an io.cozy.contact document

*Defined in*

[packages/cozy-client/src/models/contact.js:322](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/contact.js#L322)
