# Image Classifier

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25077978.svg)](https://doi.org/10.5281/zenodo.25077978)

[Português (Brasil)](README.pt-BR.md)

Classify Landsat 8/9 or Sentinel-2 reflectance using fixed-K or cascade K-means, or train a supervised Random Forest with labelled reference points.

## Run in the Code Editor

Open a new script in your personal Earth Engine Code Editor and select your own registered Cloud project. Paste the complete contents of [src/app.js](src/app.js) and click **Run**. English is the default. The language selector offers Brazilian Portuguese. Confirming a language change starts a fresh session. Save samples and downloads first.

1. Select the Ubatuba coordinates, draw a boundary or import one. Set dates, sensor and bands, then click **Prepare imagery**.
2. For clustering, choose K or its search range. For supervised mapping, define class IDs and colours and collect or import point samples. Select the validation design before classification.
3. Click **Run classification**. Inspect class counts, the matrix and per-class metrics where available. Export the UInt16 raster and CSV legend, and save point samples as GeoJSON before ending the session.

For a GIS-ready tile with embedded NoData, choose **GeoTIFF with NoData → Drive** and start its task in **Tasks**. The **Raw links for local correction with GDAL** option returns a TIFF that may flag class 0 as NoData. Replace that tag locally with `gdal_translate -a_nodata 65535 input.tif output.tif`. Apply this command only to rasters produced with the new encoding.

## Methods and outputs

Each run uses one sensor, a temporal median, nearest-neighbour resampling and the original masks. Cascade K-means uses the Calinski–Harabasz criterion. The RF default uses a reproducible per-class split of unique valid pixels. It requires at least three training pixels and one validation pixel per class. Alternatives include spatial blocks, point roles or all-training mode. Held-out samples stay outside model fitting. Up to 20 supervised classes can use integer IDs 0–20, including 0 for absence and 1 for presence. K-means retains its one-based cluster numbering. Missing pixels in new UInt16 rasters use 65535. Older GeoTIFFs retain their original NoData convention.

Optional user-supplied polygon and point table assets. Drawn points and pasted GeoJSON are supported. The stable input role codes are `treino` and `validacao` in either language. The source specifies no institutional asset or request project.

## Local review

The personal edition is `0.1.0`. The original snapshot identifies itself as version 1.1.4. The source archive, its SHA-256 and the dataset inventory are documented in [Methods and provenance](docs/methods.md). To repeat the offline comparison, run `node --test tests/methods.cjs` from this directory. The personal-project test confirmed coordinate selection and 15 class codes in the 30 m Ubatuba export. A subsequent Sentinel-2 Random Forest test in Guanabara Bay used 0 for water absence and 1 for water presence. QGIS 4.2.1 identified 0 and 1 as valid and masked 65535 in the Drive export.

## Author and citation

Ivan Pereira Marques · [ORCID](https://orcid.org/0000-0001-7817-3831). The research scripts originated in his doctorate at the Instituto de Geociências, Universidade de São Paulo. Cite the software and the thesis separately when appropriate. The application code is licensed under the GNU General Public License, version 3 only (SPDX `GPL-3.0-only`). External datasets retain their respective terms of use. [License](LICENSE) [Software citation](CITATION.cff) · [Doctoral thesis](https://doi.org/10.11606/T.44.2023.tde-04082023-123631)

Cite version 0.1.0 using its [Zenodo DOI](https://doi.org/10.5281/zenodo.25077979).
