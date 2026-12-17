[cozy-client](../README.md) / [models](models.md) / dacc

# dacc

## Interfaces

*   [Params](../interfaces/models.dacc.Params.md)

## Functions

### buildAggregateParams()

> **buildAggregateParams**(`params`): `DACCAggregatesParams`

Defined in: [models/dacc.js:102](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/dacc.js#L102)

Build parameters to request DACC aggregate

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `params` | [`Params`](../interfaces/models.dacc.Params.md) | The unformatted DACC aggregate params |

*Returns*

`DACCAggregatesParams`

***

### checkMeasureParams()

> **checkMeasureParams**(`measure`): `void`

Defined in: [models/dacc.js:24](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/dacc.js#L24)

Throw an errror if a DACC parameter is incorrect.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `measure` | `DACCMeasure` | The DACC measure |

*Returns*

`void`

***

### fetchAggregatesFromDACC()

> **fetchAggregatesFromDACC**(`client`, `remoteDoctype`, `params`): `Promise`<`DACCAggregatesResponse`>

Defined in: [models/dacc.js:127](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/dacc.js#L127)

Send measures to a DACC through a remote doctype

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The CozyClient instance |
| `remoteDoctype` | `string` | The remote doctype to use |
| `params` | `DACCAggregatesParams` | The request params |

*Returns*

`Promise`<`DACCAggregatesResponse`>

***

### isCorrectDateFormat()

> **isCorrectDateFormat**(`date`): `boolean`

Defined in: [models/dacc.js:10](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/dacc.js#L10)

Check whether or not the given date is in YYYY-MM-DD format

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `date` | `string` | The date to check |

*Returns*

`boolean`

***

### sendMeasureToDACC()

> **sendMeasureToDACC**(`client`, `remoteDoctype`, `measure`): `Promise`<`void`>

Defined in: [models/dacc.js:71](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/dacc.js#L71)

Send measures to a DACC through a remote doctype

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The CozyClient instance |
| `remoteDoctype` | `string` | The remote doctype to use |
| `measure` | `DACCMeasure` | The DACC measure |

*Returns*

`Promise`<`void`>
