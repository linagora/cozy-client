[cozy-client](../README.md) / [models](../modules/models.md) / [timeseries](../modules/models.timeseries.md) / TimeSeries

# Interface: TimeSeries

Defined in: [models/timeseries.js:21](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/timeseries.js#L21)

## Properties

### dataType

> **dataType**: `string`

Defined in: [models/timeseries.js:22](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/timeseries.js#L22)

{String} - The type of time series, e.g. 'electricity'

***

### endDate

> **endDate**: `Date`

Defined in: [models/timeseries.js:24](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/timeseries.js#L24)

{Date} - The end date of the series

***

### endType

> **endType**: `Date`

Defined in: [models/timeseries.js:25](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/timeseries.js#L25)

{Date} - The starting date of the series

***

### series

> **series**: `any`\[]

Defined in: [models/timeseries.js:28](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/timeseries.js#L28)

{Array} - An array of objects representing the time series

***

### source

> **source**: `string`

Defined in: [models/timeseries.js:26](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/timeseries.js#L26)

{String} - The data source, e.g. 'enedis.fr'

***

### startDate

> **startDate**: `Date`

Defined in: [models/timeseries.js:23](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/timeseries.js#L23)

{Date} - The starting date of the series

***

### theme

> **theme**: `string`

Defined in: [models/timeseries.js:27](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/timeseries.js#L27)

{String} - The theme used to group time series, e.g. 'energy'
