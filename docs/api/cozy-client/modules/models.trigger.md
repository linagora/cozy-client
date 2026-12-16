[cozy-client](../README.md) / [models](models.md) / trigger

# trigger

## Variables

### triggers

> `const` **triggers**: `object`

Defined in: [models/trigger.js:66](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/trigger.js#L66)

*Type Declaration*

##### buildTriggerAttributes

> **buildTriggerAttributes**: (`options`) => `IOCozyTrigger`

Build trigger attributes given konnector and account

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | { `account`: `IOCozyAccount`; `cron?`: `string`; `folder?`: `Pick`<`IOCozyFolder`, `"_id"`>; `konnector`: `IOCozyKonnector`; } | options object |
| `options.account` | `IOCozyAccount` | account object |
| `options.cron?` | `string` | cron string. Defaults to '0 0 0 \* \* 0' |
| `options.folder?` | `Pick`<`IOCozyFolder`, `"_id"`> | folder object |
| `options.konnector` | `IOCozyKonnector` | konnector object |

*Returns*

`IOCozyTrigger`

created trigger

##### getAccountId

> **getAccountId**: (`trigger`) => `string`

getAccountId - Returns the account id for a trigger

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `trigger` | `IOCozyTrigger` | io.cozy.triggers |

*Returns*

`string`

Id for an io.cozy.accounts

##### getKonnector

> **getKonnector**: (`trigger`) => `string` | `void`

Returns the konnector slug that executed a trigger

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `trigger` | `IOCozyTrigger` | io.cozy.triggers |

*Returns*

`string` | `void`

A konnector slug

##### hasActionableError

> **hasActionableError**: (`trigger`) => `boolean`

Returns whether the error in trigger can be solved by the user

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `trigger` | `IOCozyTrigger` | io.cozy.triggers |

*Returns*

`boolean`

Whether the error is muted or not

##### isKonnector

> **isKonnector**: (`trigger`) => `boolean`

*Parameters*

| Parameter | Type |
| ------ | ------ |
| `trigger` | `any` |

*Returns*

`boolean`

##### isKonnectorWorker

> **isKonnectorWorker**: (`trigger`) => `boolean`

Returns whether the given trigger is associated to a konnector or not

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `trigger` | `IOCozyTrigger` | trigger object |

*Returns*

`boolean`

##### isLatestErrorMuted

> **isLatestErrorMuted**: (`trigger`, `account`) => `boolean`

Checks if the triggers current error has been muted in the corresponding io.cozy.accounts

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `trigger` | `IOCozyTrigger` | io.cozy.triggers |
| `account` | `IOCozyAccount` | io.cozy.accounts used by the trigger |

*Returns*

`boolean`

Whether the error is muted or not

***

### triggerStates

> `const` **triggerStates**: `object`

Defined in: [models/trigger.js:17](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/trigger.js#L17)

Trigger states come from /jobs/triggers

*Type Declaration*

##### getLastErrorType

> **getLastErrorType**: (`trigger`) => `string`

Returns the type of the last error to occur

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `trigger` | `IOCozyTrigger` | trigger object |

*Returns*

`string`

##### getLastExecution

> **getLastExecution**: (`trigger`) => `string`

Returns when the trigger was last executed

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `trigger` | `IOCozyTrigger` | trigger object |

*Returns*

`string`

last execution date of any job related to the given trigger

##### getLastsuccess

> **getLastsuccess**: (`trigger`) => `string`

Returns when the trigger was last executed with success

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `trigger` | `IOCozyTrigger` | trigger object |

*Returns*

`string`

last execution date of any job related to the given trigger and with success

##### getLastSuccess

> **getLastSuccess**: (`trigger`) => `string`

Returns when the trigger was last executed with success

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `trigger` | `IOCozyTrigger` | trigger object |

*Returns*

`string`

last execution date of any job related to the given trigger and with success

##### isErrored

> **isErrored**: (`trigger`) => `boolean`

Returns whether last job failed

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `trigger` | `IOCozyTrigger` | trigger object |

*Returns*

`boolean`
