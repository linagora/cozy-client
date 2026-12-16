[cozy-client](../README.md) / [models](models.md) / instance

# instance

## Interfaces

*   [DiskInfos](../interfaces/models.instance.DiskInfos.md)
*   [DiskInfosRaw](../interfaces/models.instance.DiskInfosRaw.md)
*   [SettingsInfo](../interfaces/models.instance.SettingsInfo.md)

## Type Aliases

### ContextInfo

> **ContextInfo** = `Record`<`string`, `any`>

Defined in: [models/instance.js:10](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/instance.js#L10)

*Type Parameters*

| Type Parameter |
| ------ |

***

### DiskUsageInfo

> **DiskUsageInfo** = `Record`<`string`, `any`>

Defined in: [models/instance.js:11](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/instance.js#L11)

*Type Parameters*

| Type Parameter |
| ------ |

***

### InstanceInfo

> **InstanceInfo** = `Record`<`string`, `any`>

Defined in: [models/instance.js:9](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/instance.js#L9)

*Type Parameters*

| Type Parameter |
| ------ |

## Functions

### arePremiumLinksEnabled()

> **arePremiumLinksEnabled**(`instanceInfo`): `boolean`

Defined in: [models/instance.js:25](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/instance.js#L25)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `instanceInfo` | `any` |

*Returns*

`boolean`

***

### buildPremiumLink()

> **buildPremiumLink**(`instanceInfo`): `string`

Defined in: [models/instance.js:70](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/instance.js#L70)

Returns the link to the Premium page on the Cozy's Manager

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `instanceInfo` | [`InstanceInfo`](#instanceinfo) | Instance information |

*Returns*

`string`

***

### getUuid()

> **getUuid**(`instanceInfo`): `any`

Defined in: [models/instance.js:32](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/instance.js#L32)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `instanceInfo` | `any` |

*Returns*

`any`

***

### hasAnOffer()

> **hasAnOffer**(`data`): `boolean`

Defined in: [models/instance.js:56](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/instance.js#L56)

Returns if an instance has subscribed to one of our offers

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `data` | [`SettingsInfo`](../interfaces/models.instance.SettingsInfo.md) | Object containing all the results from /settings/\* |

*Returns*

`boolean`

Does the cozy have offers

***

### hasPasswordDefinedAttribute()

> **hasPasswordDefinedAttribute**(`client`): `Promise`<`boolean`>

Defined in: [models/instance.js:87](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/instance.js#L87)

Checks the value of the password_defined attribute

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The CozyClient instance |

*Returns*

`Promise`<`boolean`>

*   Returns the value of the password_defined attribute

***

### isFreemiumUser()

> **isFreemiumUser**(`instanceInfo`): `boolean`

Defined in: [models/instance.js:28](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/instance.js#L28)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `instanceInfo` | `any` |

*Returns*

`boolean`

***

### isSelfHosted()

> **isSelfHosted**(`instanceInfo`): `boolean`

Defined in: [models/instance.js:22](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/instance.js#L22)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `instanceInfo` | `any` |

*Returns*

`boolean`

***

### makeDiskInfos()

> **makeDiskInfos**(`usage`, `quota?`): [`DiskInfos`](../interfaces/models.instance.DiskInfos.md)

Defined in: [models/instance.js:159](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/instance.js#L159)

Make human readable information from disk information (usage, quota)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `usage` | `string` | `number` | Value in bytes representing the space used |
| `quota?` | `string` | `number` | Value in bytes representing the maximum space available |

*Returns*

[`DiskInfos`](../interfaces/models.instance.DiskInfos.md)

*   Return a set of human readable information about disk

***

### shouldDisplayOffers()

> **shouldDisplayOffers**(`data`): `boolean`

Defined in: [models/instance.js:42](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/instance.js#L42)

Returns whether an instance is concerned by our offers

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `data` | [`SettingsInfo`](../interfaces/models.instance.SettingsInfo.md) | Object containing all the results from /settings/\* |

*Returns*

`boolean`

Should we display offers
