[cozy-client](../README.md) / [models](../modules/models.md) / [ai](../modules/models.ai.md) / ChatCompletionResponse

# Interface: ChatCompletionResponse

Defined in: [models/ai.js:40](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/ai.js#L40)

## Properties

### choices

> **choices**: [`ChatCompletionChoice`](models.ai.ChatCompletionChoice.md)\[]

Defined in: [models/ai.js:46](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/ai.js#L46)

Array of completion choices

***

### created

> **created**: `number`

Defined in: [models/ai.js:42](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/ai.js#L42)

Creation timestamp

***

### extra?

> `optional` **extra?**: `string`

Defined in: [models/ai.js:50](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/ai.js#L50)

Extra data (e.g., sources)

***

### id

> **id**: `string`

Defined in: [models/ai.js:41](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/ai.js#L41)

Completion ID

***

### model

> **model**: `string`

Defined in: [models/ai.js:43](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/ai.js#L43)

Model used (may be null)

***

### object

> **object**: `string`

Defined in: [models/ai.js:44](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/ai.js#L44)

Object type

***

### prompt_logprobs?

> `optional` **prompt_logprobs?**: `any`

Defined in: [models/ai.js:49](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/ai.js#L49)

Prompt log probabilities

***

### service_tier?

> `optional` **service_tier?**: `string`

Defined in: [models/ai.js:48](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/ai.js#L48)

Service tier

***

### system_fingerprint

> **system_fingerprint**: `string`

Defined in: [models/ai.js:45](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/ai.js#L45)

System fingerprint

***

### usage

> **usage**: [`ChatCompletionUsage`](models.ai.ChatCompletionUsage.md)

Defined in: [models/ai.js:47](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/ai.js#L47)

Token usage statistics
