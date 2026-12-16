[cozy-client](../README.md) / [models](../modules/models.md) / [permission](../modules/models.permission.md) / PermissionItem

# Interface: PermissionItem

Defined in: [models/permission.js:22](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/permission.js#L22)

## Properties

### selector

> **selector**: `string`

Defined in: [models/permission.js:24](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/permission.js#L24)

defaults to `id`

***

### type

> **type**: `string`

Defined in: [models/permission.js:26](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/permission.js#L26)

a couch db database like 'io.cozy.files'

***

### values

> **values**: `string`\[]

Defined in: [models/permission.js:25](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/permission.js#L25)

***

### verbs

> **verbs**: [`PermissionVerb`](../modules/models.permission.md#permissionverb)\[]

Defined in: [models/permission.js:23](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/permission.js#L23)

ALL, GET, PUT, PATCH, DELETE, POST…
