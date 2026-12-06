# ydkn dashboards

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/docs/faq/custom_repositories)
[![Validate](https://github.com/ydkn/home-assistant-dashboards/actions/workflows/validate.yaml/badge.svg)](https://github.com/ydkn/home-assistant-dashboards/actions/workflows/validate.yaml)

Dashboard resources for the [ydkn theme](https://github.com/ydkn/home-assistant-themes):

- loads the [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) font used by the theme, so it no longer has to be added as a dashboard resource by hand
- a room-first home panel, forked from [HaCasa Nova](https://github.com/damianeickhoff/HaCasa) (see [NOTICE](NOTICE.md))

## Installation

### HACS

1. In HACS, open the menu → **Custom repositories**, add `https://github.com/ydkn/home-assistant-dashboards` with type **Dashboard**.
2. Download **ydkn dashboards**. HACS adds it as a dashboard resource automatically.
3. Reload the browser.

If your dashboards are in YAML mode, add the resource yourself:

```yaml
lovelace:
  resources:
    - url: /hacsfiles/home-assistant-dashboards/ydkn-dashboards.js
      type: module
```

### Manual

Copy [`dist/ydkn-dashboards.js`](dist/ydkn-dashboards.js) to `/config/www/` and add `/local/ydkn-dashboards.js` as a dashboard resource of type **JavaScript module**.

## Panel

As a sidebar panel (`configuration.yaml`, restart afterwards):

```yaml
panel_custom:
  - name: ydkn-dashboard
    url_path: home-panel
    sidebar_title: Home
    sidebar_icon: mdi:home
    module_url: /hacsfiles/home-assistant-dashboards/ydkn-dashboards.js
```

Or as the only card of a dashboard view of type **Panel (single card)**:

```yaml
type: custom:ydkn-dashboard-card
```

Settings are stored per Home Assistant user (frontend user data, key `ydkn_dashboard`). Settings of an existing HaCasa Nova install (`hacasa_nova`) are copied over once on first load.

## Notes

Dashboard resources are loaded when a dashboard is opened. To also have the font on pages opened directly (e.g. settings after a fresh page load), load the file on every page via `configuration.yaml`:

```yaml
frontend:
  extra_module_url:
    - /hacsfiles/home-assistant-dashboards/ydkn-dashboards.js
```

## Development

```sh
npm ci
npm run build       # release build: dist/ydkn-dashboards.js (commit it with a release)
npm run watch       # rebuilds build/ydkn-dashboards.js on change
npm run build:dev   # dist-dev/ydkn-dashboards-dev.js: <ydkn-dashboard-dev>, own settings key, runs next to the release
```

## License

[MIT](LICENSE). Based on HaCasa Nova and Homio, see [NOTICE](NOTICE.md).
