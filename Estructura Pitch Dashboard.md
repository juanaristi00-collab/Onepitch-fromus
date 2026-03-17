# FROMUS
**Infraestructura de datos para dominar la contratación estatal.**

---

## 1. El Problema: Fricción Operativa y Capital Muerto
Las empresas privadas evitan licitar con el Estado porque el costo de análisis es altísimo y el riesgo de error es del 100%.
* **El dolor real:** Analizar un pliego toma entre 4 y 6 horas manuales.
* **El cuello de botella:** Las analistas transcriben fichas técnicas a mano (hasta 110 ítems por proceso).
* **El riesgo fatal:** Fallar por un centavo en el precio techo o no cumplir un índice financiero exacto (ej. Liquidez < 1.5) significa el rechazo automático y no subsanable de la oferta.

> **💡 Idea Gráfica:** > Un contraste visual fuerte. A la izquierda, un collage de PDFs escaneados, densos y con texto ilegible (el caos actual). A la derecha, un reloj en rojo marcando "6 horas perdidas".

---

## 2. La Solución: Validación Determinista en 15 Segundos
No somos un ChatGPT para abogados. Somos un motor de ejecución matemática y legal.
* **Extracción Inteligente:** Usamos OCR (GPT-4o Vision) para leer RUPs (Registro Único de Proponentes) y anexos en formato imagen.
* **Validación Dura:** Cruzamos los 7 índices financieros exigidos por el Estado directamente contra los datos de la empresa.
* **Automatización del dolor:** Convertimos fichas técnicas en fotos a archivos Excel editables, listos para cotizar.

> **💡 Idea Gráfica:** > Diagrama de flujo horizontal minimalista:
> `[Icono PDF Pliego + RUP]` ➔ `[Caja negra: Motor Fromus (OCR + Math)]` ➔ `[Panel de 3 Semáforos: 🟢 Índices Financieros | 🟢 Experiencia | 🔴 Precio Techo]`

---

## 3. El Mercado: El Comprador Más Grande del Mundo
Construimos el peaje tecnológico obligatorio para acceder al mayor flujo de caja disponible.
* **TAM (Global):** $13 Trillones de dólares anuales (12-15% del PIB mundial).
* **SAM (Latinoamérica):** $500 Mil millones de dólares anuales transados en compras públicas.

> **💡 Idea Gráfica:** > Tipografía gigante en el centro de la página. Un gráfico de anillos muy limpio tipo terminal de Bloomberg, resaltando el número **$500B USD LATAM** en color de acento (azul eléctrico o verde).

---

## 4. Tracción y Validación: Construido sobre Operación Real
Validamos nuestra arquitectura con analistas líderes del sector real (15+ años de experiencia), no con teorías.
* **Pivot técnico:** Eliminamos la IA generativa de la redacción de propuestas (alto riesgo de rechazo) para enfocarnos en OCR y validación matemática.
* **Pipeline conectado:** Integración directa con el API de Socrata (SECOP II) usando arquitectura ELT (Extract, Load, Transform).

> **💡 Idea Gráfica:** > Un "Antes y Después" muy claro. 
> *Arriba:* Captura real de un pliego de Sabaneta en formato imagen (sucio). 
> *Abajo:* Esa misma tabla limpia y estructurada en la interfaz de Fromus, lista para exportar a Excel. 

---

## 5. Modelo de Negocio: B2B SaaS
Software empresarial puro. Sin horas de consultoría. Costo marginal cercano a cero.
* Suscripción recurrente mensual/anual.
* Escalabilidad basada en volumen de licitaciones analizadas y perfiles de empresa gestionados.
* Capturamos valor abriéndole un grifo de facturación masiva al sector privado.

> **💡 Idea Gráfica:** > Tres cajas de "Pricing Tiers" simples y sin bordes. Diseño que recuerde a la página de precios de Stripe.

---

## 6. Equipo Ejecutor
* **Miguel (CEO):** Derecho (EAFIT). Lógica jurídica del Estado, arquitectura de producto y visión B2B.
* **Juan Pablo (COO/CTO):** Ingeniería Administrativa (UPB). Automatización corporativa, análisis de datos y pipeline técnico.
* **Tomás (CMO):** Administración de Empresas. Motor de crecimiento, distribución B2B y traducción del mensaje técnico a ventas.