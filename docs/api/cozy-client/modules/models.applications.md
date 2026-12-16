[cozy-client](../README.md) / [models](models.md) / applications

# applications

## Interfaces

*   [Entrypoint](../interfaces/models.applications.Entrypoint.md)
*   [EntrypointCondition](../interfaces/models.applications.EntrypointCondition.md)
*   [EntrypointTitle](../interfaces/models.applications.EntrypointTitle.md)

## Functions

### checkEntrypointCondition()

> **checkEntrypointCondition**(`entrypointCondition`): `boolean`

Defined in: [models/applications.js:152](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/applications.js#L152)

Checks if an entrypoint condition is satisfied

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `entrypointCondition` | [`EntrypointCondition`](../interfaces/models.applications.EntrypointCondition.md) | The condition to check |

*Returns*

`boolean`

True if the condition is satisfied

***

### filterEntrypoints()

> **filterEntrypoints**(`entrypoints`): [`Entrypoint`](../interfaces/models.applications.Entrypoint.md)\[]

Defined in: [models/applications.js:189](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/applications.js#L189)

Filters entrypoints based on whether they should be displayed

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `entrypoints` | [`Entrypoint`](../interfaces/models.applications.Entrypoint.md)\[] | Array of entrypoints |

*Returns*

[`Entrypoint`](../interfaces/models.applications.Entrypoint.md)\[]

Filtered array of entrypoints that should be displayed

***

### getAppDisplayName()

> **getAppDisplayName**(`app`, `lang`): `string`

Defined in: [models/applications.js:83](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/applications.js#L83)

getAppDisplayName - Combines the translated prefix and name of the app into a single string.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `app` | `any` | io.cozy.apps or io.cozy.konnectors document |
| `lang` | `string` | Locale to use |

*Returns*

`string`

Name of the app suitable for display

***

### getStoreInstallationURL()

> **getStoreInstallationURL**(`appData?`, `app?`): `string`

Defined in: [models/applications.js:38](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/applications.js#L38)

Returns the store URL to install/update an app/konnector

*Parameters*

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `appData?` | `any`\[] | `[]` | Apps data, as returned by endpoint /apps/ or /konnectors/ |
| `app?` | { `slug?`: `string`; } | `{}` | AppObject |
| `app.slug?` | `string` | `undefined` | - |

*Returns*

`string`

URL as string

***

### getStoreURL()

> **getStoreURL**(`appData?`, `app?`): `string`

Defined in: [models/applications.js:15](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/applications.js#L15)

Returns the store URL of an app/konnector

*Parameters*

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `appData?` | `any`\[] | `[]` | Apps data, as returned by endpoint /apps/ or /konnectors |
| `app?` | { `slug?`: `string`; } | `{}` | AppObject |
| `app.slug?` | `string` | `undefined` | - |

*Returns*

`string`

URL as string

***

### getUrl()

> **getUrl**(`app`): `string`

Defined in: [models/applications.js:63](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/applications.js#L63)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `app` | `Partial`<`IOCozyApp`> | io.cozy.apps document |

*Returns*

`string`

url to the app

***

### isInstalled()

> **isInstalled**<`T`>(`apps?`, `wantedApp?`): `T` & `object`

Defined in: [models/applications.js:55](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/applications.js#L55)

*Type Parameters*

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-t"></a> `T` |  |

*Parameters*

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `apps?` | (`T` & `object`)\[] | `[]` | Array of apps returned by /apps /konnectors |
| `wantedApp?` | { `slug?`: `string`; } | `{}` | io.cozy.app with at least a slug |
| `wantedApp.slug?` | `string` | `undefined` | - |

*Returns*

`T` & `object`

The io.cozy.app is installed or undefined if not

***

### selectEntrypoints()

> **selectEntrypoints**(`entrypoints`, `names`): [`Entrypoint`](../interfaces/models.applications.Entrypoint.md)\[]

Defined in: [models/applications.js:179](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/applications.js#L179)

Selects entrypoints by their names

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `entrypoints` | [`Entrypoint`](../interfaces/models.applications.Entrypoint.md)\[] | Array of entrypoints |
| `names` | `string`\[] | Array of entrypoint names to select |

*Returns*

[`Entrypoint`](../interfaces/models.applications.Entrypoint.md)\[]

Filtered array of entrypoints

***

### shouldDisplayEntrypoint()

> **shouldDisplayEntrypoint**(`entrypoint`): `boolean`

Defined in: [models/applications.js:166](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/applications.js#L166)

Checks if an entrypoint should be displayed based on its conditions

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `entrypoint` | [`Entrypoint`](../interfaces/models.applications.Entrypoint.md) | The entrypoint to check |

*Returns*

`boolean`

True if all conditions are satisfied

***

### sortApplicationsList()

> **sortApplicationsList**<`T`>(`apps`, `slugsOrder`): (`T` & `object`)\[]

Defined in: [models/applications.js:110](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/applications.js#L110)

sortApplicationsList - Sort the apps based on the slugs in parameters. Apps listed in the slugsOrder array will be added first
and will respect the order defined by slugsOrder and other apps will be added after.

*Type Parameters*

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-t-1"></a> `T` |  |

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `apps` | (`T` & `object`)\[] | io.cozy.apps array |
| `slugsOrder` | `string`\[] | slugs array |

*Returns*

(`T` & `object`)\[]

io.cozy.apps array
