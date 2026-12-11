# Image Classifier · methods and provenance

## Source record

| Item | Value |
| --- | --- |
| Original | [Code Editor snapshot](https://code.earthengine.google.com/32e3da1cb854d59c7ac5b122836e2202) |
| Author and upstream version | Ivan Pereira Marques, 1.1.4 |
| Source file | [Original exported text](../originals/32e3da1cb854d59c7ac5b122836e2202.txt) |
| SHA-256 of exported bytes | `3d69fc92872ba6a694dbe7a22d16dd3f199db7dfecf1f3201ac4a86b246b919d` |
| Personal entry point | [src/app.js](../src/app.js) |

The snapshot was exported using **Get Link → Manage Links → Download**. Its original file retains the generated map position, comments and line endings. The working copy uses the application's own map centre. Each project carries its own dictionaries and source. Personal interface changes cover titles, colours, language selection, editable parameters, messages, legends and app-authored chart labels. Processing identifiers, band IDs and interchange field names remain stable so existing inputs can be reused.

## Method and data products

Each run uses one sensor, a temporal median, nearest-neighbour resampling and the original masks. Cascade K-means uses the Calinski–Harabasz criterion. The RF default uses a reproducible per-class split of unique valid pixels. It requires at least three training pixels and one validation pixel per class. Alternatives include spatial blocks, point roles or all-training mode. Held-out samples stay outside model fitting. Up to 20 supervised classes can use integer IDs 0–20, including 0 for absence and 1 for presence. K-means retains its one-based cluster numbering. Missing pixels in new UInt16 rasters use 65535. Older GeoTIFFs retain their original NoData convention. In the binary test, the Earth Engine direct link returned the same UInt16 pixel values as the Drive task but tagged 0 as missing. Use the tagged Drive export or replace the tag on the new raw file before analysis.

## Collections and assets

- `LANDSAT/LC08/C02/T1_L2` · [Catalog record](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LC08_C02_T1_L2)
- `LANDSAT/LC09/C02/T1_L2` · [Catalog record](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LC09_C02_T1_L2)
- `COPERNICUS/S2_SR_HARMONIZED` · [Catalog record](https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S2_SR_HARMONIZED)

Optional user-supplied polygon and point table assets. Drawn points and pasted GeoJSON are supported. The stable input role codes are `treino` and `validacao` in either language. The source specifies no institutional asset or request project.

## Execution and verification

The scripts use the Earth Engine Code Editor UI and generate on-demand download links. The active request project comes from the execution environment. No service-account key or fixed request project is part of the entry point.

Offline comparisons exercised the following cases against the archived snapshot. Confusion-matrix metrics, pixel deduplication, class minima and a seeded stratified split on 20 sample pixels. The interface was also initialised in both languages with local widget doubles. Live asset ACLs, server-side computations, map tiles and downloads require a separate authorised runtime check.

The original research context is described by Marques (2023). [USP thesis](https://doi.org/10.11606/T.44.2023.tde-04082023-123631)
