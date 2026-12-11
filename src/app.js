// Image Classifier | Ivan Pereira Marques | Google Earth Engine Code Editor
// Paste this complete file into a new personal script. No external modules are required.
var CLASS_NODATA = 65535;
var ENGLISH = {
  "Links brutos para correção local com GDAL": "Raw links for local correction with GDAL",
  "GeoTIFF com NoData → Drive": "GeoTIFF with NoData → Drive",
  "Abra Tasks e clique em Run para gravar o GeoTIFF no seu Drive.": "Open Tasks and click Run to save the GeoTIFF to your Drive.",
  "Falha ao preparar a exportação: ": "Could not prepare the export: ",
  "Selecione uma área para começar.": "Select an area to begin.",
  "Supervisionada e não supervisionada\nIvan Pereira Marques": "Supervised and unsupervised classification\nIvan Pereira Marques",
  "1. Área de estudo (abrir/fechar)": "1. Study area (expand/collapse)",
  "1. Escolha a área": "1. Choose the study area",
  "Desenhe uma única área. No polígono, dê duplo clique para terminar.": "Draw one area. Double-click to finish a polygon.",
  "Selecione a área e clique em Preparar imagens.": "Select an area and click Prepare imagery.",
  "Área de recorte": "Clip area",
  "Desenhe no mapa e depois clique em Preparar imagens.": "Draw on the map and then click Prepare imagery.",
  "Área desenhada selecionada.": "Drawn area selected.",
  "Retângulo": "Rectangle",
  "Polígono": "Polygon",
  "Ou informe os limites em WGS84: oeste < leste e sul < norte. Use sinal negativo para oeste/sul.": "Or enter WGS84 bounds. West must be less than east and south less than north. Use negative coordinates for west and south.",
  "Longitude oeste": "Western longitude",
  "Longitude leste": "Eastern longitude",
  "Latitude sul": "Southern latitude",
  "Latitude norte": "Northern latitude",
  "Campos alterados: clique em Usar coordenadas.": "Coordinates changed. Click Use coordinates.",
  "Oeste / Leste (longitude)": "West / east (longitude)",
  "Sul / Norte (latitude)": "South / north (latitude)",
  "Usar coordenadas": "Use coordinates",
  "Confira as coordenadas: oeste < leste; sul < norte. Esta versão aceita latitudes entre 80°S e 84°N, sem cruzar o antimeridiano.": "Check the coordinates. West must be less than east and south less than north. Keep the area between 80°S and 84°N on one side of the antimeridian.",
  "Retângulo por coordenadas selecionado.": "Rectangle selected from coordinates.",
  "Anel inválido.": "Invalid polygon ring.",
  "Use longitude/latitude em WGS84, com latitude entre -80 e 84. Exporte o arquivo para EPSG:4326 no QGIS.": "Use WGS84 longitude/latitude between 80°S and 84°N. In QGIS export to EPSG:4326.",
  "Limite de 10.000 vértices nesta entrada. Simplifique uma cópia no QGIS ou use um Asset.": "This input accepts up to 10,000 vertices. Simplify a copy in QGIS or use an asset.",
  "Cada anel precisa de pelo menos três vértices distintos.": "Each ring needs at least three distinct vertices.",
  "Polígono vazio.": "Empty polygon.",
  "GeoJSON vazio ou inválido.": "Empty or invalid GeoJSON.",
  "GeoJSON com CRS diferente de WGS84. Reexporte para EPSG:4326.": "The GeoJSON uses a CRS other than WGS84. Export it again in EPSG:4326.",
  "FeatureCollection sem features.": "The FeatureCollection contains no features.",
  "MultiPolygon inválido.": "Invalid MultiPolygon.",
  "Aceitos apenas Polygon/MultiPolygon, em geometria, Feature ou FeatureCollection. Pontos e linhas não delimitam um recorte.": "Use a Polygon or MultiPolygon as a geometry, Feature or FeatureCollection. Points and lines cannot define a clip area.",
  "Nenhum polígono encontrado.": "No polygons found.",
  "Esta versão não aceita áreas que cruzam o antimeridiano.": "Select an area on one side of the antimeridian.",
  "Informe pares longitude,latitude. São necessários pelo menos três vértices.": "Enter longitude,latitude pairs with at least three vertices.",
  "Lista inválida. Use apenas duas colunas, sem ID, altitude ou graus/minutos/segundos.": "Invalid list. Use two columns of decimal degrees. Omit IDs and elevations.",
  "Validando ": "Checking ",
  "Importação não concluída.": "Import incomplete.",
  "Não foi possível usar o limite: ": "Could not use the boundary: ",
  "área vazia ou inválida": "empty or invalid area",
  ". Confira a geometria e, para Assets, as permissões.": ". Check the geometry and the asset permissions.",
  "Limite importado": "Imported boundary",
  "Limite carregado. Confira no mapa e clique em Preparar imagens.": "Boundary loaded. Check the map and click Prepare imagery.",
  "Entrada alterada: clique no botão de importar correspondente.": "Input changed. Click the corresponding import button.",
  "Importar limite: GeoJSON, vértices ou Asset": "Import a boundary from GeoJSON, vertices or an asset",
  "GeoJSON: no QGIS, Export > Save Features As… > GeoJSON, CRS EPSG:4326. Abra o arquivo como texto, copie tudo e cole abaixo. Aceita várias feições e buracos.": "In QGIS, choose Export → Save Features As… → GeoJSON, CRS EPSG:4326. Open the file as text and paste it below. Multiple features and holes are supported.",
  "Cole o conteúdo do GeoJSON aqui": "Paste GeoJSON here",
  "Importar GeoJSON": "Import GeoJSON",
  "Texto muito grande. Use um Asset ou simplifique uma cópia.": "Text exceeds the size limit. Use an asset or simplify a copy.",
  "GeoJSON não importado: ": "Could not import GeoJSON: ",
  "Vértices em ordem ao redor do contorno: longitude,latitude; longitude,latitude. Use ponto decimal. Apenas um contorno, sem buracos; para buracos, use GeoJSON.": "Enter vertices in boundary order as longitude,latitude pairs separated by semicolons. Use decimal points. Use GeoJSON for polygons with holes.",
  "Pode colar duas colunas de uma planilha (longitude e latitude). Se as quebras de linha forem removidas pelo navegador, separe os pares com ponto e vírgula. O polígono é fechado automaticamente.": "You can paste two spreadsheet columns (longitude and latitude). If the browser removes line breaks, separate pairs with semicolons. The ring closes automatically.",
  "Importar vértices": "Import vertices",
  "Lista de vértices": "Vertex list",
  "Lista não importada: ": "Could not import the list: ",
  "SHP já enviado aos Assets: informe o ID da tabela de polígonos. No App publicado, compartilhe o Asset com o App ou torne-o público somente se isso for apropriado.": "For a shapefile already uploaded to Earth Engine, enter its polygon table asset ID. A published app needs read access to that asset.",
  "projects/seu-projeto/assets/seu_limite": "projects/your-project/assets/boundary",
  "Usar Asset de polígonos": "Use polygon asset",
  "Informe o ID do Asset, não o link do navegador nem o caminho do arquivo no computador.": "Enter the asset ID. Browser URLs and local file paths are unsupported here.",
  "Verificando a tabela do Asset…": "Checking the table asset…",
  "Asset indisponível: ": "Asset unavailable: ",
  "Use uma tabela não vazia contendo apenas Polygon/MultiPolygon.": "Use a nonempty table containing only Polygon or MultiPolygon geometries.",
  "Asset de polígonos": "Polygon asset",
  "Não há upload direto de .shp/.zip nesta interface: converta para GeoJSON ou importe o SHP nos Assets.": "To use a .shp or .zip file, convert it to GeoJSON or import the shapefile into Earth Engine Assets.",
  "Configuração alterada. Classifique novamente.": "Configuration changed. Run the classification again.",
  ": use inteiro entre ": ": enter an integer between ",
  " e ": " and ",
  "2. Imagens e bandas": "2. Imagery and bands",
  "Visível + NIR (4 bandas)": "Visible + NIR (4 bands)",
  "Visível + NIR + SWIR (6 bandas)": "Visible + NIR + SWIR (6 bands)",
  "Cor natural": "Natural colour",
  "Infravermelho NIR/RED/GREEN": "Infrared NIR/RED/GREEN",
  "Data inicial / final incluída (AAAA-MM-DD)": "Start / end date, inclusive (YYYY-MM-DD)",
  "Nuvens da cena/grânulo (%) — além da máscara por pixel": "Scene/granule cloud cover (%) in addition to pixel masking",
  "Pixel de classificação e download (m)": "Classification and download pixel size (m)",
  "Mínimo de observações válidas": "Minimum valid observations",
  "Reflectância de superfície, mediana temporal. Landsat ≥30 m; Sentinel ≥10 m com 4 bandas ou ≥20 m com SWIR. Períodos longos podem misturar mudanças de cobertura.": "Surface reflectance, temporal median. Landsat requires ≥30 m. Sentinel-2 requires ≥10 m for four bands or ≥20 m with SWIR. Long periods may span changes in land cover.",
  "Preparar imagens": "Prepare imagery",
  "Reflectância": "Reflectance",
  "Selecione uma área primeiro.": "Select an area first.",
  "Confira as datas AAAA-MM-DD.": "Check the dates (YYYY-MM-DD).",
  "Sensor disponível a partir de ": "Sensor available from ",
  "Use período de até cinco anos.": "Select a period of up to five years.",
  "Para essas bandas, escolha pixel de pelo menos ": "These bands require a pixel size of at least ",
  "Buscando imagens…": "Searching for imagery…",
  "Erro no limite: ": "Boundary error: ",
  "Use área local até 100.000 km², extensão ≤6° de longitude, entre 80°S e 84°N.": "Select a local area up to 100,000 km², at most 6° wide, between 80°S and 84°N.",
  "Erro: ": "Error: ",
  "Nenhuma cena: ajuste datas/nuvens.": "No scenes found. Adjust dates or cloud cover.",
  " cenas: reduza período/área (limite 1000).": " scenes. Reduce the date range or area (limit of 1,000).",
  "Calculando contraste da imagem de referência…": "Calculating reference image contrast…",
  "Sem dados válidos ou erro: ": "No valid data or an error occurred: ",
  "reveja filtros.": "check the filters.",
  " cenas | ": " scenes | ",
  "Imagem pronta. Escolha o método; no supervisionado, crie classes e marque pontos.": "Imagery ready. Choose a method. For supervised classification, create classes and mark sample points.",
  "Imagem de referência": "Reference image",
  "3. Método": "3. Method",
  "Não supervisionada — K-means": "Unsupervised — K-means",
  "Não supervisionada — K automático": "Unsupervised — automatic K",
  "Supervisionada — Random Forest": "Supervised — Random Forest",
  "K fixo (2–30)": "Fixed K (2–30)",
  "K automático: mínimo / máximo (2–30)": "Automatic K bounds (2–30)",
  "Pixels para treinar os agrupamentos (500–20000)": "Pixels for cluster training (500–20,000)",
  "K automático escolhe o número de grupos pelo critério Calinski-Harabasz, dentro da faixa. Cada grupo representa semelhança espectral; não significa automaticamente água, vegetação ou minério.": "Automatic K selects the cluster count within the chosen range using the Calinski–Harabasz criterion. Clusters represent spectral similarity. Assigning land-cover or mineral labels requires interpretation.",
  "Árvores do Random Forest": "Random Forest trees",
  "Estratificada por classe": "Stratified by class",
  "Sem validação — 100% treino": "No validation — 100% training",
  "Blocos espaciais ~70/30": "Spatial blocks ~70/30",
  "Treino/validação definidos nos pontos": "Training/validation roles from sample points",
  "Sem validação: usa 100% dos pixels válidos no treino e não calcula acurácia, matriz ou F1.": "Without validation, all valid pixels enter training. Accuracy, the confusion matrix and F1 are unavailable.",
  "Treino (%) padrão para novas classes": "Default training percentage for new classes",
  "Aplicar percentual acima a todas as classes": "Apply this percentage to all classes",
  "Ajuste cada classe abaixo. Divisão aleatória reprodutível por pixel único: mínimo 3 pixels de treino e 1 de validação. Com menos de 4 pixels válidos, o treino é bloqueado e a classe é indicada. Percentuais reais podem mudar com arredondamento/mínimos.": "Adjust each class below. Reproducible random splitting uses unique pixels, with at least three training pixels and one validation pixel per class. A class with fewer than four valid pixels blocks training and is identified. Rounding and minima can change the actual percentages.",
  "Esta opção NÃO separa espacialmente pontos vizinhos. Para avaliar generalização espacial, use a alternativa por blocos; ela não garante percentuais nem presença de todas as classes na validação.": "Neighbouring points can enter both sets. Spatial block validation can help assess geographic generalisation. Block splits may differ from the requested percentages and omit a class from validation.",
  "Lado do bloco espacial em metros (≥3 pixels)": "Spatial block side length in metres (≥3 pixels)",
  "Por blocos: ~70/30 global, sem percentual por classe. Distribua cada classe por vários blocos. As bordas ainda podem ter autocorrelação.": "Blocks use an overall ~70/30 split. Distribute each class across several blocks. Pixels across block edges can still be autocorrelated.",
  "Crie ou importe classes na seção 4.": "Create or import classes in section 4.",
  " | treino (%)": " | training (%)",
  "Semente (repetibilidade da amostragem e RF/K-means)": "Seed for repeatable sampling and RF/K-means",
  "Cascade K automático não expõe semente própria; a semente acima controla sua amostra de entrada.": "Cascade K-means exposes no separate seed. The seed above controls its input sample.",
  "4. Classes e amostras — supervisionada": "4. Classes and sample points — supervised",
  "NOVA CLASSE · 1. Nome → 2. Cor → 3. Adicionar": "NEW CLASS · Enter a name, choose a colour and add the class",
  "Ex.: Água, Floresta, Areia, Solo exposto": "e.g. Water, Forest, Sand, Bare soil",
  "Selecione uma classe": "Select a class",
  "Até 20 classes, definidas por você. Códigos de 0 a 20. O código 65535 indica ausência de dados.": "Define up to 20 classes with IDs from 0 to 20. The code 65535 denotes NoData.",
  "＋ Nova classe": "＋ New class",
  "Ou selecione uma classe existente para editar e coletar pontos:": "Or select an existing class to edit it and collect points.",
  "Nome da classe": "Class name",
  "Cor escolhida": "Selected colour",
  "Escolha a cor e clique em Adicionar classe para criar.": "Choose a colour and click Add class.",
  "Cor escolhida: #": "Selected colour: #",
  "Escolher cor…": "Choose colour…",
  "SELECIONAR COR": "SELECT COLOUR",
  "Clique no degradê. Ajuste o brilho e, se quiser, refine o tom e a saturação.": "Click the gradient. Adjust brightness and optionally refine hue and saturation.",
  "Brilho · preto ↔ claro": "Brightness · black ↔ bright",
  "Tom (0–359°)": "Hue (0–359°)",
  "Saturação · cinza ↔ cor viva": "Saturation · grey ↔ vivid",
  "Ajuste fino": "Fine adjustment",
  "Anterior": "Previous",
  "Nova": "New",
  "Nova · #": "New · #",
  "Usar cor": "Use colour",
  "Cancelar": "Cancel",
  "Digitar hexadecimal (opcional)": "Enter hex code (optional)",
  "Cor salva para ": "Colour saved for ",
  ". Clique em Classificar para atualizar o resultado.": ". Run the classification to update the result.",
  "EDITANDO · ": "EDITING · ",
  "Usar cor salva nesta classe. Para mudar o nome, clique em Salvar nome.": "Using the saved class colour. To rename the class, click Save name.",
  "Cor: use seis dígitos hexadecimais, como #2474ff.": "Enter a six-digit hex colour such as #2474ff.",
  "Adicionar classe": "Add class",
  "Nome: 1 a 60 caracteres.": "Enter a name with 1 to 60 characters.",
  "Já existe uma classe com esse nome.": "A class with this name already exists.",
  "Limite de 20 classes.": "Maximum of 20 classes.",
  "Salvar nome": "Save name",
  "Selecione uma classe.": "Select a class.",
  "Nome já utilizado.": "Name already in use.",
  "Excluir classe sem amostras": "Delete empty class",
  "Remova primeiro os pontos dessa classe.": "Remove the points in this class first.",
  "treino": "training",
  "validacao": "validation",
  "Papel dos próximos pontos (usado somente na validação manual)": "Role of subsequent points (manual validation only)",
  "Marcar pontos no mapa (desmarque para navegar)": "Mark points on the map (uncheck to navigate)",
  "Crie e selecione uma classe primeiro.": "Create and select a class first.",
  "Clique em locais representativos e homogêneos.": "Click representative, homogeneous locations.",
  "Coleta pausada.": "Point collection paused.",
  "Prepare as imagens antes de coletar.": "Prepare the imagery before collecting points.",
  "Limite de 3000 pontos.": "Maximum of 3,000 points.",
  "Ponto adicionado: ": "Added point: ",
  ". A validade do pixel será verificada ao classificar.": ". Pixel validity will be checked during classification.",
  "Nenhuma amostra.": "No samples.",
  "Desfazer último ponto": "Undo last point",
  "Confirmo remover todos os pontos da classe selecionada": "I confirm removal of all points in the selected class",
  "Remover pontos da classe": "Remove class points",
  "Marque a confirmação de remoção dos pontos.": "Confirm point removal first.",
  "Classe ": "Class ",
  "Amostras de referência": "Reference samples",
  " ponto(s) na sessão\n": " point(s) in this session\n",
  "Importar amostras de pontos": "Import sample points",
  "GeoJSON WGS84 de PONTOS. Campo class: código inteiro de 0 a 20. Campos opcionais: name, color (#RRGGBB), role (treino/validacao). IDs novos criam classes. IDs existentes mantêm nome/cor atuais. Não aceita polígonos de treinamento nesta versão.": "Use WGS84 GeoJSON point features. The class field accepts an integer from 0 to 20. Optional fields are name, color (#RRGGBB) and role (treino/validacao). New IDs create classes. Existing IDs retain their names and colours. Training polygons are unsupported.",
  "Cole o GeoJSON dos pontos": "Paste point GeoJSON",
  "Use FeatureCollection não vazia de pontos.": "Use a nonempty point FeatureCollection.",
  "Máximo de 3000 pontos por sessão.": "Maximum of 3,000 points per session.",
  "Reexporte para WGS84 / EPSG:4326.": "Export again in WGS84 / EPSG:4326.",
  "Feição ": "Feature ",
  ": somente Point é aceito.": ": only Point geometries are accepted.",
  "Coordenadas inválidas na feição ": "Invalid coordinates in feature ",
  "Campo ": "Field ",
  " ausente na feição ": " missing in feature ",
  "Código de classe": "Class code",
  "role deve ser treino ou validacao.": "role must be treino or validacao.",
  "Nome de classe inválido.": "Invalid class name.",
  "Nome/cor inconsistentes para a classe ": "Inconsistent name or colour for class ",
  "train_pct inválido na classe ": "Invalid train_pct for class ",
  "Percentuais inconsistentes na classe ": "Inconsistent percentages for class ",
  "A soma das amostras excede 3000.": "Combined samples exceed 3,000.",
  " pontos importados. Confira classes, cores e posição.": " points imported. Check classes, colours and positions.",
  "Campo com o código da classe": "Field containing the class code",
  "Nome do campo de classe": "Class field name",
  "Importar pontos GeoJSON": "Import GeoJSON points",
  "Texto muito grande; use Asset.": "Text is too large. Use an asset.",
  "projects/seu-projeto/assets/pontos": "projects/your-project/assets/points",
  "Importar pontos do Asset": "Import points from asset",
  "Informe ID de Asset e campo de classe.": "Enter the asset ID and class field.",
  "Carregando até 3000 pontos do Asset…": "Loading up to 3,000 points from the asset…",
  "Erro no Asset: ": "Asset error: ",
  "No App publicado, Assets precisam de permissão para o App. Para SHP local, exporte para GeoJSON ou envie como Asset.": "Published apps need permission to read assets. For a local shapefile, export to GeoJSON or upload it as an asset.",
  "Salve as amostras em GeoJSON antes de fechar a página. Elas não são persistidas automaticamente.": "Save the samples as GeoJSON before closing the page. Samples are held in session memory.",
  "Supervisionada": "Supervised",
  "5. Classificar e avaliar": "5. Classify and evaluate",
  "Executar classificação": "Run classification",
  "Opacidade do resultado": "Result opacity",
  "Semente": "Seed",
  "Crie pelo menos duas classes.": "Create at least two classes.",
  "Colete mais amostras para treinar e validar.": "Collect more samples for training and validation.",
  "Bloco espacial": "Spatial block",
  "Pixels de treino": "Training pixels",
  "automático": "automatic",
  "K mínimo": "Minimum K",
  "K máximo": "Maximum K",
  "K mínimo não pode superar o máximo.": "Minimum K cannot exceed maximum K.",
  "Prepare as imagens primeiro.": "Prepare the imagery first.",
  "Classificação pronta. Use a opacidade para comparar com a imagem de referência.": "Classification ready. Use opacity to compare it with the reference image.",
  "Amostrando pixels e treinando agrupamentos…": "Sampling pixels and training clusters…",
  "Erro na amostragem: ": "Sampling error: ",
  "Amostra válida pequena (": "Small valid sample (",
  "). Amplie a área, reduza K ou reveja filtros.": "). Enlarge the area, reduce K or check the filters.",
  "Erro no agrupamento: ": "Clustering error: ",
  ". Reduza amostra/K/período.": ". Reduce sample size, K or date range.",
  "Nenhum grupo obtido.": "No clusters obtained.",
  "Grupo ": "Cluster ",
  " pixels de treino | ": " training pixels | ",
  " grupos na amostra.\nIDs/cor são identificadores, não uma classificação temática. Não há acurácia sem referência independente.": " clusters in the sample.\nIDs and colours identify spectral groups. Accuracy requires independent reference data.",
  "Duas classes no mesmo pixel. Remova pontos conflitantes ou diminua o pixel.": "Two class labels share a pixel. Remove conflicting points or reduce the pixel size.",
  "Mesmo pixel em treino e validação manual. Remova a duplicação.": "A pixel is assigned to both manual training and validation. Remove the duplicate.",
  " pixels válidos)": " valid pixels)",
  "A divisão por classe exige ≥4 pixels únicos válidos (3 treino + 1 validação). Colete mais pontos: ": "A per-class split requires ≥4 unique valid pixels (3 training + 1 validation). Collect more points for: ",
  "Extraindo pixels das amostras e verificando duplicações…": "Extracting sample pixels and checking duplicates…",
  "Erro ao extrair amostras: ": "Sample extraction error: ",
  "Erro na divisão: ": "Split error: ",
  "Treino precisa de ≥3 pixels por classe. Insuficientes: ": "Training requires ≥3 pixels per class. Insufficient samples for: ",
  ". Colete pontos em mais blocos, ajuste a divisão ou remova classes vazias.": ". Collect points in more blocks, adjust the split or remove empty classes.",
  "Erro ao treinar/validar: ": "Training/validation error: ",
  "Pontos: ": "Points: ",
  " | fora da área: ": " | outside area: ",
  " | sem pixel válido: ": " | no valid pixel: ",
  " | duplicados removidos: ": " | duplicates removed: ",
  "Pixels únicos: ": "Unique pixels: ",
  " | treino: ": " | training: ",
  " | validação: ": " | validation: ",
  " | blocos ocupados: ": " | occupied blocks: ",
  "Divisão: ": "Split: ",
  " pixels válidos | treino ": " valid pixels | training ",
  "%) | validação ": "%) | validation ",
  " | solicitado ": " | requested ",
  "O mínimo de 3 pixels é apenas uma proteção técnica. Colete dezenas de amostras representativas por classe, distribuídas na área. O modelo exibido usa somente o conjunto de treino.": "Three pixels per class is a technical minimum. Collect dozens of representative samples per class across the area. The displayed model uses only the training set.",
  "VALIDAÇÃO INCOMPLETA: faltam referências de ": "INCOMPLETE VALIDATION. Missing reference samples for ",
  ". As métricas abaixo não avaliam todas as classes.": ". The metrics below cover only the represented classes.",
  "Acurácia na amostra de validação: ": "Validation sample accuracy: ",
  " (parcial)": " (partial)",
  "Matriz: linhas = referência, colunas = previsão. Ordem: ": "Matrix rows are reference classes and columns are predictions. Order: ",
  " — precisão ": " — precision ",
  " | revocação ": " | recall ",
  "SEM VALIDAÇÃO (opção escolhida): todos os pixels válidos foram usados no treino. Acurácia, matriz e F1 não foram calculados.": "NO VALIDATION selected. All valid pixels entered training. Accuracy, confusion matrix and F1 were not calculated.",
  "SEM VALIDAÇÃO: nenhum ponto reservado. O mapa não tem estimativa independente de desempenho. Distribua referências por mais blocos ou use validação manual.": "NO VALIDATION. No points were held out for independent performance estimation. Distribute reference points across more blocks or assign validation roles manually.",
  "Importância interna RF (não causal):\n": "Internal RF importance (non-causal):\n",
  "Validação não é acurácia de área corrigida por desenho amostral. Pontos interpretados na própria imagem têm incerteza de referência.": "Validation accuracy describes the sample. Area-adjusted accuracy requires an appropriate sampling design. Points interpreted from the image carry reference uncertainty.",
  "n/d": "n/a",
  "GeoTIFF UInt16 com códigos de classe. 0 é uma classe válida. A opção Drive grava NoData=65535 no TIFF. O TIFF bruto pode vir com 0 marcado como NoData. Grave uma cópia com gdal_translate -a_nodata 65535 entrada.tif saida.tif antes de abrir no SIG. Baixe a legenda CSV para associar nomes/cores. Para áreas grandes, use blocos e una os rasters no GIS.": "UInt16 GeoTIFF with class codes. Zero is a valid class. The Drive option embeds NoData=65535. The raw TIFF may flag 0 as NoData. Write a copy with gdal_translate -a_nodata 65535 input.tif output.tif before opening it in a GIS. Download the CSV legend for names and colours. Larger areas can be downloaded as aligned tiles and merged in a GIS.",
  "Preparar GeoTIFF / blocos": "Prepare GeoTIFF / tiles",
  "Baixar legenda CSV": "Download legend CSV",
  "Classifique primeiro.": "Run classification first.",
  "Salvar amostras GeoJSON (antes de sair)": "Save sample GeoJSON before leaving",
  "Nenhuma amostra para salvar.": "No samples to save.",
  "Baixar pontos de validação CSV": "Download validation points CSV",
  "Não há pontos de validação calculados.": "No calculated validation points.",
  "Baixar parâmetros CSV": "Download parameters CSV",
  "Preparando tabela…": "Preparing table…",
  "Erro no download: ": "Download error: ",
  "sem URL": "no URL",
  "BAIXAR ": "DOWNLOAD ",
  "Link da tabela pronto.": "Table link ready.",
  "Preparando grade…": "Preparing grid…",
  "Erro na grade: ": "Grid error: ",
  " blocos: reduza área ou aumente o pixel e reclassifique. Limite interativo de 400 blocos.": " tiles. Reduce the area or increase the pixel size and classify again. Interactive limit: 400 tiles.",
  " arquivo(s), ": " file(s), ",
  ". Clique para gerar cada link. Blocos fora do polígono podem conter somente 65535.": ". Generate each link individually. Tiles outside the polygon may contain only 65535.",
  "Gerar link bruto ": "Generate raw link ",
  "Gerando…": "Generating…",
  "Regenerar ": "Regenerate ",
  "Erro no GeoTIFF ": "GeoTIFF error ",
  ". Tente área/período menor.": ". Try a smaller area or shorter period.",
  "BAIXAR TIFF BRUTO ": "DOWNLOAD RAW TIFF ",
  "Grade pronta. Escolha a exportação com NoData ou os links brutos para GDAL.": "Grid ready. Choose the tagged export or the raw links for GDAL.",
  "Ivan Pereira Marques · Geoapps\nFontes: USGS Landsat Collection 2 e Copernicus Sentinel-2 SR.\nA classificação depende das bandas, datas e referências escolhidas.": "Ivan Pereira Marques · Image Classifier\nData from USGS Landsat Collection 2 and Copernicus Sentinel-2 SR.\nClassification depends on the selected bands, dates and reference samples.",
  "Comece com Usar coordenadas (exemplo Ubatuba) e Preparar imagens. Depois escolha o método.": "Start with Use coordinates (Ubatuba example) and Prepare imagery, then select a method."
};

