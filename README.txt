ECOSORT AI - PROYECTO PIAD-528 (version para Visual Studio Code)
=================================================================

CONTENIDO
---------
Tarea01/   tarea01.ipynb              Datos simulados + regresion lineal (genera peso_papel.csv y peso_papel.keras)
Tarea02/   exportacion.ipynb          Exporta peso_papel.keras a peso_papel.h5
           web/                       Pagina web (index.html, styles.css, app.js) + carpeta model/ (Teachable Machine)
           imagenes_prueba/           Tus 15 fotos de prueba
           iniciar_web.bat            Atajo para abrir la web en localhost (Windows)
Tarea03/   tarea03.ipynb              OpenCV + TensorFlow Lite (genera peso_papel.tflite e imagenes procesadas)
requirements.txt                      Librerias de Python


1) PREPARAR EL ENTORNO (una sola vez)
-------------------------------------
1. Instala Python 3.11 o 3.12 desde python.org (marca "Add Python to PATH").
2. Instala Visual Studio Code y las extensiones "Python" y "Jupyter" (Microsoft).
3. En VS Code: Archivo > Abrir carpeta > elige la carpeta EcoSort_AI.
4. Abre una terminal (Ctrl + ñ) y ejecuta:

     python -m venv .venv
     .venv\Scripts\activate
     pip install -r requirements.txt

   (Mac/Linux: source .venv/bin/activate)
5. Al abrir cada .ipynb, arriba a la derecha pulsa "Seleccionar kernel" > Python Environments > .venv


2) ORDEN DE TRABAJO
-------------------
TAREA 01
  - Abre Tarea01/tarea01.ipynb y ejecuta todo ("Ejecutar todo").
  - Se crean peso_papel.csv y peso_papel.keras en la carpeta Tarea01.
  - Guarda el notebook (Ctrl + S) con las celdas ejecutadas. Toma capturas de graficos, metricas y predicciones.
  - Completa con tus palabras la seccion de conclusiones.

TAREA 02
  a) Modelo de imagenes (Teachable Machine, en el navegador):
     - Clases: papel, plastico, carton (nombres exactos). 15 fotos o mas por clase para entrenar.
     - Preparar modelo > Exportar modelo > TensorFlow.js > Descargar. Copia los archivos a Tarea02/web/model/
       (lee Tarea02/web/model/LEEME.txt).
  b) Exportacion a .h5:
     - Abre Tarea02/exportacion.ipynb y ejecutalo (usa ../Tarea01/peso_papel.keras). Genera peso_papel.h5.
  c) Probar la web en localhost:
     - Doble clic en Tarea02/iniciar_web.bat   (o en terminal: cd Tarea02/web  y  python -m http.server 8000)
     - Abre http://localhost:8000 en Chrome. NO abras index.html con doble clic (file://).
     - Seccion 3: selecciona tus 15 fotos de prueba de una vez (papel_1.jpg, plastico_1.jpg, carton_1.jpg...).
     - Toma 2 capturas de la app y una de la tabla. No ocultes errores ni "Resultado incierto".
     - La camara es opcional; si tu PC no tiene, no la uses.

TAREA 03
  - Copia una foto propia de una hoja de papel a Tarea03/ con el nombre mi_papel.jpg.
  - Abre Tarea03/tarea03.ipynb y ejecuta todo. Escribe el area de tu hoja en cm2 cuando la pida
    (hoja A4 = 623.7 cm2). El area la ingresas tu: NO se detecta automaticamente.
  - Se generan peso_papel.tflite, papel_redimensionada.jpg, papel_gris.jpg y papel_salida.jpg.
  - Redacta con tus palabras TinyML, Edge vs Fog y los roles de Arduino Nano 33 BLE Sense y Raspberry Pi,
    y dibuja el esquema. Si no usaste hardware, escribe que es una PROPUESTA, no que se ejecuto.


3) ENTREGA
----------
- Informe_EcoSort.pdf: tus datos + por cada tarea 5 secciones (planteamiento, planificacion y recursos,
  operaciones y ejecucion, resultados y evidencias, verificacion y conclusiones) con tus capturas.
- README.txt (este archivo, ajustado): como ejecutar, dependencias y enlaces de Colab con permiso de lectura.
- Importante: la guia pide Google Colab para los notebooks. Antes de entregar, sube cada notebook a Colab,
  ejecutalo una vez y comparte el enlace (Compartir > Cualquier persona con el enlace > Lector).
  En Colab los archivos se suben con files.upload(); en esta version local ya estan en carpetas.
- Comprime todo como APELLIDO_NOMBRE_PIAD528.zip.
- Declara los datos simulados, las fuentes y el apoyo de IA. Debes poder explicar lo que hiciste.
- Usa fotos propias de residuos limpios. Verifica que todo se ejecute antes de entregar.
