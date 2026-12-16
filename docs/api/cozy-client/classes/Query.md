[cozy-client](../README.md) / Query

# Class: Query

Defined in: [Query.jsx:91](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L91)

## Extends

*   `Component`

## Constructors

### Constructor

> **new Query**(`props`, `context`): `Query`

Defined in: [Query.jsx:92](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L92)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `props` | `any` |
| `context` | `any` |

*Returns*

`Query`

*Overrides*

`Component.constructor`

## Properties

### childrenArgs

> **childrenArgs**: `any`\[]

Defined in: [Query.jsx:164](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L164)

***

### client

> **client**: [`CozyClient`](CozyClient.md)

Defined in: [Query.jsx:106](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L106)

Current client

***

### observableQuery

> **observableQuery**: `ObservableQuery`

Defined in: [Query.jsx:112](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L112)

Observable query to connect store to query

***

### queryUnsubscribe

> **queryUnsubscribe**: `Function`

Defined in: [Query.jsx:118](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L118)

Callback to unsubscribe from observable query

***

### contextTypes

> `static` **contextTypes**: `object`

Defined in: [Query.jsx:174](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L174)

#### client

> **client**: `Requireable`<`object`> = `PropTypes.object`

#### store

> **store**: `Requireable`<`object`> = `PropTypes.object`

***

### defaultProps

> `static` **defaultProps**: `object`

Defined in: [Query.jsx:208](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L208)

#### enabled

> **enabled**: `boolean` = `true`

***

### propTypes

> `static` **propTypes**: `object`

Defined in: [Query.jsx:181](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L181)

#### as

> **as**: `Requireable`<`string`> = `PropTypes.string`

Name of the query

#### children

> **children**: `Validator`<(...`args`) => `any`> = `PropTypes.func.isRequired`

Function called with the data from the query

#### enabled

> **enabled**: `Requireable`<`boolean`> = `PropTypes.bool`

If set to false, query won't be executed

#### fetchPolicy

> **fetchPolicy**: `Requireable`<(...`args`) => `any`> = `PropTypes.func`

Decides if the query is fetched at mount time. If not present
the query is always fetched at mount time. Receives the current
state of the query from the store as 1st argument.

*Example*

If you want to only fetch queries that are older than 30 seconds:

```js
const cache30s = ({ lastUpdate }) => {
  return !lastUpdate || (Date.now() - 30 * 1000 > lastUpdate)
}
<Query fetchPolicy={cache30s} ... />
```

#### query

> **query**: `Validator`<`object`>

Query definition that will be executed and observed

## Methods

### componentDidMount()

> **componentDidMount**(): `void`

Defined in: [Query.jsx:124](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L124)

Called immediately after a component is mounted. Setting state here will trigger re-rendering.

*Returns*

`void`

*Overrides*

`Component.componentDidMount`

***

### componentDidUpdate()

> **componentDidUpdate**(`prevProps`): `void`

Defined in: [Query.jsx:146](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L146)

Called immediately after updating occurs. Not called for the initial render.

The snapshot is only present if getSnapshotBeforeUpdate is present and returns non-null.

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `prevProps` | `any` |

*Returns*

`void`

*Overrides*

`Component.componentDidUpdate`

***

### componentWillUnmount()

> **componentWillUnmount**(): `void`

Defined in: [Query.jsx:152](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L152)

Called immediately before a component is destroyed. Perform any necessary cleanup in this method, such as
cancelled network requests, or cleaning up any DOM elements created in `componentDidMount`.

*Returns*

`void`

*Overrides*

`Component.componentWillUnmount`

***

### executeQueryRespectingFetchPolicy()

> **executeQueryRespectingFetchPolicy**(): `void`

Defined in: [Query.jsx:131](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L131)

*Returns*

`void`

***

### onQueryChange()

> **onQueryChange**(): `void`

Defined in: [Query.jsx:158](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L158)

*Returns*

`void`

***

### recomputeChildrenArgs()

> **recomputeChildrenArgs**(): `void`

Defined in: [Query.jsx:163](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L163)

*Returns*

`void`

***

### render()

> **render**(): `any`

Defined in: [Query.jsx:167](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Query.jsx#L167)

*Returns*

`any`

*Overrides*

`Component.render`