function addHeader(panel, name, locale) {
  var isEnglish = locale === 'en';
  panel.add(ui.Label(name, {
    fontSize: '23px', fontWeight: 'bold', color: '#275c4d', margin: '4px 0 8px 0'
  }));
  var confirmation = ui.Panel();
  var language = ui.Select({
    items: [{label: 'English', value: 'en'}, {label: 'Português (Brasil)', value: 'pt-BR'}],
    value: locale,
    onChange: function(next) {
      confirmation.clear();
      if (next === locale) return;
      var warning = isEnglish
        ? 'Switching language starts a new session. Save any results or samples first.'
        : 'A troca de idioma inicia uma nova sessão. Salve antes seus resultados ou amostras.';
      confirmation.add(ui.Label(warning, {whiteSpace: 'pre-wrap'}));
      confirmation.add(ui.Button(isEnglish ? 'Switch language' : 'Trocar idioma', function() {
        startApp(next);
      }));
      confirmation.add(ui.Button(isEnglish ? 'Keep this session' : 'Manter esta sessão', function() {
        language.setValue(locale, false);
        confirmation.clear();
      }));
    }
  });
  panel.add(ui.Label(isEnglish ? 'Language' : 'Idioma', {color: '#20312e', margin: '0'}));
  panel.add(language);
  panel.add(confirmation);
}


