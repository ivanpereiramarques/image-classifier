# Image Classifier

[Português (Brasil)](README.pt-BR.md)

Classify Landsat 8/9 or Sentinel-2 reflectance using fixed-K or cascade K-means, or train a supervised Random Forest with labelled reference points.

## Run in the Code Editor

Open a new script in your personal Earth Engine Code Editor and select your own registered Cloud project. Paste the complete contents of [src/app.js](src/app.js) and click **Run**. English is the default. The language selector offers Brazilian Portuguese. Confirming a language change starts a fresh session. Save samples and downloads first.

1. Select the Ubatuba coordinates, draw a boundary or import one. Set dates, sensor and bands, then click **Prepare imagery**.
2. For clustering, choose K or its search range. For supervised mapping, define class IDs and colours and collect or import point samples. Select the validation design before classification.
3. Click **Run classification**. Inspect class counts, the matrix and per-class metrics where available. Export the UInt16 raster and CSV legend, and save point samples as GeoJSON before ending the session.

## Methods and outputs

Each run uses one sensor, a temporal median, nearest-neighbour resampling and the original masks. Cascade K-means uses the Calinski–Harabasz criterion. The RF default uses a reproducible per-class split of unique valid pixels. It requires at least three training pixels and one validation pixel per class. Alternatives include spatial blocks, point roles or all-training mode. Held-out samples stay outside model fitting. Class IDs are 1–20, zero is NoData and cluster IDs are offset by one in the exported raster.

Optional user-supplied polygon and point table assets. Drawn points and pasted GeoJSON are supported. The stable input role codes are `treino` and `validacao` in either language. The source specifies no institutional asset or request project.

## Local review

The personal edition is `0.1.0-dev.1`. The original snapshot identifies itself as version 1.1.4. The source archive, its SHA-256 and the dataset inventory are documented in [Methods and provenance](docs/methods.md). To repeat the offline comparison, run `node --test tests/methods.cjs` from this directory. The personal-project test confirmed coordinate selection and 15 class codes in the 30 m Ubatuba export. GDAL recognized 0 as the embedded NoData value.

## Author and citation

Ivan Pereira Marques · [ORCID](https://orcid.org/0000-0001-7817-3831). The research scripts originated in his doctorate at the Instituto de Geociências, Universidade de São Paulo. Cite the software and the thesis separately when appropriate. Software licensing and public release identifiers are pending the author's review. [Software citation](CITATION.cff) · [Doctoral thesis](https://doi.org/10.11606/T.44.2023.tde-04082023-123631)
