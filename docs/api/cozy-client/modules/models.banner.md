[cozy-client](../README.md) / [models](models.md) / banner

# banner

## Interfaces

*   [Banner](../interfaces/models.banner.Banner.md)
*   [BannerCta](../interfaces/models.banner.BannerCta.md)

## Variables

### BANNERS_DOCTYPE

> `const` **BANNERS_DOCTYPE**: `"io.cozy.banners"` = `'io.cozy.banners'`

Defined in: [models/banner.js:3](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L3)

## Functions

### dismiss()

> **dismiss**(`client`, `banner`, `options?`): `Promise`<{ `data`: [`Banner`](../interfaces/models.banner.Banner.md); }>

Defined in: [models/banner.js:178](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L178)

Records a dismissal on the stored document, retrying once on a conflict.

The stored document is written back rather than the one the caller holds,
whose severity and surface have had the fallbacks applied.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | A CozyClient instance |
| `banner` | [`Banner`](../interfaces/models.banner.Banner.md) | The banner to dismiss |
| `options?` | { `dismissedAt?`: `string`; } | Options |
| `options.dismissedAt?` | `string` | The timestamp to record |

*Returns*

`Promise`<{ `data`: [`Banner`](../interfaces/models.banner.Banner.md); }>

The dismissed document, null when gone

***

### getActiveBanner()

> **getActiveBanner**(`client`, `options?`): `Promise`<[`Banner`](../interfaces/models.banner.Banner.md)>

Defined in: [models/banner.js:163](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L163)

The single banner to display, for a surface that shows one at a time.

A native client rendering one slot reads this rather than taking the head of
the list itself, so the ordering rules stay in one place.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | A CozyClient instance |
| `options?` | { `now?`: `Date`; } | Options |
| `options.now?` | `Date` | The current time |

*Returns*

`Promise`<[`Banner`](../interfaces/models.banner.Banner.md)>

The highest priority banner, or null

***

### getActiveBanners()

> **getActiveBanners**(`client`, `options?`): `Promise`<[`Banner`](../interfaces/models.banner.Banner.md)\[]>

Defined in: [models/banner.js:140](https://github.com/linagora/cozy-client/blob/master/packages/cozy-client/src/models/banner.js#L140)

The banners to display, in order.

*Parameters*

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `client` | [`CozyClient`](../classes/CozyClient.md) | A CozyClient instance |
| `options?` | { `now?`: `Date`; } | Options |
| `options.now?` | `Date` | The current time |

*Returns*

`Promise`<[`Banner`](../interfaces/models.banner.Banner.md)\[]>

The banners to render