function startApp(locale) {
  function translated(value) {
    return locale === "en" && Object.prototype.hasOwnProperty.call(ENGLISH, value) ? ENGLISH[value] : value;
  }
  function addNoDataExport(panel, image, grid) {
    if (typeof Export === 'undefined' || !Export.image || !Export.image.toDrive) return;
    var button = ui.Button(translated('GeoTIFF com NoData → Drive'), function() {
      var transform = grid.crs_transform;
      var left = transform[2], top = transform[5];
      var right = left + grid.dimensions[0] * transform[0];
      var bottom = top + grid.dimensions[1] * transform[4];
      try {
        Export.image.toDrive({
          image: image,
          description: grid.name,
          fileNamePrefix: grid.name,
          region: ee.Geometry.Rectangle([left, bottom, right, top], grid.crs, false),
          crs: grid.crs,
          crsTransform: transform,
          fileFormat: 'GeoTIFF',
          formatOptions: {noData: CLASS_NODATA}
        });
        resultado.setValue(translated('Abra Tasks e clique em Run para gravar o GeoTIFF no seu Drive.'));
      } catch (error) {
        resultado.setValue(translated('Falha ao preparar a exportação: ') + error.message);
      }
    });
    panel.add(button);
  }

  function localizedSelect(options) {
    options.items = options.items.map(function(value) {
      var label = locale === "pt-BR" && value === "validacao" ? "validação" : translated(value);
      return {label: label, value: value};
    });
    return ui.Select(options);
  }

  var mapa = ui.Map();
  mapa.setOptions('TERRAIN');
  mapa.setCenter(-45.07, -23.44, 11);
  var painel = ui.Panel({style:{width:'410px', padding:'12px', backgroundColor:'#f8f8f4'}});
  ui.root.widgets().reset([painel, mapa]);
  ui.root.setLayout(ui.Panel.Layout.flow('horizontal'));
  mapa.style().set('stretch', 'both');

  function texto(t) { return ui.Label(t,{fontSize:'12px',whiteSpace:'pre-wrap'}); }
  function titulo(t) { return ui.Label(t,{fontWeight:'bold',margin:'14px 0 5px 0'}); }
  function numero(s) {
    s = String(s).trim().replace(',', '.');
    return s === '' ? NaN : Number(s);
  }
  var areaAtual = null;
  var produtoAtual = null;
  var versao = 0;
  var resultado = ui.Label(translated('Selecione uma área para começar.'),{whiteSpace:'pre-wrap'});
  var legenda = ui.Panel();
  var downloads = ui.Panel();
  var infoArea = texto('');
  var dt = mapa.drawingTools();
  dt.setLinked(false);
  dt.setShown(true);
  dt.setDrawModes(['rectangle','polygon']);

  addHeader(painel, 'Image Classifier', locale);
  painel.add(texto(translated('Supervisionada e não supervisionada\nIvan Pereira Marques')));
  var areaPainel = ui.Panel({style:{shown:true}});
  painel.add(ui.Checkbox({label:translated('1. Área de estudo (abrir/fechar)'),value:true,onChange:function(v){areaPainel.style().set('shown',v);}}));
  painel.add(areaPainel);
  areaPainel.add(titulo(translated('1. Escolha a área')));
  areaPainel.add(texto(translated('Desenhe uma única área. No polígono, dê duplo clique para terminar.')));

  function invalidar() {
    versao++; imagemAtual=null;
    if(infoImagem)infoImagem.setValue('');
    if(coletar)coletar.setValue(false,false);
    invalidarModelo();mapa.layers().reset([]);camadaFundo=null;camadaPontos=null;
    if(amostras)mostrarPontos();
    resultado.setValue(translated('Selecione a área e clique em Preparar imagens.'));
  }
  function limparDesenho() {
    dt.stop();
    while(dt.layers().length() > 0) { dt.layers().remove(dt.layers().get(0)); }
  }
  function desenhar(tipo) {
    invalidar(); areaAtual = null; infoArea.setValue(''); limparDesenho();
    dt.layers().add(ui.Map.GeometryLayer({geometries:[],name:translated('Área de recorte'),color:'ff6600'}));
    dt.setShape(tipo); dt.draw();
    resultado.setValue(translated('Desenhe no mapa e depois clique em Preparar imagens.'));
  }
  function lerDesenho() {
    invalidar(); areaAtual = null;
    if(dt.layers().length() && dt.layers().get(0).geometries().length()) {
      areaAtual = ee.Geometry(dt.layers().get(0).geometries().get(0));
      infoArea.setValue(translated('Área desenhada selecionada.'));
    }
  }
  dt.onDraw(function() { dt.stop(); lerDesenho(); });
  dt.onEdit(lerDesenho);
  dt.onErase(lerDesenho);
  areaPainel.add(ui.Panel([
    ui.Button(translated('Retângulo'),function(){desenhar('rectangle');}),
    ui.Button(translated('Polígono'),function(){desenhar('polygon');})
  ],ui.Panel.Layout.flow('horizontal')));

  areaPainel.add(texto(translated('Ou informe os limites em WGS84: oeste < leste e sul < norte. Use sinal negativo para oeste/sul.')));
  var oeste=ui.Textbox({placeholder:translated('Longitude oeste'),value:'-45.15'});
  var leste=ui.Textbox({placeholder:translated('Longitude leste'),value:'-44.98'});
  var sul=ui.Textbox({placeholder:translated('Latitude sul'),value:'-23.52'});
  var norte=ui.Textbox({placeholder:translated('Latitude norte'),value:'-23.36'});
  // Alterar os campos invalida a seleção anterior até clicar em Usar coordenadas.
  function coordenadaAlterada() {
    invalidar(); areaAtual=null; infoArea.setValue(translated('Campos alterados: clique em Usar coordenadas.'));
  }
  [oeste,leste,sul,norte].forEach(function(w){w.onChange(coordenadaAlterada);});
  areaPainel.add(texto(translated('Oeste / Leste (longitude)'))); areaPainel.add(oeste); areaPainel.add(leste);
  areaPainel.add(texto(translated('Sul / Norte (latitude)'))); areaPainel.add(sul); areaPainel.add(norte);
  areaPainel.add(ui.Button(translated('Usar coordenadas'),function(){
    var w=numero(oeste.getValue()), e=numero(leste.getValue());
    var s=numero(sul.getValue()), n=numero(norte.getValue());
    if(![w,e,s,n].every(isFinite) || w>=e || s>=n || w< -180 || e>180 || s< -80 || n>84) {
      resultado.setValue(translated('Confira as coordenadas: oeste < leste; sul < norte. Esta versão aceita latitudes entre 80°S e 84°N, sem cruzar o antimeridiano.'));
      return;
    }
    invalidar(); limparDesenho();
    areaAtual = ee.Geometry.BBox(w, s, e, n);
    dt.layers().add(ui.Map.GeometryLayer({geometries:[areaAtual],name:translated('Área de recorte'),color:'ff6600'}));
    infoArea.setValue(translated('Retângulo por coordenadas selecionado.'));
    mapa.centerObject(areaAtual);
  }));
  areaPainel.add(infoArea);

  // ===== Entrada de limites: GeoJSON, vértices e Asset =====
  // Parsers locais: preservam anéis internos; não corrigem topologia inválida.
  function normalizarGeoJSON(obj) {
    var poligonos=[], total=0, longitudes=[];
    function anel(coords) {
      if(!Array.isArray(coords)) throw new Error(translated('Anel inválido.'));
      var r=coords.map(function(p){
        if(!Array.isArray(p) || p.length<2 || typeof p[0]!=='number' || typeof p[1]!=='number' ||
          !isFinite(p[0]) || !isFinite(p[1]) || p[0]<-180 || p[0]>180 || p[1]<-80 || p[1]>84)
          throw new Error(translated('Use longitude/latitude em WGS84, com latitude entre -80 e 84. Exporte o arquivo para EPSG:4326 no QGIS.'));
        total++;longitudes.push(p[0]);
        if(total>10000) throw new Error(translated('Limite de 10.000 vértices nesta entrada. Simplifique uma cópia no QGIS ou use um Asset.'));
        return [p[0],p[1]];
      });
      var unicos={};r.forEach(function(p){unicos[p.join(',')]=true;});
      if(Object.keys(unicos).length<3) throw new Error(translated('Cada anel precisa de pelo menos três vértices distintos.'));
      if(r[0][0]!==r[r.length-1][0] || r[0][1]!==r[r.length-1][1]) r.push(r[0].slice());
      return r;
    }
    function poligono(coords) {
      if(!Array.isArray(coords) || !coords.length) throw new Error(translated('Polígono vazio.'));
      poligonos.push({type:'Polygon',coordinates:coords.map(anel)});
    }
    function visitar(o) {
      if(!o || typeof o!=='object') throw new Error(translated('GeoJSON vazio ou inválido.'));
      if(o.crs) {
        var nome=o.crs.properties && o.crs.properties.name;
        if(!nome || !/(4326|CRS84)$/i.test(nome)) throw new Error(translated('GeoJSON com CRS diferente de WGS84. Reexporte para EPSG:4326.'));
      }
      if(o.type==='FeatureCollection') {
        if(!Array.isArray(o.features)) throw new Error(translated('FeatureCollection sem features.'));
        o.features.forEach(visitar);
      } else if(o.type==='Feature') visitar(o.geometry);
      else if(o.type==='Polygon') poligono(o.coordinates);
      else if(o.type==='MultiPolygon') {
        if(!Array.isArray(o.coordinates)) throw new Error(translated('MultiPolygon inválido.'));
        o.coordinates.forEach(poligono);
      } else throw new Error(translated('Aceitos apenas Polygon/MultiPolygon, em geometria, Feature ou FeatureCollection. Pontos e linhas não delimitam um recorte.'));
    }
    visitar(obj);
    if(!poligonos.length) throw new Error(translated('Nenhum polígono encontrado.'));
    if(Math.max.apply(null,longitudes)-Math.min.apply(null,longitudes)>180)
      throw new Error(translated('Esta versão não aceita áreas que cruzam o antimeridiano.'));
    return poligonos;
  }
  function lerVertices(textoVertices) {
    var t=String(textoVertices).trim();
    // Aceita cabeçalho opcional longitude,latitude ou lon,lat.
    t=t.replace(/^(longitude|lon)\s*[,;\t ]\s*(latitude|lat)\s*/i,'');
    // Separar linhas por ; evita perda de separador ao colar em caixa de linha única.
    var tokens=t.split(/[\s,;]+/).filter(function(x){return x!=='';});
    if(tokens.length<6 || tokens.length%2!==0) throw new Error(translated('Informe pares longitude,latitude. São necessários pelo menos três vértices.'));
    var pts=[];
    for(var i=0;i<tokens.length;i+=2) {
      var x=Number(tokens[i]),y=Number(tokens[i+1]);
      if(!isFinite(x)||!isFinite(y)) throw new Error(translated('Lista inválida. Use apenas duas colunas, sem ID, altitude ou graus/minutos/segundos.'));
      pts.push([x,y]);
    }
    return normalizarGeoJSON({type:'Polygon',coordinates:[pts]});
  }
  function geometriaDosPoligonos(poligonos) {
    return ee.FeatureCollection(poligonos.map(function(g){
      return ee.Feature(ee.Geometry(g,'EPSG:4326',false));
    })).geometry(1); // união das feições; preserva buracos não cobertos por outra feição
  }
  function receberArea(geometria,descricao) {
    invalidar();areaAtual=null;infoArea.setValue(translated('Validando ')+descricao+'…');
    limparDesenho();
    var id=versao;
    geometria.area(1).evaluate(function(m2,erro){
      if(id!==versao)return;
      if(erro || !m2 || m2<=0) {
        infoArea.setValue(translated('Importação não concluída.'));
        resultado.setValue(translated('Não foi possível usar o limite: ')+(erro||translated('área vazia ou inválida'))+translated('. Confira a geometria e, para Assets, as permissões.'));return;
      }
      areaAtual=geometria;
      dt.layers().add(ui.Map.GeometryLayer({geometries:[areaAtual],name:translated('Limite importado'),color:'ff6600'}));
      mapa.centerObject(areaAtual);
      infoArea.setValue(descricao+' | '+(m2/1e6).toFixed(2)+' km²');
      resultado.setValue(translated('Limite carregado. Confira no mapa e clique em Preparar imagens.'));
    });
  }
  function entradaModificada() {
    invalidar();areaAtual=null;infoArea.setValue(translated('Entrada alterada: clique no botão de importar correspondente.'));
  }
  var extras=ui.Panel({style:{shown:false}});
  areaPainel.add(ui.Checkbox({label:translated('Importar limite: GeoJSON, vértices ou Asset'),value:false,
    onChange:function(v){extras.style().set('shown',v);}}));
  areaPainel.add(extras);
  extras.add(texto(translated('GeoJSON: no QGIS, Export > Save Features As… > GeoJSON, CRS EPSG:4326. Abra o arquivo como texto, copie tudo e cole abaixo. Aceita várias feições e buracos.')));
  var campoJSON=ui.Textbox({placeholder:translated('Cole o conteúdo do GeoJSON aqui'),onChange:entradaModificada,style:{stretch:'horizontal'}});
  extras.add(campoJSON);
  extras.add(ui.Button(translated('Importar GeoJSON'),function(){
    try {
      var t=campoJSON.getValue().trim().replace(/^\uFEFF/,'');
      if(t.length>2000000)throw new Error(translated('Texto muito grande. Use um Asset ou simplifique uma cópia.'));
      receberArea(geometriaDosPoligonos(normalizarGeoJSON(JSON.parse(t))),'GeoJSON');
    } catch(e){resultado.setValue(translated('GeoJSON não importado: ')+e.message);}
  }));
  extras.add(texto(translated('Vértices em ordem ao redor do contorno: longitude,latitude; longitude,latitude. Use ponto decimal. Apenas um contorno, sem buracos; para buracos, use GeoJSON.')));
  var campoVertices=ui.Textbox({placeholder:'-43.75,-18.35; -43.50,-18.35; -43.55,-18.15',onChange:entradaModificada,style:{stretch:'horizontal'}});
  extras.add(campoVertices);
  extras.add(texto(translated('Pode colar duas colunas de uma planilha (longitude e latitude). Se as quebras de linha forem removidas pelo navegador, separe os pares com ponto e vírgula. O polígono é fechado automaticamente.')));
  extras.add(ui.Button(translated('Importar vértices'),function(){
    try {receberArea(geometriaDosPoligonos(lerVertices(campoVertices.getValue())),translated('Lista de vértices'));}
    catch(e){resultado.setValue(translated('Lista não importada: ')+e.message);}
  }));
  extras.add(texto(translated('SHP já enviado aos Assets: informe o ID da tabela de polígonos. No App publicado, compartilhe o Asset com o App ou torne-o público somente se isso for apropriado.')));
  var campoAsset=ui.Textbox({placeholder:translated('projects/seu-projeto/assets/seu_limite'),onChange:entradaModificada,style:{stretch:'horizontal'}});
  extras.add(campoAsset);
  extras.add(ui.Button(translated('Usar Asset de polígonos'),function(){
    var caminho=campoAsset.getValue().trim();
    if(!/^(projects\/[^/]+\/assets\/|users\/[^/]+\/).+/.test(caminho)) {
      resultado.setValue(translated('Informe o ID do Asset, não o link do navegador nem o caminho do arquivo no computador.'));return;
    }
    invalidar();areaAtual=null;
    var id=versao;
    resultado.setValue(translated('Verificando a tabela do Asset…'));
    var fc=ee.FeatureCollection(caminho);
    fc.map(function(f){return f.set('_tipo_recorte',f.geometry().type());})
      .aggregate_histogram('_tipo_recorte').evaluate(function(tipos,erro){
        if(id!==versao)return;
        if(erro){resultado.setValue(translated('Asset indisponível: ')+erro);return;}
        var nomes=Object.keys(tipos||{});
        if(!nomes.length || nomes.some(function(t){return t!=='Polygon' && t!=='MultiPolygon';})) {
          resultado.setValue(translated('Use uma tabela não vazia contendo apenas Polygon/MultiPolygon.'));return;
        }
        receberArea(fc.geometry(1),translated('Asset de polígonos'));
      });
  }));
  extras.add(texto(translated('Não há upload direto de .shp/.zip nesta interface: converta para GeoJSON ou importe o SHP nos Assets.')));



  var imagemAtual=null,modeloVersao=0,downloadVersao=0,importVersao=0;
  var amostras=[],classes=[],proximoPonto=1,camadaPontos=null,camadaResultado=null;
  var CORES=['2474ff','238b45','d73027','ffd92f','984ea3','ff7f00','00bfc4','a65628','f781bf','666666','8dd3c7','b3de69','80b1d3','fb8072','bebada','ccebc5','bc80bd','fccde5','b15928','1b9e77'];
  var COMUNS=['BLUE','GREEN','RED','NIR','SWIR1','SWIR2'];
  var S2NOMES=COMUNS.concat(['RE1','RE2','RE3','NIR_NARROW']);
  var SENSORES={
   'Landsat 8':{id:'LANDSAT/LC08/C02/T1_L2',inicio:'2013-03-18'},
   'Landsat 9':{id:'LANDSAT/LC09/C02/T1_L2',inicio:'2021-10-31'},
   'Sentinel-2':{id:'COPERNICUS/S2_SR_HARMONIZED',inicio:'2017-03-28'}
  };
  function secao(t){painel.add(titulo(t));var p=ui.Panel();painel.add(p);return p;}
  function invalidarModelo(){
   modeloVersao++;downloadVersao++;produtoAtual=null;
   downloads.clear();legenda.clear();if(relatorio)relatorio.clear();
   if(camadaResultado){mapa.layers().remove(camadaResultado);camadaResultado=null;}
  }
  function mudarModelo(){invalidarModelo();resultado.setValue(translated('Configuração alterada. Classifique novamente.'));}
  function dataValida(s){var d=new Date(s+'T00:00:00Z');return (/^\d{4}-\d{2}-\d{2}$/).test(s)&&isFinite(d.getTime())&&d.toISOString().slice(0,10)===s;}
  function inteiro(s,min,max,nome){var n=numero(s);if(!isFinite(n)||n%1||n<min||n>max)throw new Error(nome+translated(': use inteiro entre ')+min+translated(' e ')+max+'.');return n;}

  var dadosPainel=secao(translated('2. Imagens e bandas'));
  var sensor=localizedSelect({items:Object.keys(SENSORES),value:'Sentinel-2',onChange:function(){invalidar();pixel.setValue(sensor.getValue()==='Sentinel-2'?'10':'30',false);}});
  var inicio=ui.Textbox({value:'2024-01-01',onChange:invalidar});
  var fim=ui.Textbox({value:'2024-12-31',onChange:invalidar});
  var nuvens=ui.Slider({min:0,max:100,value:50,step:5,onChange:invalidar,style:{stretch:'horizontal'}});
  var conjunto=localizedSelect({items:['Visível + NIR (4 bandas)','Visível + NIR + SWIR (6 bandas)'],value:'Visível + NIR (4 bandas)',onChange:function(){invalidar();if(conjunto.getValue().indexOf('6 bandas')>=0&&pixel.getValue()==='10')pixel.setValue('20',false);}});
  var pixel=localizedSelect({items:['10','20','30','60','90','120','250'],value:'10',onChange:invalidar});
  var minimoObs=localizedSelect({items:['1','2','3','5'],value:'1',onChange:invalidar});
  var fundo=localizedSelect({items:['Cor natural','Infravermelho NIR/RED/GREEN'],value:'Cor natural',onChange:function(){if(imagemAtual)mostrarFundo();}});
  dadosPainel.add(sensor);dadosPainel.add(texto(translated('Data inicial / final incluída (AAAA-MM-DD)')));dadosPainel.add(inicio);dadosPainel.add(fim);
  dadosPainel.add(texto(translated('Nuvens da cena/grânulo (%) — além da máscara por pixel')));dadosPainel.add(nuvens);
  dadosPainel.add(conjunto);dadosPainel.add(texto(translated('Pixel de classificação e download (m)')));dadosPainel.add(pixel);
  dadosPainel.add(texto(translated('Mínimo de observações válidas')));dadosPainel.add(minimoObs);dadosPainel.add(fundo);
  dadosPainel.add(texto(translated('Reflectância de superfície, mediana temporal. Landsat ≥30 m; Sentinel ≥10 m com 4 bandas ou ≥20 m com SWIR. Períodos longos podem misturar mudanças de cobertura.')));
  dadosPainel.add(ui.Button({label:translated('Preparar imagens'),onClick:prepararImagens,style:{stretch:'horizontal',fontWeight:'bold'}}));
  var infoImagem=texto('');dadosPainel.add(infoImagem);
  function prepararLandsat(img,c){
    var qa=img.select('QA_PIXEL').bitwiseAnd(63).eq(0);
    var sat=img.select('QA_RADSAT').eq(0);
    var out=img.select(['SR_B2','SR_B3','SR_B4','SR_B5','SR_B6','SR_B7'],COMUNS);
    if(c.base==='Reflectância')out=out.multiply(0.0000275).add(-0.2);
    if(c.qa)out=out.updateMask(qa.and(sat));
    return out.copyProperties(img,['system:time_start','system:index']);
  }
  function prepararSentinel(img,c){
    var scl=img.select('SCL');
    // Excluir NoData, defeituosos, sombra, nuvem média/alta, cirrus e neve.
    // Classe 2 (pixels escuros) é mantida; limiar >0 é separado e configurável.
    var mask=scl.neq(0).and(scl.neq(1)).and(scl.neq(3)).and(scl.neq(8))
      .and(scl.neq(9)).and(scl.neq(10)).and(scl.neq(11));
    return img.select(['B2','B3','B4','B8','B11','B12','B5','B6','B7','B8A'],S2NOMES)
      .multiply(0.0001).updateMask(c.qa?mask:ee.Image.constant(1))
      .copyProperties(img,['system:time_start','system:index']);
  }
  function configImagens(){
   if(!areaAtual)throw new Error(translated('Selecione uma área primeiro.'));
   var c={sensor:sensor.getValue(),inicio:inicio.getValue().trim(),fim:fim.getValue().trim(),nuvens:nuvens.getValue(),escala:Number(pixel.getValue()),minObs:Number(minimoObs.getValue()),base:'Reflectância',qa:true};
   c.bandas=conjunto.getValue().indexOf('6 bandas')>=0?COMUNS:COMUNS.slice(0,4);
   if(!dataValida(c.inicio)||!dataValida(c.fim)||c.inicio>c.fim)throw new Error(translated('Confira as datas AAAA-MM-DD.'));
   if(c.fim<SENSORES[c.sensor].inicio)throw new Error(translated('Sensor disponível a partir de ')+SENSORES[c.sensor].inicio+'.');
   if((Date.parse(c.fim)-Date.parse(c.inicio))/86400000>1830)throw new Error(translated('Use período de até cinco anos.'));
   var min=c.sensor==='Sentinel-2'?(c.bandas.length===6?20:10):30;
   if(c.escala<min)throw new Error(translated('Para essas bandas, escolha pixel de pelo menos ')+min+' m.');
   return c;
  }
  function prepararImagens(){
   var c;try{c=configImagens();}catch(e){resultado.setValue(e.message);return;}
   invalidar();var id=versao,area=areaAtual;infoImagem.setValue('');resultado.setValue(translated('Buscando imagens…'));
   ee.Dictionary({area:area.area(10).divide(1e6),centro:area.centroid(10).transform('EPSG:4326',10).coordinates(),bounds:area.bounds(10,'EPSG:4326').coordinates()}).evaluate(function(a,err){
    if(id!==versao)return;if(err){resultado.setValue(translated('Erro no limite: ')+err);return;}
    var xs=a.bounds[0].map(function(v){return v[0];}),ys=a.bounds[0].map(function(v){return v[1];});
    if(!(a.area>0&&a.area<=100000)||Math.max.apply(null,xs)-Math.min.apply(null,xs)>6||Math.min.apply(null,ys)<-80||Math.max.apply(null,ys)>84){resultado.setValue(translated('Use área local até 100.000 km², extensão ≤6° de longitude, entre 80°S e 84°N.'));return;}
    c.crs='EPSG:'+((a.centro[1]>=0?32600:32700)+Math.max(1,Math.min(60,Math.floor((a.centro[0]+180)/6)+1)));
    c.km2=a.area;
    var s2=c.sensor==='Sentinel-2',raw=ee.ImageCollection(SENSORES[c.sensor].id).filterBounds(area).filterDate(c.inicio,ee.Date(c.fim).advance(1,'day')).filter(ee.Filter.lte(s2?'CLOUDY_PIXEL_PERCENTAGE':'CLOUD_COVER',c.nuvens));
    raw.size().evaluate(function(n,err2){
     if(id!==versao)return;if(err2||!n||n>1000){resultado.setValue(err2?translated('Erro: ')+err2:(!n?translated('Nenhuma cena: ajuste datas/nuvens.'):n+translated(' cenas: reduza período/área (limite 1000).')));return;}
     c.cenas=n;var proj=ee.Projection(c.crs).atScale(c.escala);
     var col=raw.map(function(im){
      im=ee.Image(im);
      var preparada=s2?prepararSentinel(im,c):prepararLandsat(im,c);
      var img=ee.Image(preparada).select(c.bandas);
      return img.updateMask(img.mask().reduce(ee.Reducer.min()));
     });
     var count=col.select(c.bandas[0]).count();
     var img=col.median().setDefaultProjection(proj).updateMask(count.gte(c.minObs)).clip(area);
     resultado.setValue(translated('Calculando contraste da imagem de referência…'));
     img.select(['BLUE','GREEN','RED','NIR']).reduceRegion({reducer:ee.Reducer.percentile([2,98]),geometry:area,crs:c.crs,scale:Math.max(90,c.escala),maxPixels:300000,bestEffort:true,tileScale:4}).evaluate(function(st,err3){
      if(id!==versao)return;
      if(err3||!st||st.RED_p2===null||st.RED_p2===undefined){resultado.setValue(translated('Sem dados válidos ou erro: ')+(err3||translated('reveja filtros.')));return;}
      imagemAtual={imagem:img,area:area,config:c,stats:st};
      mostrarFundo();mostrarPontos();
      infoImagem.setValue(c.sensor+' | '+n+translated(' cenas | ')+a.area.toFixed(1)+' km²\n'+c.bandas.join(', ')+' | '+c.escala+' m | '+c.crs);
      resultado.setValue(translated('Imagem pronta. Escolha o método; no supervisionado, crie classes e marque pontos.'));
     });
    });
   });
  }
  var camadaFundo=null;
  function mostrarFundo(){
   if(!imagemAtual)return;var p=imagemAtual,bs=fundo.getValue()==='Cor natural'?['RED','GREEN','BLUE']:['NIR','RED','GREEN'];
   var mins=bs.map(function(b){return p.stats[b+'_p2'];}),maxs=bs.map(function(b,i){return Math.max(p.stats[b+'_p98'],mins[i]+0.0001);});
   if(camadaFundo)mapa.layers().remove(camadaFundo);
   camadaFundo=ui.Map.Layer(p.imagem,{bands:bs,min:mins,max:maxs},translated('Imagem de referência'),true);
   mapa.layers().insert(0,camadaFundo);
  }

  var metodoPainel=secao(translated('3. Método'));
  var metodo=localizedSelect({items:['Não supervisionada — K-means','Não supervisionada — K automático','Supervisionada — Random Forest'],value:'Não supervisionada — K-means',onChange:function(){mudarModelo();atualizarModo();}});
  metodoPainel.add(metodo);
  var naoSup=ui.Panel(),sup=ui.Panel();metodoPainel.add(naoSup);metodoPainel.add(sup);
  var kCampo=ui.Textbox({value:'15',onChange:mudarModelo}),kMin=ui.Textbox({value:'2',onChange:mudarModelo}),kMax=ui.Textbox({value:'15',onChange:mudarModelo});
  var nPixels=ui.Textbox({value:'5000',onChange:mudarModelo});
  naoSup.add(texto(translated('K fixo (2–30)')));naoSup.add(kCampo);naoSup.add(texto(translated('K automático: mínimo / máximo (2–30)')));naoSup.add(kMin);naoSup.add(kMax);
  naoSup.add(texto(translated('Pixels para treinar os agrupamentos (500–20000)')));naoSup.add(nPixels);
  naoSup.add(texto(translated('K automático escolhe o número de grupos pelo critério Calinski-Harabasz, dentro da faixa. Cada grupo representa semelhança espectral; não significa automaticamente água, vegetação ou minério.')));
  var arvores=localizedSelect({items:['100','200','300'],value:'100',onChange:mudarModelo});sup.add(texto(translated('Árvores do Random Forest')));sup.add(arvores);
  var validacao=localizedSelect({items:['Estratificada por classe','Sem validação — 100% treino','Blocos espaciais ~70/30','Treino/validação definidos nos pontos'],value:'Estratificada por classe',onChange:function(){mudarModelo();atualizarDivisaoUI();}});
  sup.add(validacao);
  sup.add(texto(translated('Sem validação: usa 100% dos pixels válidos no treino e não calcula acurácia, matriz ou F1.')));
  var painelBloco=ui.Panel(),painelPercentuais=ui.Panel();sup.add(painelPercentuais);sup.add(painelBloco);
  var opcoesPercentuais=['10','20','30','40','50','60','65','70','75','80','85','90','95'];
  var percentualPadrao=localizedSelect({items:opcoesPercentuais,value:'70'});
  painelPercentuais.add(texto(translated('Treino (%) padrão para novas classes')));painelPercentuais.add(percentualPadrao);
  painelPercentuais.add(ui.Button(translated('Aplicar percentual acima a todas as classes'),function(){
   classes.forEach(function(c){c.treinoPct=Number(percentualPadrao.getValue());});importVersao++;mudarModelo();atualizarPercentuais();
  }));
  painelPercentuais.add(texto(translated('Ajuste cada classe abaixo. Divisão aleatória reprodutível por pixel único: mínimo 3 pixels de treino e 1 de validação. Com menos de 4 pixels válidos, o treino é bloqueado e a classe é indicada. Percentuais reais podem mudar com arredondamento/mínimos.')));
  painelPercentuais.add(texto(translated('Esta opção NÃO separa espacialmente pontos vizinhos. Para avaliar generalização espacial, use a alternativa por blocos; ela não garante percentuais nem presença de todas as classes na validação.')));
  var listaPercentuais=ui.Panel();painelPercentuais.add(listaPercentuais);
  var bloco=ui.Textbox({value:'1000',onChange:mudarModelo});painelBloco.add(texto(translated('Lado do bloco espacial em metros (≥3 pixels)')));painelBloco.add(bloco);
  painelBloco.add(texto(translated('Por blocos: ~70/30 global, sem percentual por classe. Distribua cada classe por vários blocos. As bordas ainda podem ter autocorrelação.')));
  function atualizarDivisaoUI(){
   painelPercentuais.style().set('shown',validacao.getValue()==='Estratificada por classe');
   painelBloco.style().set('shown',validacao.getValue()==='Blocos espaciais ~70/30');
  }
  function atualizarPercentuais(){
   listaPercentuais.clear();
   if(!classes.length)listaPercentuais.add(texto(translated('Crie ou importe classes na seção 4.')));
   classes.forEach(function(c){
    if(c.treinoPct===undefined)c.treinoPct=Number(percentualPadrao.getValue());
    var campo=localizedSelect({items:opcoesPercentuais,value:String(c.treinoPct),onChange:function(v){c.treinoPct=Number(v);importVersao++;mudarModelo();}});
    listaPercentuais.add(ui.Panel([texto(c.id+' — '+c.nome+translated(' | treino (%)')),campo],ui.Panel.Layout.flow('horizontal')));
   });
  }
  var seed=ui.Textbox({value:'123',onChange:mudarModelo});metodoPainel.add(texto(translated('Semente (repetibilidade da amostragem e RF/K-means)')));metodoPainel.add(seed);
  metodoPainel.add(texto(translated('Cascade K automático não expõe semente própria; a semente acima controla sua amostra de entrada.')));

  var classesPainel=secao(translated('4. Classes e amostras — supervisionada'));
  var criandoClasse=true;
  var estadoClasse=texto(translated('NOVA CLASSE · 1. Nome → 2. Cor → 3. Adicionar'));
  var nomeClasse=ui.Textbox({placeholder:translated('Ex.: Água, Floresta, Areia, Solo exposto')});
  var corClasse=ui.Textbox({value:'#2474ff',placeholder:'#RRGGBB'});
  var seletorClasse=localizedSelect({items:[],placeholder:translated('Selecione uma classe'),onChange:function(v){var c=classePorId(v);if(c){criandoClasse=false;nomeClasse.setValue(c.nome,false);definirCor(c.cor);atualizarModoClasse();}}});
  classesPainel.add(texto(translated('Até 20 classes, definidas por você. Códigos de 0 a 20. O código 65535 indica ausência de dados.')));
  classesPainel.add(ui.Button(translated('＋ Nova classe'),iniciarNovaClasse));
  classesPainel.add(texto(translated('Ou selecione uma classe existente para editar e coletar pontos:')));
  classesPainel.add(seletorClasse);classesPainel.add(estadoClasse);
  classesPainel.add(texto(translated('Nome da classe')));classesPainel.add(nomeClasse);
  // Seletor local HSV: imagens embutidas, sem processamento do servidor.
  var previaCor=ui.Label(translated('Cor escolhida'),{backgroundColor:'#2474ff',color:'#ffffff',padding:'10px',margin:'4px 0'});
  classesPainel.add(previaCor);
  var ajudaCorClasse=texto(translated('Escolha a cor e clique em Adicionar classe para criar.'));
  classesPainel.add(ajudaCorClasse);
  var editorCor=ui.Panel({style:{shown:false,backgroundColor:'#f5f7fa',padding:'10px',margin:'4px 0',border:'1px solid #dce1e8'}});
  var hsvRascunho={h:218,s:0.86,v:1},celulasCor=[];
  function hsvHex(h,s,v){
   h=((h%360)+360)%360;s=Math.max(0,Math.min(1,s));v=Math.max(0,Math.min(1,v));
   var c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c,rgb;
   if(h<60)rgb=[c,x,0];else if(h<120)rgb=[x,c,0];else if(h<180)rgb=[0,c,x];else if(h<240)rgb=[0,x,c];else if(h<300)rgb=[x,0,c];else rgb=[c,0,x];
   return rgb.map(function(t){return ('0'+Math.round((t+m)*255).toString(16)).slice(-2);}).join('');
  }
  function hexHsv(hex){
   var a=[0,2,4].map(function(i){return parseInt(hex.slice(i,i+2),16)/255;}),max=Math.max.apply(null,a),min=Math.min.apply(null,a),d=max-min,h=0;
   if(d){if(max===a[0])h=60*(((a[1]-a[2])/d)%6);else if(max===a[1])h=60*((a[2]-a[0])/d+2);else h=60*((a[0]-a[1])/d+4);}
   return {h:(h+360)%360,s:max?d/max:0,v:max};
  }
  function contrasteTexto(hex){var rgb=[0,2,4].map(function(i){return parseInt(hex.slice(i,i+2),16);});return .299*rgb[0]+.587*rgb[1]+.114*rgb[2]>145?'#17202a':'#ffffff';}
  function definirCor(hex){
   var cor=corValida(hex);corClasse.setValue('#'+cor,false);
   previaCor.style().set({backgroundColor:'#'+cor,color:contrasteTexto(cor)});previaCor.setValue(translated('Cor escolhida: #')+cor.toUpperCase());
   editorCor.style().set('shown',false);
  }
  classesPainel.add(ui.Button({label:translated('Escolher cor…'),onClick:function(){
   hsvRascunho=hexHsv(corValida(corClasse.getValue()));
   anteriorCor.style().set('backgroundColor',corClasse.getValue());
   editorCor.style().set('shown',true);atualizarEditorCor();
  },style:{stretch:'horizontal',margin:'4px 0'}}));
  classesPainel.add(editorCor);
  editorCor.add(ui.Label(translated('SELECIONAR COR'),{fontWeight:'bold',fontSize:'11px',color:'#526172',margin:'0 0 8px 0'}));
  editorCor.add(texto(translated('Clique no degradê. Ajuste o brilho e, se quiser, refine o tom e a saturação.')));
  // Imagens embutidas: o fundo interno do ui.Button encobre backgroundColor.
  // imageUrl substitui o botão de texto por uma imagem, sem chamadas ao servidor.
  function imagemAmostraCor(hex,selecionada){
   var svg='<svg xmlns="http://www.w3.org/2000/svg" width="17" height="18" viewBox="0 0 17 18">'+
    '<rect width="17" height="18" fill="#'+hex+'"/>'+
    (selecionada?'<circle cx="8.5" cy="9" r="4" fill="none" stroke="white" stroke-width="2"/><circle cx="8.5" cy="9" r="5.5" fill="none" stroke="black" stroke-width="1"/>':'')+'</svg>';
   return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  }
  var gradeCor=ui.Panel({style:{margin:'4px 0',padding:'0'}});editorCor.add(gradeCor);
  for(var lin=0;lin<9;lin++){
   var row=ui.Panel({layout:ui.Panel.Layout.flow('horizontal'),style:{margin:'0',padding:'0'}});
   for(var col=0;col<18;col++)(function(l,c){
    var h=c*20,sat=1-l/8;
    var btn=ui.Button({label:'#'+hsvHex(h,sat,1),imageUrl:imagemAmostraCor(hsvHex(h,sat,1),false),onClick:function(){hsvRascunho.h=h;hsvRascunho.s=sat;atualizarEditorCor();},style:{width:'17px',height:'18px',margin:'0',padding:'0',border:'0px',fontSize:'9px',backgroundColor:'#'+hsvHex(h,sat,1)}});
    celulasCor.push({botao:btn,h:h,s:sat});row.add(btn);
   })(lin,col);
   gradeCor.add(row);
  }
  var brilhoCor=ui.Slider({min:0,max:100,value:100,step:1,onChange:function(v){hsvRascunho.v=v/100;atualizarEditorCor();},style:{stretch:'horizontal',margin:'0'}});
  var tomCor=ui.Slider({min:0,max:359,value:218,step:1,onChange:function(v){hsvRascunho.h=v;atualizarEditorCor();},style:{stretch:'horizontal',margin:'0'}});
  var saturacaoCor=ui.Slider({min:0,max:100,value:86,step:1,onChange:function(v){hsvRascunho.s=v/100;atualizarEditorCor();},style:{stretch:'horizontal',margin:'0'}});
  editorCor.add(texto(translated('Brilho · preto ↔ claro')));editorCor.add(brilhoCor);
  var detalhesCor=ui.Panel({style:{shown:false}});detalhesCor.add(texto(translated('Tom (0–359°)')));detalhesCor.add(tomCor);detalhesCor.add(texto(translated('Saturação · cinza ↔ cor viva')));detalhesCor.add(saturacaoCor);
  editorCor.add(ui.Checkbox({label:translated('Ajuste fino'),value:false,onChange:function(v){detalhesCor.style().set('shown',v);}}));editorCor.add(detalhesCor);
  var anteriorCor=ui.Label(translated('Anterior'),{backgroundColor:'#2474ff',color:'#ffffff',padding:'12px',margin:'4px 2px',width:'125px',textAlign:'center'});
  var novaCor=ui.Label(translated('Nova'),{backgroundColor:'#2474ff',color:'#ffffff',padding:'12px',margin:'4px 2px',width:'125px',textAlign:'center'});
  editorCor.add(ui.Panel([anteriorCor,novaCor],ui.Panel.Layout.flow('horizontal')));
  function atualizarEditorCor(){
   var hex=hsvHex(hsvRascunho.h,hsvRascunho.s,hsvRascunho.v);
   brilhoCor.setValue(Math.round(hsvRascunho.v*100),false);tomCor.setValue(Math.round(hsvRascunho.h)%360,false);saturacaoCor.setValue(Math.round(hsvRascunho.s*100),false);
   novaCor.setValue(translated('Nova · #')+hex.toUpperCase());novaCor.style().set({backgroundColor:'#'+hex,color:contrasteTexto(hex)});
   anteriorCor.style().set('color',contrasteTexto(corValida(corClasse.getValue())));
   celulasCor.forEach(function(c){var v=hsvHex(c.h,c.s,hsvRascunho.v),sel=Math.round(hsvRascunho.h/20)%18===c.h/20&&Math.round((1-hsvRascunho.s)*8)===(1-c.s)*8;
   c.botao.setImageUrl(imagemAmostraCor(v,sel));c.botao.setLabel('#'+v.toUpperCase());});
  }
  editorCor.add(ui.Panel([
   ui.Button({label:translated('Usar cor'),onClick:function(){aplicarCorClasse(hsvHex(hsvRascunho.h,hsvRascunho.s,hsvRascunho.v));},style:{fontWeight:'bold',color:'#1765c1'}}),
   ui.Button(translated('Cancelar'),function(){editorCor.style().set('shown',false);})
  ],ui.Panel.Layout.flow('horizontal')));
  var hexPanel=ui.Panel({style:{shown:false}});hexPanel.add(corClasse);
  classesPainel.add(ui.Checkbox({label:translated('Digitar hexadecimal (opcional)'),value:false,onChange:function(v){hexPanel.style().set('shown',v);}}));classesPainel.add(hexPanel);
  corClasse.onChange(function(v){try{aplicarCorClasse(v);}catch(e){resultado.setValue(e.message);}});
  definirCor(corPadraoClasse(0));
  // Confirmação explícita do seletor: salva na classe, não somente na prévia.
  // definirCor permanece sem efeitos na classe ao navegar entre classes.
  function aplicarCorClasse(hex){
   var cor=corValida(hex),c=classePorId(seletorClasse.getValue());
   definirCor(cor);
   if(!criandoClasse&&c&&c.cor!==cor){
    c.cor=cor;importVersao++;mudarModelo();mostrarPontos();
    resultado.setValue(translated('Cor salva para ')+c.nome+translated('. Clique em Classificar para atualizar o resultado.'));
   }
  }
  function atualizarModoClasse(){
   estadoClasse.setValue(criandoClasse?translated('NOVA CLASSE · 1. Nome → 2. Cor → 3. Adicionar'):translated('EDITANDO · ')+nomeClasse.getValue());
   ajudaCorClasse.setValue(criandoClasse?translated('Escolha a cor e clique em Adicionar classe para criar.'):translated('Usar cor salva nesta classe. Para mudar o nome, clique em Salvar nome.'));
   if(botaoAdicionarClasse)botaoAdicionarClasse.style().set('shown',criandoClasse);
   if(botaoSalvarClasse)botaoSalvarClasse.style().set('shown',!criandoClasse);
   if(botaoExcluirClasse)botaoExcluirClasse.style().set('shown',!criandoClasse);
  }
  function iniciarNovaClasse(){
   criandoClasse=true;
   if(coletar)coletar.setValue(false,false);
   seletorClasse.setValue(null,false);
   nomeClasse.setValue('',false);
   definirCor(corPadraoClasse(proximoIdClasse()));
   atualizarModoClasse();
  }
  function classePorId(id){
   if(id===null || id===undefined || id==='')return null;
   return classes.filter(function(c){return c.id===Number(id);})[0];
  }
  function proximoIdClasse(){
   var id=0;
   while(classePorId(id))id++;
   return id;
  }
  function corPadraoClasse(id){return id===0?'595959':CORES[id-1];}
  function corValida(v){var x=String(v).trim().replace(/^#/,'');if(!/^[0-9a-fA-F]{6}$/.test(x))throw new Error(translated('Cor: use seis dígitos hexadecimais, como #2474ff.'));return x.toLowerCase();}
  function atualizarClasses(escolhida){
   seletorClasse.items().reset(classes.map(function(c){return {label:c.id+' — '+c.nome,value:String(c.id)};}));
   if(classes.length)seletorClasse.setValue(String(escolhida==null?classes[0].id:escolhida),true);else iniciarNovaClasse();
   mostrarPontos();atualizarPercentuais();
  }
  var botaoAdicionarClasse=ui.Button(translated('Adicionar classe'),function(){
   if(!criandoClasse)return;
   try{var nome=nomeClasse.getValue().trim(),cor=corValida(corClasse.getValue());if(!nome||nome.length>60)throw new Error(translated('Nome: 1 a 60 caracteres.'));
    if(classes.some(function(c){return c.nome.toLowerCase()===nome.toLowerCase();}))throw new Error(translated('Já existe uma classe com esse nome.'));
    if(classes.length>=20)throw new Error(translated('Limite de 20 classes.'));
    var id=proximoIdClasse();
    classes.push({id:id,nome:nome,cor:cor,treinoPct:Number(percentualPadrao.getValue())});importVersao++;mudarModelo();atualizarClasses(id);
   }catch(e){resultado.setValue(e.message);}
  });
  var botaoSalvarClasse=ui.Button(translated('Salvar nome'),function(){
   if(criandoClasse)return;
   try{var c=classePorId(seletorClasse.getValue()),nome=nomeClasse.getValue().trim(),cor=corValida(corClasse.getValue());
    if(!c)throw new Error(translated('Selecione uma classe.'));if(!nome||nome.length>60)throw new Error(translated('Nome: 1 a 60 caracteres.'));
    if(classes.some(function(x){return x.id!==c.id&&x.nome.toLowerCase()===nome.toLowerCase();}))throw new Error(translated('Nome já utilizado.'));
    c.nome=nome;c.cor=cor;importVersao++;mudarModelo();atualizarClasses(c.id);
   }catch(e){resultado.setValue(e.message);}
  });
  var botaoExcluirClasse=ui.Button(translated('Excluir classe sem amostras'),function(){
   if(criandoClasse)return;
   var selected=classePorId(seletorClasse.getValue());if(!selected)return;
   var id=selected.id;if(amostras.some(function(p){return p.classe===id;})){resultado.setValue(translated('Remova primeiro os pontos dessa classe.'));return;}
   classes=classes.filter(function(c){return c.id!==id;});importVersao++;mudarModelo();atualizarClasses();
  });
  classesPainel.add(botaoAdicionarClasse);
  classesPainel.add(botaoSalvarClasse);
  classesPainel.add(botaoExcluirClasse);
  atualizarModoClasse();
  var papel=localizedSelect({items:['treino','validacao'],value:'treino'});
  classesPainel.add(texto(translated('Papel dos próximos pontos (usado somente na validação manual)')));classesPainel.add(papel);
  var coletar=ui.Checkbox({label:translated('Marcar pontos no mapa (desmarque para navegar)'),value:false,onChange:function(v){dt.stop();if(v&&!classePorId(seletorClasse.getValue())){coletar.setValue(false,false);resultado.setValue(translated('Crie e selecione uma classe primeiro.'));}else resultado.setValue(v?translated('Clique em locais representativos e homogêneos.'):translated('Coleta pausada.'));}});
  classesPainel.add(coletar);
  mapa.onClick(function(pos){
   if(!coletar.getValue())return;var c=classePorId(seletorClasse.getValue());
   if(!c)return;if(!imagemAtual){resultado.setValue(translated('Prepare as imagens antes de coletar.'));return;}
   if(amostras.length>=3000){resultado.setValue(translated('Limite de 3000 pontos.'));return;}
   amostras.push({id:proximoPonto++,lon:pos.lon,lat:pos.lat,classe:c.id,papel:papel.getValue()});importVersao++;invalidarModelo();mostrarPontos();
   resultado.setValue(translated('Ponto adicionado: ')+c.nome+translated('. A validade do pixel será verificada ao classificar.'));
  });
  var contagens=texto(translated('Nenhuma amostra.'));classesPainel.add(contagens);
  classesPainel.add(ui.Button(translated('Desfazer último ponto'),function(){amostras.pop();importVersao++;mudarModelo();mostrarPontos();}));
  var confirmarLimpeza=ui.Checkbox(translated('Confirmo remover todos os pontos da classe selecionada'),false);
  classesPainel.add(confirmarLimpeza);classesPainel.add(ui.Button(translated('Remover pontos da classe'),function(){
   if(!confirmarLimpeza.getValue()){resultado.setValue(translated('Marque a confirmação de remoção dos pontos.'));return;}
   var selected=classePorId(seletorClasse.getValue());if(!selected)return;
   var id=selected.id;amostras=amostras.filter(function(p){return p.classe!==id;});confirmarLimpeza.setValue(false,false);importVersao++;mudarModelo();mostrarPontos();
  }));
  function pontosFC(lista){return ee.FeatureCollection(lista.map(function(p){var c=classePorId(p.classe);return ee.Feature(ee.Geometry.Point([p.lon,p.lat]),{class:p.classe,name:c?c.nome:translated('Classe ')+p.classe,color:c?c.cor:CORES[0],train_pct:c?c.treinoPct:70,role:p.papel,sample_id:p.id});}));}
  function mostrarPontos(){
   if(camadaPontos){mapa.layers().remove(camadaPontos);camadaPontos=null;}
   if(amostras.length){
    var pts=pontosFC(amostras).map(function(f){return f.set('style',{color:f.get('color'),pointSize:5,width:1});});
    camadaPontos=ui.Map.Layer(pts.style({styleProperty:'style'}),{},translated('Amostras de referência'),true);mapa.layers().add(camadaPontos);
   }
   if(contagens)contagens.setValue(amostras.length+translated(' ponto(s) na sessão\n')+classes.map(function(c){return c.id+' '+c.nome+': '+amostras.filter(function(p){return p.classe===c.id;}).length;}).join('\n'));
  }
  var importarPainel=ui.Panel({style:{shown:false}});
  classesPainel.add(ui.Checkbox({label:translated('Importar amostras de pontos'),value:false,onChange:function(v){importarPainel.style().set('shown',v);}}));classesPainel.add(importarPainel);
  importarPainel.add(texto(translated('GeoJSON WGS84 de PONTOS. Campo class: código inteiro de 0 a 20. Campos opcionais: name, color (#RRGGBB), role (treino/validacao). IDs novos criam classes. IDs existentes mantêm nome/cor atuais. Não aceita polígonos de treinamento nesta versão.')));
  var jsonPontos=ui.Textbox({placeholder:translated('Cole o GeoJSON dos pontos'),style:{stretch:'horizontal'}});
  importarPainel.add(jsonPontos);
  function interpretarAmostras(obj,campo){
   if(!obj||obj.type!=='FeatureCollection'||!Array.isArray(obj.features)||!obj.features.length)throw new Error(translated('Use FeatureCollection não vazia de pontos.'));
   if(obj.features.length>3000)throw new Error(translated('Máximo de 3000 pontos por sessão.'));
   if(obj.crs&&(!obj.crs.properties||!/(4326|CRS84)$/i.test(obj.crs.properties.name||'')))throw new Error(translated('Reexporte para WGS84 / EPSG:4326.'));
   var defs={},lista=obj.features.map(function(f,i){
    var g=f.geometry,pr=f.properties||{};
    if(!g||g.type!=='Point'||!Array.isArray(g.coordinates))throw new Error(translated('Feição ')+(i+1)+translated(': somente Point é aceito.'));
    var p=g.coordinates;if(typeof p[0]!=='number'||typeof p[1]!=='number'||!isFinite(p[0])||!isFinite(p[1])||p[0]<-180||p[0]>180||p[1]<-80||p[1]>84)throw new Error(translated('Coordenadas inválidas na feição ')+(i+1)+'.');
    var v=pr[campo];if(v===null||v===undefined||String(v).trim()==='')throw new Error(translated('Campo ')+campo+translated(' ausente na feição ')+(i+1)+'.');
    var id=inteiro(v,0,20,translated('Código de classe'));
    var role=pr.role===undefined?'treino':String(pr.role).toLowerCase();if(['treino','validacao'].indexOf(role)<0)throw new Error(translated('role deve ser treino ou validacao.'));
    var nome=pr.name?String(pr.name).trim():translated('Classe ')+id;if(!nome||nome.length>60)throw new Error(translated('Nome de classe inválido.'));
    var cor=pr.color?corValida(pr.color):corPadraoClasse(id);
    if(defs[id]&&(defs[id].nome!==nome||defs[id].cor!==cor))throw new Error(translated('Nome/cor inconsistentes para a classe ')+id+'.');
    var pct=pr.train_pct===undefined||pr.train_pct===null?70:Number(pr.train_pct);
    if(opcoesPercentuais.indexOf(String(pct))<0)throw new Error(translated('train_pct inválido na classe ')+id+'.');
    if(defs[id]&&defs[id].treinoPct!==pct)throw new Error(translated('Percentuais inconsistentes na classe ')+id+'.');
    defs[id]={id:id,nome:nome,cor:cor,treinoPct:pct};
    return {lon:p[0],lat:p[1],classe:id,papel:role};
   });
   return {pontos:lista,classes:Object.keys(defs).map(function(k){return defs[k];})};
  }
  function adicionarImportadas(obj,campo){
   var v=interpretarAmostras(obj,campo);if(amostras.length+v.pontos.length>3000)throw new Error(translated('A soma das amostras excede 3000.'));
   var novas=v.classes.filter(function(c){return !classePorId(c.id);});
   if(classes.length+novas.length>20)throw new Error(translated('Limite de 20 classes.'));
   novas.forEach(function(c){classes.push(c);});classes.sort(function(a,b){return a.id-b.id;});
   v.pontos.forEach(function(p){p.id=proximoPonto++;amostras.push(p);});importVersao++;invalidarModelo();atualizarClasses();
   resultado.setValue(v.pontos.length+translated(' pontos importados. Confira classes, cores e posição.'));
  }
  var campoClasse=ui.Textbox({value:'class',placeholder:translated('Campo com o código da classe')});importarPainel.add(texto(translated('Nome do campo de classe')));importarPainel.add(campoClasse);
  importarPainel.add(ui.Button(translated('Importar pontos GeoJSON'),function(){try{var t=jsonPontos.getValue().trim().replace(/^\uFEFF/,'');if(t.length>2000000)throw new Error(translated('Texto muito grande; use Asset.'));adicionarImportadas(JSON.parse(t),campoClasse.getValue().trim());}catch(e){resultado.setValue(e.message);}}));
  var assetPontos=ui.Textbox({placeholder:translated('projects/seu-projeto/assets/pontos'),style:{stretch:'horizontal'}});importarPainel.add(assetPontos);
  importarPainel.add(ui.Button(translated('Importar pontos do Asset'),function(){
   var caminho=assetPontos.getValue().trim(),campo=campoClasse.getValue().trim();
   if(!/^(projects\/[^/]+\/assets\/|users\/[^/]+\/).+/.test(caminho)||!campo){resultado.setValue(translated('Informe ID de Asset e campo de classe.'));return;}
   var req=++importVersao;resultado.setValue(translated('Carregando até 3000 pontos do Asset…'));
   ee.FeatureCollection(caminho).limit(3001).map(function(f){return ee.Feature(f.geometry().transform('EPSG:4326',1),f.toDictionary([campo,'name','color','role','train_pct']));}).evaluate(function(obj,err){
    if(req!==importVersao)return;if(err){resultado.setValue(translated('Erro no Asset: ')+err);return;}
    try{adicionarImportadas(obj,campo);}catch(e){resultado.setValue(e.message);}
   });
  }));
  importarPainel.add(texto(translated('No App publicado, Assets precisam de permissão para o App. Para SHP local, exporte para GeoJSON ou envie como Asset.')));
  classesPainel.add(texto(translated('Salve as amostras em GeoJSON antes de fechar a página. Elas não são persistidas automaticamente.')));

  function atualizarModo(){var rf=metodo.getValue().indexOf('Supervisionada')===0;naoSup.style().set('shown',!rf);sup.style().set('shown',rf);classesPainel.style().set('shown',rf);if(!rf)coletar.setValue(false,false);}
  var executarPainel=secao(translated('5. Classificar e avaliar'));
  executarPainel.add(ui.Button({label:translated('Executar classificação'),onClick:classificar,style:{stretch:'horizontal',fontWeight:'bold'}}));
  var opacidade=ui.Slider({min:0,max:1,value:0.8,step:0.1,style:{stretch:'horizontal'},onChange:function(v){if(camadaResultado)camadaResultado.setOpacity(v);}});
  executarPainel.add(texto(translated('Opacidade do resultado')));executarPainel.add(opacidade);executarPainel.add(legenda);
  var relatorio=ui.Panel();executarPainel.add(relatorio);
  function configuracaoModelo(){
   var c={metodo:metodo.getValue(),seed:inteiro(seed.getValue(),0,2147483646,translated('Semente'))};
   c.rf=c.metodo.indexOf('Supervisionada')===0;
   if(c.rf){
    if(classes.length<2)throw new Error(translated('Crie pelo menos duas classes.'));if(amostras.length<6)throw new Error(translated('Colete mais amostras para treinar e validar.'));
    c.arvores=Number(arvores.getValue());c.validacao=validacao.getValue();c.bloco=c.validacao==='Blocos espaciais ~70/30'?inteiro(bloco.getValue(),Math.ceil(3*imagemAtual.config.escala),50000,translated('Bloco espacial')):1000;
    c.classes=classes.map(function(x){return {id:x.id,nome:x.nome,cor:x.cor,treinoPct:x.treinoPct===undefined?70:x.treinoPct};});
   }else{
    c.nPixels=inteiro(nPixels.getValue(),500,20000,translated('Pixels de treino'));c.auto=c.metodo.indexOf('automático')>=0;
    c.k=c.auto?0:inteiro(kCampo.getValue(),2,30,'K');c.kMin=c.auto?inteiro(kMin.getValue(),2,30,translated('K mínimo')):c.k;
    c.kMax=c.auto?inteiro(kMax.getValue(),2,30,translated('K máximo')):c.k;if(c.kMin>c.kMax)throw new Error(translated('K mínimo não pode superar o máximo.'));
   }
   return c;
  }
  function classificar(){
   if(!imagemAtual){resultado.setValue(translated('Prepare as imagens primeiro.'));return;}
   var c;try{c=configuracaoModelo();}catch(e){resultado.setValue(e.message);return;}
   coletar.setValue(false,false);invalidarModelo();var id=modeloVersao,p=imagemAtual;
   if(c.rf)supervisionada(p,c,id);else agrupar(p,c,id);
  }
  function apresentar(p,c,img,leg,id){
   if(id!==modeloVersao)return;
   var ids=leg.map(function(x){return x.id;}),display=img.remap(ids,ids.map(function(x,i){return i;}));
   camadaResultado=ui.Map.Layer(display,{min:0,max:Math.max(1,leg.length-1),palette:leg.map(function(x){return x.cor;})},translated(c.metodo),true,opacidade.getValue());
   mapa.layers().add(camadaResultado);mostrarPontos();
   legenda.clear();leg.forEach(function(x){legenda.add(ui.Label(x.id+' — '+x.nome,{color:'#'+x.cor,fontWeight:'bold'}));});
   produtoAtual={imagem:img.toUint16().rename('class'),area:p.area,config:p.config,modelo:c,legenda:leg,validacao:null,metricas:null,amostras:c.rf?pontosFC(amostras):null};
   resultado.setValue(translated('Classificação pronta. Use a opacidade para comparar com a imagem de referência.'));
  }
  function agrupar(p,c,id){
   resultado.setValue(translated('Amostrando pixels e treinando agrupamentos…'));
   var treino=p.imagem.sample({region:p.area,projection:ee.Projection(p.config.crs).atScale(p.config.escala),scale:p.config.escala,numPixels:c.nPixels,seed:c.seed,dropNulls:true,tileScale:4,geometries:false});
   treino.size().evaluate(function(n,err){
    if(id!==modeloVersao)return;if(err||n<c.kMax*5){resultado.setValue(err?translated('Erro na amostragem: ')+err:translated('Amostra válida pequena (')+n+translated('). Amplie a área, reduza K ou reveja filtros.'));return;}
    c.pixelsTreino=n;
    var clusterer=c.auto?ee.Clusterer.wekaCascadeKMeans({minClusters:c.kMin,maxClusters:c.kMax,restarts:5,manual:false,init:true,distanceFunction:'Euclidean',maxIterations:100}):ee.Clusterer.wekaKMeans({nClusters:c.k,init:1,distanceFunction:'Euclidean',maxIterations:100,seed:c.seed});
    var model=clusterer.train({features:treino,inputProperties:p.config.bandas});
    var treinoPred=treino.cluster(model,'cluster');
    treinoPred.aggregate_histogram('cluster').evaluate(function(hist,erro){
     if(id!==modeloVersao)return;if(erro){resultado.setValue(translated('Erro no agrupamento: ')+erro+translated('. Reduza amostra/K/período.'));return;}
     var ids=Object.keys(hist).map(Number).sort(function(a,b){return a-b;});
     if(!ids.length){resultado.setValue(translated('Nenhum grupo obtido.'));return;}
     c.kObtido=ids.length;
     var leg=ids.map(function(x){return {id:x+1,nome:translated('Grupo ')+(x+1),cor:corGrupo(x)};});
     apresentar(p,c,p.imagem.cluster(model).add(1).clip(p.area),leg,id);
     relatorio.add(texto(n+translated(' pixels de treino | ')+ids.length+translated(' grupos na amostra.\nIDs/cor são identificadores, não uma classificação temática. Não há acurácia sem referência independente.')));
    });
   });
  }
  function corGrupo(i){
   // 30 cores determinísticas. Os IDs ainda podem trocar de significado entre execuções.
   if(i<CORES.length)return CORES[i];
   var n=((i+1)*2654435761)>>>0;return ('000000'+(n&0xffffff).toString(16)).slice(-6);
  }
  // Verificação local da pequena tabela de pixels: conflitos não são resolvidos arbitrariamente.
  function conferirPixels(rows,manual){
   var seen={},duplicados=0;
   rows.forEach(function(r){var key=String(r[0]);if(seen[key]){
    if(seen[key][1]!==r[1])throw new Error(translated('Duas classes no mesmo pixel. Remova pontos conflitantes ou diminua o pixel.'));
    if(manual&&seen[key][2]!==r[2])throw new Error(translated('Mesmo pixel em treino e validação manual. Remova a duplicação.'));
    duplicados++;
   }else seen[key]=r;});return {duplicados:duplicados,unicos:Object.keys(seen).length};
  }
  function quantidadeTreino(n,pct){
   if(n<4)return null;
   return Math.max(3,Math.min(n-1,Math.round(n*pct/100)));
  }
  function hashDivisao(textoHash){
   var h=2166136261;
   for(var i=0;i<textoHash.length;i++){
    h^=textoHash.charCodeAt(i);h=(h+(h<<1)+(h<<4)+(h<<7)+(h<<8)+(h<<24))>>>0;
   }
   return h;
  }
  function dividirPorClasse(rows,defs,semente){
   var grupos={},vistos={},train=[],test=[],resumo=[],faltam=[];
   defs.forEach(function(c){grupos[c.id]=[];});
   rows.forEach(function(r){var key=String(r[0]);if(!vistos[key]){vistos[key]=true;if(grupos[r[1]])grupos[r[1]].push(key);}});
   defs.forEach(function(c){
    var xs=grupos[c.id],pct=c.treinoPct===undefined?70:c.treinoPct,n=quantidadeTreino(xs.length,pct);
    if(n===null){faltam.push(c.nome+' ('+xs.length+translated(' pixels válidos)'));return;}
    xs.sort(); // ordem estável antes de embaralhar: importar em outra ordem não muda o resultado.
    var estado=hashDivisao(semente+'|'+c.id)||1;
    for(var k=xs.length-1;k>0;k--){
     estado^=estado<<13;estado^=estado>>>17;estado^=estado<<5;
     var j=Math.floor((estado>>>0)/4294967296*(k+1)),tmp=xs[k];xs[k]=xs[j];xs[j]=tmp;
    }
    train=train.concat(xs.slice(0,n));test=test.concat(xs.slice(n));
    resumo.push({id:c.id,nome:c.nome,percentualPedido:pct,validos:xs.length,treino:n,validacao:xs.length-n,percentualEfetivo:100*n/xs.length});
   });
   if(faltam.length)throw new Error(translated('A divisão por classe exige ≥4 pixels únicos válidos (3 treino + 1 validação). Colete mais pontos: ')+faltam.join(', ')+'.');
   return {treino:train,validacao:test,resumo:resumo};
  }
  function supervisionada(p,c,id){
   resultado.setValue(translated('Extraindo pixels das amostras e verificando duplicações…'));
   var proj=ee.Projection(p.config.crs).atScale(p.config.escala);
   var fc=pontosFC(amostras),dentro=fc.filterBounds(p.area),ids=c.classes.map(function(x){return x.id;});
   var coordenadas=ee.Image.pixelCoordinates(proj);
   var tabela=p.imagem.addBands(coordenadas).sampleRegions({collection:dentro,properties:['class','role','sample_id'],projection:proj,scale:p.config.escala,tileScale:4,geometries:true}).map(function(f){
    // Os valores de pixelCoordinates podem ser Float (ex.: 246928.5).
    // Formatar com %d exige Long: converter explicitamente após floor().
    var x=f.getNumber('x'),y=f.getNumber('y');
    var chave=x.floor().toLong().format('%d').cat('_').cat(y.floor().toLong().format('%d'));
    var bx=x.multiply(p.config.escala).divide(c.bloco).floor().toLong();
    var by=y.multiply(p.config.escala).divide(c.bloco).floor().toLong();
    var b=bx.format('%d').cat('_').cat(by.format('%d'));
    return f.set({pixel_id:chave,block_id:b,label:ee.List(ids).indexOf(f.get('class')),_row:ee.List([chave,f.get('class'),f.get('role'),b])});
   });
   ee.Dictionary({total:fc.size(),dentro:dentro.size(),rows:tabela.aggregate_array('_row')}).evaluate(function(v,err){
    if(id!==modeloVersao)return;if(err){resultado.setValue(translated('Erro ao extrair amostras: ')+err);return;}
    var check;try{check=conferirPixels(v.rows,c.validacao==='Treino/validação definidos nos pontos');}catch(e){resultado.setValue(e.message);return;}
    var unicos=tabela.distinct(['pixel_id']),treino,teste;
    if(c.validacao==='Sem validação — 100% treino'){
     treino=unicos;teste=unicos.limit(0);
    }else if(c.validacao==='Estratificada por classe'){
     var divisao;try{divisao=dividirPorClasse(v.rows,c.classes,c.seed);}catch(e){resultado.setValue(e.message);return;}
     treino=unicos.filter(ee.Filter.inList('pixel_id',divisao.treino));
     teste=unicos.filter(ee.Filter.inList('pixel_id',divisao.validacao));
     c.divisaoPorClasse=divisao.resumo;
    }else if(c.validacao==='Blocos espaciais ~70/30'){
     var blocos=unicos.distinct(['block_id']).select(['block_id']).randomColumn('rand',c.seed,'uniform',['block_id']);
     var unidos=ee.FeatureCollection(ee.Join.saveFirst('_bloco').apply(unicos,blocos,ee.Filter.equals({leftField:'block_id',rightField:'block_id'}))).map(function(f){return f.set('rand',ee.Feature(f.get('_bloco')).get('rand'));});
     treino=unidos.filter(ee.Filter.lt('rand',0.7));teste=unidos.filter(ee.Filter.gte('rand',0.7));
    }else{treino=unicos.filter(ee.Filter.eq('role','treino'));teste=unicos.filter(ee.Filter.eq('role','validacao'));}
    ee.Dictionary({treino:treino.aggregate_histogram('class'),teste:teste.aggregate_histogram('class'),nTreino:treino.size(),nTeste:teste.size(),blocos:unicos.aggregate_count_distinct('block_id')}).evaluate(function(h,err2){
     if(id!==modeloVersao)return;if(err2){resultado.setValue(translated('Erro na divisão: ')+err2);return;}
     var faltam=c.classes.filter(function(x){return (h.treino[String(x.id)]||0)<3;});
     if(faltam.length){resultado.setValue(translated('Treino precisa de ≥3 pixels por classe. Insuficientes: ')+faltam.map(function(x){return x.nome;}).join(', ')+translated('. Colete pontos em mais blocos, ajuste a divisão ou remova classes vazias.'));return;}
     c.nTreino=h.nTreino;c.nValidacao=h.nTeste;c.nBlocos=h.blocos;
     var model=ee.Classifier.smileRandomForest({numberOfTrees:c.arvores,minLeafPopulation:1,bagFraction:0.5,seed:c.seed}).train({features:treino,classProperty:'label',inputProperties:p.config.bandas});
     var predicted=teste.classify(model,'previsto');
     var ncls=c.classes.length,ordem=ee.List.sequence(0,ncls-1),cm=predicted.errorMatrix('label','previsto',ordem);
     // explain força o treino antes de afirmar que o resultado está pronto.
     var consulta={importance:model.explain().get('importance')};if(h.nTeste>0)consulta.matriz=cm.array();
     ee.Dictionary(consulta).evaluate(function(ev,err3){
      if(id!==modeloVersao)return;if(err3){resultado.setValue(translated('Erro ao treinar/validar: ')+err3);return;}
      var img=p.imagem.classify(model).remap(ids.map(function(x,i){return i;}),ids).clip(p.area);
      apresentar(p,c,img,c.classes,id);
      relatorio.add(texto(translated('Pontos: ')+v.total+translated(' | fora da área: ')+(v.total-v.dentro)+translated(' | sem pixel válido: ')+(v.dentro-v.rows.length)+translated(' | duplicados removidos: ')+check.duplicados));
      relatorio.add(texto(translated('Pixels únicos: ')+check.unicos+translated(' | treino: ')+h.nTreino+translated(' | validação: ')+h.nTeste+translated(' | blocos ocupados: ')+h.blocos));
      relatorio.add(texto(translated('Divisão: ')+translated(c.validacao)));
      c.classes.forEach(function(x){
       var tr=h.treino[String(x.id)]||0,va=h.teste[String(x.id)]||0,total=tr+va;
       relatorio.add(texto(x.id+' '+x.nome+': '+total+translated(' pixels válidos | treino ')+tr+' ('+(total?100*tr/total:0).toFixed(1)+translated('%) | validação ')+va+(c.validacao==='Estratificada por classe'?translated(' | solicitado ')+x.treinoPct+'%':'')));
      });
      relatorio.add(texto(translated('O mínimo de 3 pixels é apenas uma proteção técnica. Colete dezenas de amostras representativas por classe, distribuídas na área. O modelo exibido usa somente o conjunto de treino.')));
      if(h.nTeste>0){
       var semTeste=c.classes.filter(function(x){return (h.teste[String(x.id)]||0)<=0;});
       if(semTeste.length)relatorio.add(texto(translated('VALIDAÇÃO INCOMPLETA: faltam referências de ')+semTeste.map(function(x){return x.nome;}).join(', ')+translated('. As métricas abaixo não avaliam todas as classes.')));
       var met=metricasMatriz(ev.matriz);
       relatorio.add(texto(translated('Acurácia na amostra de validação: ')+(met.acuracia*100).toFixed(1)+'%'+(semTeste.length?translated(' (parcial)'):'')));
       relatorio.add(texto(translated('Matriz: linhas = referência, colunas = previsão. Ordem: ')+ids.join(', ')+'\n'+ev.matriz.map(function(r){return r.join(' | ');}).join('\n')));
       met.classes.forEach(function(m,i){relatorio.add(texto(c.classes[i].nome+translated(' — precisão ')+fmt(m.precisao)+translated(' | revocação ')+fmt(m.revocacao)+' | F1 '+fmt(m.f1)));});
       produtoAtual.validacao=predicted.map(function(f){return ee.Feature(f.geometry(),{class:f.get('class'),predicted_class:ee.List(ids).get(f.getNumber('previsto')),pixel_id:f.get('pixel_id'),block_id:f.get('block_id')});});
       produtoAtual.metricas=met;
      }else relatorio.add(texto(c.validacao==='Sem validação — 100% treino'?translated('SEM VALIDAÇÃO (opção escolhida): todos os pixels válidos foram usados no treino. Acurácia, matriz e F1 não foram calculados.'):translated('SEM VALIDAÇÃO: nenhum ponto reservado. O mapa não tem estimativa independente de desempenho. Distribua referências por mais blocos ou use validação manual.')));
      var imp=ev.importance||{},total=Object.keys(imp).reduce(function(a,k){return a+imp[k];},0);
      relatorio.add(texto(translated('Importância interna RF (não causal):\n')+Object.keys(imp).sort(function(a,b){return imp[b]-imp[a];}).map(function(k){return k+': '+(total?100*imp[k]/total:0).toFixed(1)+'%';}).join('\n')));
      relatorio.add(texto(translated('Validação não é acurácia de área corrigida por desenho amostral. Pontos interpretados na própria imagem têm incerteza de referência.')));
     });
    });
   });
  }
  function fmt(n){return n===null?translated('n/d'):n.toFixed(3);}
  function metricasMatriz(a){
   var n=a.length,total=0,diag=0,rows=[],cols=[];
   for(var i=0;i<n;i++){rows[i]=0;cols[i]=0;for(var j=0;j<n;j++){rows[i]+=a[i][j];cols[i]+=a[j][i];}total+=rows[i];diag+=a[i][i];}
   return {acuracia:total?diag/total:null,classes:rows.map(function(r,i){var tp=a[i][i];return {precisao:cols[i]?tp/cols[i]:null,revocacao:r?tp/r:null,f1:(r+cols[i])?2*tp/(r+cols[i]):null};})};
  }

  var saidas=secao('6. Downloads');
  saidas.add(texto(translated('GeoTIFF UInt16 com códigos de classe. 0 é uma classe válida. A opção Drive grava NoData=65535 no TIFF. O TIFF bruto pode vir com 0 marcado como NoData. Grave uma cópia com gdal_translate -a_nodata 65535 entrada.tif saida.tif antes de abrir no SIG. Baixe a legenda CSV para associar nomes/cores. Para áreas grandes, use blocos e una os rasters no GIS.')));
  saidas.add(ui.Button({label:translated('Preparar GeoTIFF / blocos'),onClick:prepararDownload,style:{stretch:'horizontal'}}));
  saidas.add(ui.Button(translated('Baixar legenda CSV'),function(){
   if(!produtoAtual){resultado.setValue(translated('Classifique primeiro.'));return;}
   tabelaDownload(ee.FeatureCollection(produtoAtual.legenda.map(function(c){return ee.Feature(null,{class:c.id,name:c.nome,color:'#'+c.cor,nodata:CLASS_NODATA});})),'CSV','Geoapps_legenda');
  }));
  saidas.add(ui.Button(translated('Salvar amostras GeoJSON (antes de sair)'),function(){
   if(!amostras.length){resultado.setValue(translated('Nenhuma amostra para salvar.'));return;}
   tabelaDownload(pontosFC(amostras),'GeoJSON','Geoapps_amostras',true);
  }));
  saidas.add(ui.Button(translated('Baixar pontos de validação CSV'),function(){
   if(!produtoAtual||!produtoAtual.validacao){resultado.setValue(translated('Não há pontos de validação calculados.'));return;}
   tabelaDownload(produtoAtual.validacao,'CSV','Geoapps_validacao');
  }));
  saidas.add(ui.Button(translated('Baixar parâmetros CSV'),function(){
   if(!produtoAtual){resultado.setValue(translated('Classifique primeiro.'));return;}
   var p=produtoAtual;
   tabelaDownload(ee.FeatureCollection([ee.Feature(null,{imagens:JSON.stringify(p.config),modelo:JSON.stringify(p.modelo),legenda:JSON.stringify(p.legenda),metricas:JSON.stringify(p.metricas),nodata:CLASS_NODATA,versao_app:'0.1.0-dev.2'})]),'CSV','Geoapps_parametros');
  }));
  saidas.add(downloads);
  function tabelaDownload(fc,formato,nome,amostra){
   var id=modeloVersao,im=importVersao;
   resultado.setValue(translated('Preparando tabela…'));
   fc.getDownloadURL(formato,null,nome,function(url,err){
    if(amostra?im!==importVersao:id!==modeloVersao)return;
    if(err||!url){resultado.setValue(translated('Erro no download: ')+(err||translated('sem URL')));return;}
    downloads.add(ui.Label({value:translated('BAIXAR ')+nome,targetUrl:url,style:{color:'#1565c0'}}));resultado.setValue(translated('Link da tabela pronto.'));
   });
  }
  function grade(w,h,lado){
   var out=[];for(var y=0;y<h;y+=lado)for(var x=0;x<w;x+=lado)out.push({x:x,y:y,w:Math.min(lado,w-x),h:Math.min(lado,h-y)});return out;
  }
  function prepararDownload(){
   if(!produtoAtual){resultado.setValue(translated('Classifique primeiro.'));return;}
   var p=produtoAtual,c=p.config,id=modeloVersao,req=++downloadVersao;downloads.clear();resultado.setValue(translated('Preparando grade…'));
   p.area.bounds(10,ee.Projection(c.crs)).coordinates().evaluate(function(coords,err){
    if(id!==modeloVersao||req!==downloadVersao)return;if(err){resultado.setValue(translated('Erro na grade: ')+err);return;}
    var xs=coords[0].map(function(v){return v[0];}),ys=coords[0].map(function(v){return v[1];});
    var xmin=Math.floor(Math.min.apply(null,xs)/c.escala)*c.escala,ymax=Math.ceil(Math.max.apply(null,ys)/c.escala)*c.escala;
    var w=Math.ceil((Math.max.apply(null,xs)-xmin)/c.escala),h=Math.ceil((ymax-Math.min.apply(null,ys))/c.escala);
    var unico=w<=9500&&h<=9500&&w*h*2<24000000,lado=3000;
    var total=unico?1:Math.ceil(w/lado)*Math.ceil(h/lado);
    if(total>400){resultado.setValue(total+translated(' blocos: reduza área ou aumente o pixel e reclassifique. Limite interativo de 400 blocos.'));return;}
    var tiles=unico?[{x:0,y:0,w:w,h:h}]:grade(w,h,lado);
    var img=p.imagem.toUint16().unmask(CLASS_NODATA,false).toUint16();
    downloads.add(texto(total+translated(' arquivo(s), ')+c.escala+' m, '+c.crs+translated('. Clique para gerar cada link. Blocos fora do polígono podem conter somente 65535.')));
    var rawPanels=[];
    downloads.add(ui.Checkbox({
     label:translated('Links brutos para correção local com GDAL'),value:false,
     onChange:function(visible){rawPanels.forEach(function(panel){panel.style().set('shown',visible);});}
    }));
    tiles.forEach(function(t,i){
     var grid={name:'Geoapps_classes_'+(i+1),crs:c.crs,crs_transform:[c.escala,0,xmin+t.x*c.escala,0,-c.escala,ymax-t.y*c.escala],dimensions:[t.w,t.h],format:'GEO_TIFF',filePerBand:false};
     var linha=ui.Panel(),links=ui.Panel(),botao=ui.Button(translated('Gerar link bruto ')+(i+1)+'/'+total);
     addNoDataExport(linha,img,grid);
     var rawPanel=ui.Panel({style:{shown:false}});
     rawPanel.add(botao);rawPanel.add(links);rawPanels.push(rawPanel);
     linha.add(rawPanel);downloads.add(linha);
     botao.onClick(function(){
      if(id!==modeloVersao||req!==downloadVersao)return;
      botao.setDisabled(true);botao.setLabel(translated('Gerando…'));
      img.getDownloadURL(grid,function(url,erro){
       if(id!==modeloVersao||req!==downloadVersao)return;botao.setDisabled(false);botao.setLabel(translated('Regenerar ')+(i+1));
       if(erro||!url){resultado.setValue(translated('Erro no GeoTIFF ')+(i+1)+': '+(erro||translated('sem URL'))+translated('. Tente área/período menor.'));return;}
       links.clear();
       links.add(ui.Label({value:translated('BAIXAR TIFF BRUTO ')+(i+1),targetUrl:url,style:{color:'#1565c0',fontWeight:'bold'}}));
      });
     });
    });
    resultado.setValue(translated('Grade pronta. Escolha a exportação com NoData ou os links brutos para GDAL.'));
   });
  }
  resultado.style().set({position:'bottom-center',backgroundColor:'#ffffff',padding:'8px',fontSize:'12px',width:'400px'});mapa.add(resultado);
  painel.add(texto(translated('Ivan Pereira Marques · Geoapps\nFontes: USGS Landsat Collection 2 e Copernicus Sentinel-2 SR.\nA classificação depende das bandas, datas e referências escolhidas.')));
  atualizarModo();atualizarDivisaoUI();atualizarPercentuais();
  resultado.setValue(translated('Comece com Usar coordenadas (exemplo Ubatuba) e Preparar imagens. Depois escolha o método.'));
  /* DOCUMENTAÇÃO
  https://developers.google.com/earth-engine/guides/clustering
  https://developers.google.com/earth-engine/apidocs/ee-clusterer-wekakmeans
  https://developers.google.com/earth-engine/apidocs/ee-clusterer-wekacascadekmeans
  https://developers.google.com/earth-engine/apidocs/ee-classifier-smilerandomforest
  https://developers.google.com/earth-engine/apidocs/ee-featurecollection-randomcolumn
  https://developers.google.com/earth-engine/apidocs/ee-image-sampleregions
  https://developers.google.com/earth-engine/apidocs/ee-image-getdownloadurl
  https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LC08_C02_T1_L2
  https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LC09_C02_T1_L2
  https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S2_SR_HARMONIZED
  */
}

startApp("en");
