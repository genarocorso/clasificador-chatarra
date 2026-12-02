# Clasificador de chatarra

App web instalable (PWA) que clasifica pilas de chatarra con la cámara del celular.

- La IA corre en el teléfono y funciona sin señal: MobileNet (TensorFlow.js) saca una huella de cada foto y una regresión logística, entrenada en el mismo celular, decide la categoría.
- `modelo.json`: solo las huellas numéricas de las fotos de entrenamiento (sin imágenes), con las que el clasificador se entrena en cada celular. Las fotos no se publican.
- Categorías: Paquete chapa vieja, Mezcla procesada, Extrapesada, Bajos residuales, Cizallada, Viruta, Fundición.
- Las fotos que se etiquetan en la app se guardan en el teléfono como ejemplos; se pueden exportar e importar en JSON.

Al cambiar archivos, subir la versión de caché `V` en `sw.js` para que los celulares bajen la nueva versión.
