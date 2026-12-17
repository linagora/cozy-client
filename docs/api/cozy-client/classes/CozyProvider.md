[cozy-client](../README.md) / CozyProvider

# Class: CozyProvider

Defined in: [Provider.jsx:12](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L12)

## Extends

*   `Component`

## Constructors

### Constructor

> **new CozyProvider**(`props`, `context`): `CozyProvider`

Defined in: [Provider.jsx:22](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L22)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `props` | `any` |
| `context` | `any` |

*Returns*

`CozyProvider`

*Overrides*

`Component.constructor`

## Properties

### childContextTypes

> `static` **childContextTypes**: `object`

Defined in: [Provider.jsx:32](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L32)

#### client

> **client**: `Validator`<`object`> = `PropTypes.object.isRequired`

#### store

> **store**: `Requireable`<`object`> = `PropTypes.object`

***

### contextTypes

> `static` **contextTypes**: `object`

Defined in: [Provider.jsx:37](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L37)

#### store

> **store**: `Requireable`<`object`> = `PropTypes.object`

***

### propTypes

> `static` **propTypes**: `object`

Defined in: [Provider.jsx:13](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L13)

#### children

> **children**: `Validator`<`NonNullable`<`NonNullable`<`ReactElementLike` | `ReactElementLike`\[]>>>

#### client

> **client**: `Validator`<`object`> = `PropTypes.object.isRequired`

#### store

> **store**: `Requireable`<`InferProps`<{ `dispatch`: `Validator`<(...`args`) => `any`>; `getState`: `Validator`<(...`args`) => `any`>; `subscribe`: `Validator`<(...`args`) => `any`>; }>> = `storePropType`

## Methods

### getChildContext()

> **getChildContext**(): `object`

Defined in: [Provider.jsx:41](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L41)

*Returns*

`object`

##### client

> **client**: `any`

##### store

> **store**: `any`

***

### render()

> **render**(): `Element`

Defined in: [Provider.jsx:48](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L48)

*Returns*

`Element`

*Overrides*

`Component.render`
