[cozy-client](../README.md) / [models](models.md) / account

# account

## Functions

### buildAccount()

> **buildAccount**(`konnector`, `authData`): `IOCozyAccount`

Defined in: [models/account.js:113](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/account.js#L113)

Transforms account auth data to io.cozy.accounts document

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `konnector` | `IOCozyKonnector` | Konnector related to account |
| `authData` | `any` | Authentication data |

*Returns*

`IOCozyAccount`

io.cozy.accounts attributes

***

### getAccountLogin()

> **getAccountLogin**(`account`): `string`

Defined in: [models/account.js:79](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/account.js#L79)

Get the account login field value from a given account

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `account` | `IOCozyAccount` | the given cozy account |

*Returns*

`string`

*   Account login

***

### getAccountName()

> **getAccountName**(`account`): `string`

Defined in: [models/account.js:97](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/account.js#L97)

Get the account name from a given account

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `account` | `IOCozyAccount` | the given cozy account |

*Returns*

`string`

*   Account name

***

### getContractSyncStatusFromAccount()

> **getContractSyncStatusFromAccount**(`account`, `contractId`): `boolean`

Defined in: [models/account.js:44](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/account.js#L44)

Returns whether a contract is synced from account relationship

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `account` | `IOCozyAccount` | Cozy account |
| `contractId` | `string` | contract identifier |

*Returns*

`boolean`

synchronisation status

***

### getMutedErrors()

> **getMutedErrors**(`account`): `any`\[]

Defined in: [models/account.js:15](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/account.js#L15)

getMutedErrors - Returns the list of errors that have been muted for the given account

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `account` | `IOCozyAccount` | io.cozy.accounts |

*Returns*

`any`\[]

An array of errors with a `type` and `mutedAt` field

***

### isAccountWithTrigger()

> **isAccountWithTrigger**(`client`, `account`): `Promise`<`boolean`>

Defined in: [models/account.js:129](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/account.js#L129)

Look if the given account has an associated trigger or not.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | CozyClient instance |
| `account` | `IOCozyAccount` | account document |

*Returns*

`Promise`<`boolean`>

***

### muteError()

> **muteError**(`account`, `errorType`): `IOCozyAccount`

Defined in: [models/account.js:25](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/account.js#L25)

muteError - Adds an error to the list of muted errors for the given account

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `account` | `IOCozyAccount` | io.cozy.accounts |
| `errorType` | `string` | The type of the error to mute |

*Returns*

`IOCozyAccount`

An updated io.cozy.accounts

***

### setContractSyncStatusInAccount()

> **setContractSyncStatusInAccount**(`account`, `contractId`, `syncStatus`): `IOCozyAccount`

Defined in: [models/account.js:60](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/account.js#L60)

Sets contract sync status into account relationship

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `account` | `IOCozyAccount` | Cozy account |
| `contractId` | `string` | contract identifier |
| `syncStatus` | `string` | synchronisation status |

*Returns*

`IOCozyAccount`
