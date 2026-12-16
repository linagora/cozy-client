[cozy-client](../README.md) / [models](../modules/models.md) / [document](../modules/models.document.md) / Qualification

# Class: Qualification

Defined in: [models/document/qualification.js:25](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L25)

This class is used to create document Qualification, i.e. metadata
attributes used to describe the document.
The qualifications model is stored in the assets, associating
labels to attributes, namely: purpose, sourceCategory, sourceSubCategory
and subjects.
A qualification can be customized accordingly to rules detailed in
the checkValueAttributes method.

## Constructors

### Constructor

> **new Qualification**(`label`, `attributes?`): `Qualification`

Defined in: [models/document/qualification.js:30](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L30)

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `label` | `string` | The qualification label |
| `attributes?` | `QualificationAttributes` | Qualification's attributes |

*Returns*

`Qualification`

## Properties

### icon

> **icon**: `string`

Defined in: [models/document/qualification.js:38](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L38)

***

### label

> **label**: `string`

Defined in: [models/document/qualification.js:42](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L42)

***

### purpose

> **purpose**: `string`

Defined in: [models/document/qualification.js:48](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L48)

***

### sourceCategory

> **sourceCategory**: `string`

Defined in: [models/document/qualification.js:56](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L56)

***

### sourceSubCategory

> **sourceSubCategory**: `string`

Defined in: [models/document/qualification.js:64](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L64)

***

### subjects

> **subjects**: `string`\[]

Defined in: [models/document/qualification.js:71](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L71)

## Methods

### checkAttributes()

> **checkAttributes**(`attributes`): `void`

Defined in: [models/document/qualification.js:91](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L91)

Check the given qualification attributes respects the following rules:

*   For the given label, if a purpose, sourceCategory or sourceSubCategory
    attribute is defined in the model, it must match the given qualification.
*   If not defined in the model for the label, a custom purpose, sourceCategory or
    sourceSubCategory value can be defined, if it exist in their respective
    known values list.
*   For the given label, if subjects are defined in the model, they must be included
    in the given qualification.
*   If extra subjects are set, they should exist in the known values.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `attributes` | `QualificationAttributes` | The qualification attributes to check |

*Returns*

`void`

***

### setIcon()

> **setIcon**(`icon`): `Qualification`

Defined in: [models/document/qualification.js:223](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L223)

Set icon to the qualification.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `icon` | `string` | The icon to set. |

*Returns*

`Qualification`

The Qualification object.

***

### setPurpose()

> **setPurpose**(`purpose`): `Qualification`

Defined in: [models/document/qualification.js:174](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L174)

Set purpose to the qualification.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `purpose` | `string` | The purpose to set. |

*Returns*

`Qualification`

The Qualification object.

***

### setSourceCategory()

> **setSourceCategory**(`sourceCategory`): `Qualification`

Defined in: [models/document/qualification.js:184](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L184)

Set sourceCategory to the qualification.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `sourceCategory` | `string` | The sourceCategory to set. |

*Returns*

`Qualification`

The Qualification object.

***

### setSourceSubCategory()

> **setSourceSubCategory**(`sourceSubCategory`): `Qualification`

Defined in: [models/document/qualification.js:197](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L197)

Set sourceSubCategory to the qualification.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `sourceSubCategory` | `string` | The sourceSubCategory to set. |

*Returns*

`Qualification`

The Qualification object.

***

### setSubjects()

> **setSubjects**(`subjects`): `Qualification`

Defined in: [models/document/qualification.js:210](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L210)

Set subjects to the qualification.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `subjects` | `any`\[] | The subjects to set. |

*Returns*

`Qualification`

The Qualification object.

***

### toQualification()

> **toQualification**(): `QualificationAttributes`

Defined in: [models/document/qualification.js:235](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L235)

Returns the qualification attributes

*Returns*

`QualificationAttributes`

The qualification attributes

***

### getByLabel()

> `static` **getByLabel**(`label`): `Qualification`

Defined in: [models/document/qualification.js:253](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/document/qualification.js#L253)

Returns the qualification associated to a label.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `label` | `string` | The label to qualify |

*Returns*

`Qualification`

*   The qualification
