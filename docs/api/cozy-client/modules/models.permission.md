[cozy-client](../README.md) / [models](models.md) / permission

# permission

## Interfaces

*   [Document](../interfaces/models.permission.Document.md)
*   [Permission](../interfaces/models.permission.Permission.md)
*   [PermissionItem](../interfaces/models.permission.PermissionItem.md)

## Type Aliases

### PermissionVerb

> **PermissionVerb** = `"ALL"` | `"GET"` | `"PATCH"` | `"POST"` | `"PUT"` | `"DELETE"`

Defined in: [models/permission.js:18](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/permission.js#L18)

*Type Parameters*

| Type Parameter |
| ------ |

## Functions

### fetchOwn()

> **fetchOwn**(`client`): `Promise`<[`PermissionItem`](../interfaces/models.permission.PermissionItem.md)\[]>

Defined in: [models/permission.js:53](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/permission.js#L53)

Fetches the list of permissions blocks

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | - |

*Returns*

`Promise`<[`PermissionItem`](../interfaces/models.permission.PermissionItem.md)\[]>

list of permissions

***

### isDocumentReadOnly()

> **isDocumentReadOnly**(`args`): `Promise`<`boolean`>

Defined in: [models/permission.js:129](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/permission.js#L129)

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `args` | `any` |

*Returns*

`Promise`<`boolean`>

***

### isForType()

> **isForType**(`permission`, `type`): `boolean`

Defined in: [models/permission.js:67](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/permission.js#L67)

Checks if the permission item is about a specific doctype

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `permission` | [`PermissionItem`](../interfaces/models.permission.PermissionItem.md) | - |
| `type` | `string` | doctype |

*Returns*

`boolean`

***

### isShortcutCreatedOnTheRecipientCozy()

> **isShortcutCreatedOnTheRecipientCozy**(`permission`): `boolean`

Defined in: [models/permission.js:167](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/permission.js#L167)

When a cozy to cozy sharing is created Cozy's stack creates a
shortcut in `/Inbox of sharing` on the recipient's cozy to have a
quick access even when the sharing is not accepted yet.

However, this file is created only if the stack knows the URL of the cozy.
This is not always the case.

This method is here to tell us if the shortcut's file is created
on the recipient's cozy. It can be used to make an UI distinction between the
both situation.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `permission` | [`Permission`](../interfaces/models.permission.Permission.md) | From getOwnPermissions mainly |

*Returns*

`boolean`
