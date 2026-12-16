[cozy-client](../README.md) / CozyProvider

# Class: CozyProvider

Defined in: [Provider.jsx:11](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L11)

## Extends

*   `Component`

## Constructors

### Constructor

> **new CozyProvider**(`props`, `context`): `CozyProvider`

Defined in: [Provider.jsx:21](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L21)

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

Defined in: [Provider.jsx:31](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L31)

#### client

> **client**: `Validator`<`object`> = `PropTypes.object.isRequired`

#### store

> **store**: `Requireable`<`object`> = `PropTypes.object`

***

### contextTypes

> `static` **contextTypes**: `object`

Defined in: [Provider.jsx:36](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L36)

#### store

> **store**: `Requireable`<`object`> = `PropTypes.object`

***

### propTypes

> `static` **propTypes**: `object`

Defined in: [Provider.jsx:12](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L12)

#### children

> **children**: `Validator`<`NonNullable`<`NonNullable`<`ReactElementLike` | `ReactElementLike`\[]>>>

#### client

> **client**: `Validator`<`object`> = `PropTypes.object.isRequired`

#### store

> **store**: `Requireable`<`InferProps`<{ `dispatch`: `Validator`<(...`args`) => `any`>; `getState`: `Validator`<(...`args`) => `any`>; `subscribe`: `Validator`<(...`args`) => `any`>; }>> = `storePropType`

## Methods

### getChildContext()

> **getChildContext**(): `object`

Defined in: [Provider.jsx:40](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L40)

*Returns*

`object`

##### client

> **client**: `any`

##### store

> **store**: `any`

***

### render()

> **render**(): `Element`

Defined in: [Provider.jsx:47](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/Provider.jsx#L47)

*Returns*

`Element`

*Overrides*

`Component.render`
