[cozy-client](../README.md) / [models](models.md) / timeseries

# timeseries

## Interfaces

*   [TimeSeries](../interfaces/models.timeseries.TimeSeries.md)
*   [TimeSeriesJSONAPI](../interfaces/models.timeseries.TimeSeriesJSONAPI.md)

## Functions

### fetchTimeSeriesByIntervalAndSource()

> **fetchTimeSeriesByIntervalAndSource**(`client`, `params`): `Promise`<[`TimeSeriesJSONAPI`](../interfaces/models.timeseries.TimeSeriesJSONAPI.md)>

Defined in: [models/timeseries.js:77](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/timeseries.js#L77)

Helper to retrieve time series by their date interval and source.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The CozyClient instance |
| `params` | { `dataType`: `string`; `endDate`: `Date`; `limit`: `number`; `source`: `string`; `startDate`: `Date`; } | The query params |
| `params.dataType` | `string` | The type of time series, e.g. 'electricity' |
| `params.endDate` | `Date` | The end date of the series |
| `params.limit` | `number` | Number of serie items to retrieve |
| `params.source` | `string` | The data source, e.g. 'enedis.fr' |
| `params.startDate` | `Date` | The starting date of the series |

*Returns*

`Promise`<[`TimeSeriesJSONAPI`](../interfaces/models.timeseries.TimeSeriesJSONAPI.md)>

The TimeSeries found by the query in JSON-API format

***

### saveTimeSeries()

> **saveTimeSeries**(`client`, `timeseriesOption`): `Promise`<`any`>

Defined in: [models/timeseries.js:39](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/timeseries.js#L39)

Helper to save a time series document.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | The CozyClient instance |
| `timeseriesOption` | [`TimeSeries`](../interfaces/models.timeseries.TimeSeries.md) | The time series to save |

*Returns*

`Promise`<`any`>
