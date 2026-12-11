# Image Classifier

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25077978.svg)](https://doi.org/10.5281/zenodo.25077978)

[English](README.md)

Classifique imagens de reflectância Landsat 8/9 ou Sentinel-2 com K-means de K fixo ou automático, ou treine um Random Forest supervisionado com pontos de referência.

## Executar no Code Editor

Abra um script novo no Code Editor da sua conta pessoal, selecione seu projeto Cloud registrado no Earth Engine, cole todo o conteúdo de [src/app.js](src/app.js) e clique em **Run**. O idioma inicial é inglês. Escolha **Português (Brasil)** no seletor. Confirmar a troca inicia uma nova sessão. Salve antes as amostras e saídas que deseja conservar.

1. Selecione as coordenadas de Ubatuba, desenhe um limite ou importe um polígono. Defina o período, o sensor e as bandas e clique em **Preparar imagens**.
2. Para agrupamento, escolha K ou seu intervalo. Para classificação supervisionada, defina classes e cores e colete ou importe pontos. Escolha o desenho de validação.
3. Clique em **Executar classificação**. Examine as contagens e as métricas disponíveis. Baixe o raster UInt16, a legenda CSV e as amostras em GeoJSON antes de encerrar.

Para gerar um bloco com NoData gravado no arquivo, escolha **GeoTIFF com NoData → Drive** e inicie a tarefa em **Tasks**. A opção **Links brutos para correção local com GDAL** fornece um TIFF que pode marcar a classe 0 como NoData. Substitua essa marcação localmente com `gdal_translate -a_nodata 65535 entrada.tif saida.tif`. Use esse comando apenas em rasters gerados com a nova codificação.

## Método, resultados e dependências

Cada execução usa um sensor, mediana temporal e vizinho mais próximo. O K automático usa Calinski–Harabasz. A divisão padrão do RF é estratificada por classe, com pelo menos três pixels de treino e um de validação após a deduplicação. As alternativas são blocos espaciais, papéis definidos nos pontos ou 100% treino. Os pontos de validação ficam fora do ajuste. Na classificação supervisionada é possível usar até 20 classes com códigos entre 0 e 20, incluindo 0 para ausência e 1 para presença. O K-means mantém a numeração a partir de 1. Nos novos GeoTIFFs UInt16, 65535 indica ausência de dados. Os arquivos anteriores mantêm a convenção original.

Assets de polígono e de pontos são opcionais. As amostras aceitam GeoJSON e os códigos de papel `treino` e `validacao` nos dois idiomas. O código não fixa um asset institucional nem o projeto de execução.

## Revisão local

Edição pessoal `0.1.0`, derivada da versão 1.1.4 do script. O inventário inclui o link do original, sua cópia íntegra e o SHA-256. A comparação local abrangeu métricas de matriz de confusão, deduplicação, mínimos por classe e partição estratificada com semente em 20 pixels. Execute `node --test tests/methods.cjs` nesta pasta. O teste em projeto pessoal confirmou a seleção por coordenadas e os 15 códigos de classe no recorte de Ubatuba a 30 m. No teste binário com Random Forest e Sentinel-2 na Baía de Guanabara, o QGIS 4.2.1 identificou 0 (ausência de água) e 1 (presença de água) como válidos e mascarou 65535 no GeoTIFF exportado para o Drive. [Métodos e procedência](docs/methods.md)

## Autor e citação

Ivan Pereira Marques · [ORCID](https://orcid.org/0000-0001-7817-3831). O aplicativo deriva dos scripts da pesquisa de doutorado no Instituto de Geociências da Universidade de São Paulo. O código do aplicativo está sob a Licença Pública Geral GNU, somente versão 3 (SPDX `GPL-3.0-only`). Os dados externos mantêm suas respectivas condições de uso. [Licença](LICENSE) [Citação do software](CITATION.cff) · [Tese de doutorado](https://doi.org/10.11606/T.44.2023.tde-04082023-123631)

Para citar a versão 0.1.0, use o [DOI da versão no Zenodo](https://doi.org/10.5281/zenodo.25077979).
