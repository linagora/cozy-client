[cozy-client](../README.md) / [models](../modules/models.md) / [banner](../modules/models.banner.md) / Banner

# Interface: Banner

Defined in: [models/banner.js:15](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L15)

An io.cozy.banners document

## Properties

### \_id?

> `optional` **\_id?**: `string`

Defined in: [models/banner.js:16](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L16)

Identifier of the document

***

### bannerId

> **bannerId**: `string`

Defined in: [models/banner.js:17](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L17)

Identifier of the banner itself

***

### category

> **category**: `string`

Defined in: [models/banner.js:18](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L18)

What the banner is about

***

### cta?

> `optional` **cta?**: [`BannerCta`](models.banner.BannerCta.md)

Defined in: [models/banner.js:24](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L24)

Optional call to action

***

### dismissedAt?

> `optional` **dismissedAt?**: `string`

Defined in: [models/banner.js:27](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L27)

When the user dismissed it

***

### dismissible

> **dismissible**: `boolean`

Defined in: [models/banner.js:26](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L26)

Whether the client offers a dismiss control

***

### endsAt?

> `optional` **endsAt?**: `string`

Defined in: [models/banner.js:30](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L30)

End of the validity window, exclusive

***

### lang

> **lang**: `string`

Defined in: [models/banner.js:23](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L23)

BCP 47 tag of the language `text` and `cta.label` are in

***

### priority

> **priority**: `number`

Defined in: [models/banner.js:28](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L28)

Sort order, highest first

***

### secondaryCta?

> `optional` **secondaryCta?**: [`BannerCta`](models.banner.BannerCta.md)

Defined in: [models/banner.js:25](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L25)

Optional lesser action, needs a cta

***

### severity

> **severity**: `"info"` | `"warning"` | `"error"`

Defined in: [models/banner.js:19](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L19)

How loudly to render it

***

### startsAt

> **startsAt**: `string`

Defined in: [models/banner.js:29](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L29)

Start of the validity window, inclusive

***

### surface

> **surface**: `"banner"` | `"modal"`

Defined in: [models/banner.js:20](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L20)

Where to render it

***

### text

> **text**: `string`

Defined in: [models/banner.js:22](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L22)

The message, already localized

***

### title?

> `optional` **title?**: `string`

Defined in: [models/banner.js:21](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L21)

Optional heading, used on the modal surface
