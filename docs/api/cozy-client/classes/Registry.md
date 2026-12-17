[cozy-client](../README.md) / Registry

# Class: Registry

Defined in: [registry.js:39](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/registry.js#L39)

## Constructors

### Constructor

> **new Registry**(`options`): `Registry`

Defined in: [registry.js:40](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/registry.js#L40)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `options` | `any` |

*Returns*

`Registry`

## Properties

### client

> **client**: `any`

Defined in: [registry.js:44](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/registry.js#L44)

## Methods

### fetchApp()

> **fetchApp**(`slug`): `Promise`<`RegistryApp`>

Defined in: [registry.js:132](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/registry.js#L132)

Fetch the status of a single app on the registry

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `slug` | `string` | The slug of the app to fetch |

*Returns*

`Promise`<`RegistryApp`>

***

### fetchApps()

> **fetchApps**(`params`): `Promise`<`RegistryApp`\[]>

Defined in: [registry.js:96](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/registry.js#L96)

Fetch at most 200 apps from the channel

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params` | { `channel`: `RegistryAppChannel`; `limit`: `string`; `type`: `string`; } | Fetching parameters |
| `params.channel` | `RegistryAppChannel` | The channel of the apps to fetch |
| `params.limit` | `string` | maximum number of fetched apps - defaults to 200 |
| `params.type` | `string` | "webapp" or "konnector" |

*Returns*

`Promise`<`RegistryApp`\[]>

***

### fetchAppsInMaintenance()

> **fetchAppsInMaintenance**(): `Promise`<`RegistryApp`\[]>

Defined in: [registry.js:121](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/registry.js#L121)

Fetch the list of apps that are in maintenance mode

*Returns*

`Promise`<`RegistryApp`\[]>

***

### fetchAppVersion()

> **fetchAppVersion**(`params`): `Promise`<`RegistryApp`>

Defined in: [registry.js:146](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/registry.js#L146)

Fetch the latest version of an app for the given channel and slug

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params` | { `channel`: `RegistryAppChannel`; `slug`: `string`; `version`: `string`; } | Fetching parameters |
| `params.channel` | `RegistryAppChannel` | The channel of the app to fetch |
| `params.slug` | `string` | The slug of the app to fetch |
| `params.version` | `string` | The version of the app to fetch. Can also be "latest" |

*Returns*

`Promise`<`RegistryApp`>

***

### installApp()

> **installApp**(`app`, `source`): `Promise`<`any`>

Defined in: [registry.js:56](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/registry.js#L56)

Installs or updates an app from a source.

Accepts the terms if the app has them.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `app` | `RegistryApp` | App to be installed |
| `source` | `string` | String (ex: registry://drive/stable) |

*Returns*

`Promise`<`any`>

***

### uninstallApp()

> **uninstallApp**(`app`): `Promise`<`any`>

Defined in: [registry.js:80](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/registry.js#L80)

Uninstalls an app.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `app` | `RegistryApp` | App to be installed |

*Returns*

`Promise`<`any`>
