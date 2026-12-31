# n8n node: TikTok Profile Videos API

Scrape TikTok Profile feeds with NO watermarks! Get video URLs, descriptions, music, stats, and more. Extract data by username, URL, or User ID. Control output with a limit. #tiktok #scraper #nowatermark

This community node runs the [TikTok Profile Videos API](https://apify.com/novi/tiktok-user-api?fpr=7hce1m) Actor on [Apify](https://apify.com?fpr=7hce1m) and
returns its results to your workflow, one n8n item per result. It also works as a tool for the n8n
AI Agent.

## Installation

1. In n8n, go to **Settings > Community Nodes**.
2. Select **Install**, enter `n8n-nodes-tiktok-user-api` and confirm.

For self-hosted n8n you can also run `npm install n8n-nodes-tiktok-user-api` in your n8n custom nodes folder.
See the [n8n community nodes docs](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

You need an [Apify account](https://console.apify.com/sign-up?fpr=7hce1m). In the node, pick one of:

- **API Key**: paste your token from [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations).
- **OAuth2**: sign in with Apify (n8n cloud).

The Actor is billed to your Apify account. See the pricing on the [Actor page](https://apify.com/novi/tiktok-user-api?fpr=7hce1m).

## Parameters

Only the fields you fill in are sent to the Actor; empty fields use the Actor's own defaults.

| Parameter | Type | Default | Description |
|---|---|---|---|
| **Username(s)**<br>`usernames` | List |  | Username(s) of TikTok users to scrape. Ex: nike |
| **User's ID(s)**<br>`userIds` | List |  | User ID, get from other TikTok API data. Ex: 6714563164218679553 |
| **User's URL(s)**<br>`urls` | List |  | User URL from TikTok. Ex: https://www.tiktok.com/@nickiminaj |
| **limit** (required)<br>`limit` | Number | `20` | Soft limit of each userId, username, url. If actual result size >= limit. The scraper will stop. |

## Output example

Each dataset item becomes one n8n item. A shortened example (the real items have more fields):

```json
{
  "aweme_id": "7714381579564387598",
  "desc": "Let’s see what sticks 👀",
  "create_time": 1796144443,
  "author": {
    "uid": "208464585232822272",
    "short_id": "0",
    "nickname": "Nike",
    "signature": "Just Do It.",
    "avatar_larger": {},
    "avatar_thumb": {},
    "avatar_medium": {},
    "follow_status": 0
  },
  "music": {
    "id": 7714381606068276000,
    "id_str": "7714381606068275981",
    "title": "original sound - nike",
    "author": "Nike",
    "album": "",
    "cover_large": {},
    "cover_medium": {},
    "cover_thumb": {}
  },
  "cha_list": null,
  "video": {
    "play_addr": {},
    "cover": {},
    "height": 1280,
    "width": 720,
    "dynamic_cover": {},
    "origin_cover": {},
    "ratio": "720p",
    "download_addr": {}
  },
  "share_url": "https://www.tiktok.com/@nike/video/7714381579564387598?_r=1&u_code=elgdg4eji4j662&preview_pb=0&sharer_language=en&_d=...",
  "user_digged": 0,
  "statistics": {
    "aweme_id": "7714381579564387598",
    "comment_count": 16,
    "digg_count": 190,
    "download_count": 0,
    "play_count": 13246,
    "share_count": 0,
    "forward_count": 0,
    "lose_count": 0
  },
  "status": {
    "aweme_id": "7714381579564387598",
    "is_delete": false,
    "allow_share": true,
    "allow_comment": true,
    "private_status": 0,
    "in_reviewing": false,
    "reviewed": 0,
    "self_see": false
  },
  "rate": 12,
  "text_extra": [],
  "is_top": 0,
  "label_top": {
    "uri": "tiktok-obj/1598708589477025.PNG",
    "url_list": [
      "https://p16-common.tiktokcdn-eu.com/tiktok-obj/1598708589477025.PNG~tplv-tiktokx-origin.image?dr=10423&t=4d5b0474&ps=...",
      "https://p19-common.tiktokcdn-eu.com/tiktok-obj/1598708589477025.PNG~tplv-tiktokx-origin.image?dr=10423&t=4d5b0474&ps=..."
    ],
    "width": 720,
    "height": 720,
    "url_prefix": null
  },
  "share_info": {
    "share_url": "https://www.tiktok.com/@nike/video/7714381579564387598?_r=1&u_code=elgdg4eji4j662&preview_pb=0&sharer_language=en&_d=...",
    "share_desc": "Check out Nike's video! #TikTok",
    "share_title": "Check out Nike’s video! #TikTok > ",
    "bool_persist": 0,
    "share_title_myself": "",
    "share_title_other": "",
    "share_link_desc": "",
    "share_signature_url": ""
  },
  "distance": "",
  "video_labels": [],
  "is_vr": false,
  "is_ads": false,
  "aweme_type": 0,
  "cmt_swt": false,
  "image_infos": null,
  "risk_infos": {
    "vote": false,
    "warn": false,
    "risk_sink": false,
    "type": 0,
    "content": ""
  },
  "is_relieve": false
}
```

## How it works

The node starts a run of the Actor with your parameters, waits for it to finish, and returns the
items of the run's dataset. If the run fails without producing any items, the node throws an error
with the run's status message (enable **Continue On Fail** to keep the workflow going).

## Changelog

- **0.1.1** (2026-12-31): fix the credential test, which called a non-existent Apify endpoint.
- **0.1.0** (2026-12-02): first release.

## Links

- [Actor on Apify Store](https://apify.com/novi/tiktok-user-api?fpr=7hce1m)
- [Apify integration with n8n](https://docs.apify.com/platform/integrations/n8n)
- [Report an issue](https://apify.com/novi/tiktok-user-api/issues)

## License

[MIT](LICENSE.md)
