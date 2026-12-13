TAREA 04 (HT-04) - VISION ARTIFICIAL E IA EN DISPOSITIVOS DE BAJO CONSUMO
=========================================================================
Proyecto: EcoSort AI | PIAD-528

QUE HACE
--------
Procesa una imagen de papel con OpenCV, recibe el AREA en cm2 (ingresada a mano, NO detectada
automaticamente), estima el peso en gramos con un modelo TensorFlow Lite y escribe el resultado
sobre la imagen (imagenes/resultado.jpg).
Alcance: modelo con DATOS SIMULADOS de papel de 80 g/m2; no es una balanza certificada.

DEPENDENCIAS
------------
Python 3.11 o 3.12 y los paquetes de ../requirements.txt (tensorflow, numpy, pandas, matplotlib,
scikit-learn, opencv-python, ipykernel).

COMO EJECUTAR (Visual Studio Code)
----------------------------------
1. Ejecuta antes la Tarea 01 para que exista ../Tarea01/peso_papel.keras
   (si no existe, el notebook entrena un modelo con datos simulados y lo declara).
2. Copia tu foto propia de papel limpio (sin datos personales) a esta carpeta como mi_papel.jpg.
3. Abre Tarea04.ipynb, elige el kernel .venv y pulsa "Ejecutar todo".
4. Cambia AREA_CM2 en la celda del Paso 06 por el area real de tu hoja (A4 = 623.7 cm2).
5. Guarda con Ctrl + S (el notebook debe quedar con las celdas ejecutadas).

ARCHIVOS QUE SE GENERAN
-----------------------
peso_papel.keras, peso_papel.tflite, comparacion_keras_tflite.csv
imagenes/: original.jpg, redimensionada.jpg, gris.jpg, resultado.jpg, esquema_arquitectura.png

ENTREGA (ZIP: APELLIDO_NOMBRE_PIAD528_HT04.zip)
-----------------------------------------------
Tarea04.ipynb (ejecutado), peso_papel.keras, peso_papel.tflite, imagenes/, Informe_HT04.pdf, README.txt
Si trabajaste en Colab, incluye el enlace con permiso de lectura.

FUENTES Y DECLARACIONES
-----------------------
Documentacion oficial de OpenCV, TensorFlow y TensorFlow Lite.
Datos simulados: peso = area x 0,008 g/cm2 (semilla fija).
Apoyo de IA: [declara aqui como usaste IA]
