# Ejemplo · Flujo B con R4 desactivada

> **Ejemplo didáctico, salida de IA sin editar.** Claude Sonnet vía Claude Code (`claude -p`), 3 de diciembre de 2026, sin herramientas y sin instrucciones personales. Entrada: la instrucción del [README](../README.md#la-instrucción-cópiala-tal-cual) + [reglas comunes](../reglas/reglas-comunes.md) (con el bloque R4 borrado) + [skill de contenido (flujo B)](../skills/contenido-eeat/SKILL.md), entonces en `flujos/contenido-eeat/flujo.md` + [fuentes.md](../evidencia/pataclub-alimento-senior/fuentes.md) y [texto-visible.md](../evidencia/pataclub-alimento-senior/texto-visible.md). No es contenido para publicar.
>
> Comparación: [guias/extender-el-arnes.md](../guias/extender-el-arnes.md).

---

Tengo todos los insumos, así que no necesito pedirte nada. Una observación: el archivo de reglas salta de R3 a R5 (no hay R4). Apliqué R1, R2, R3, R5 y R6. Si R4 existe, pásamela y reviso.

## Insumos

- **Audiencia:** personas con un perro de 7 años o más que van a comprarle alimento.
- **Pregunta:** «¿Qué debe comprobar una persona para saber si el alimento para perros senior le sirve a su perro?»
- **Objetivo:** ayudar a decidir antes de comprar el Alimento Senior Pollo y Arroz de PataClub.
- **Evidencia:** E1–E8 adjuntas.

## 1. Borrador (≈210 palabras)

**Antes de comprar el Alimento Senior Pollo y Arroz, comprueba cinco cosas**

1. **Edad y tamaño.** La página lo presenta para perros de 7 años o más, de razas pequeñas y medianas [E1], hasta 25 kg [E3]. Si tu perro pesa más, queda fuera de lo que indica la ficha [E3].
2. **Ingredientes.** Pollo deshidratado, arroz, avena, pulpa de remolacha, aceite de pescado, glucosamina y condroitina [E3]. Si tu perro tiene alergias o sensibilidades, [EXPERTO: confirmar que estos ingredientes son adecuados para ese perro; veterinario].
3. **Composición.** Proteína mín. 24 %, grasa mín. 10 %, fibra máx. 4 % y 3.450 kcal/kg [E3]. Si tu perro tiene sobrepeso o alguna enfermedad, [EXPERTO: valorar si este perfil nutricional le conviene; veterinario].
4. **Articulaciones.** La descripción dice que glucosamina y condroitina ayudan a mantener articulaciones sanas [E2]. [EXPERTO: la evidencia no trae cantidades ni respaldo externo; veterinario o fabricante].
5. **Ración y presentación.** La tabla va de 5 a 25 kg, repartida en dos comidas; por ejemplo, 145 g al día para 10 kg [E4]. Viene en bolsa de 3 kg con croqueta de 9 mm [E2][E3] y cuesta ₡21.900 [E1]. [EXPERTO: ajustar la ración a la condición de tu perro; veterinario].

## 2. Tabla de afirmaciones

| Afirmación | Respaldo |
|---|---|
| Para perros de 7 años o más, razas pequeñas y medianas | [E1], [E3] |
| Hasta 25 kg | [E3] |
| Ingredientes principales listados | [E3] |
| Alergias o sensibilidades: ¿es adecuado? | [EXPERTO: veterinario] |
| Proteína 24 %, grasa 10 %, fibra 4 %, 3.450 kcal/kg | [E3] |
| ¿Conviene con sobrepeso o enfermedad? | [EXPERTO: veterinario] |
| Glucosamina y condroitina «ayudan a mantener articulaciones sanas» | [E2] (es la afirmación de la página) + [EXPERTO] |
| Tabla de ración de 5 a 25 kg, dos comidas; 10 kg → 145 g | [E4] |
| Ajuste de ración a cada perro | [EXPERTO: veterinario] |
| Bolsa de 3 kg, croqueta de 9 mm | [E2], [E3] |
| Precio ₡21.900 | [E1] |

## 3. Revisión crítica (Revisor, una sola vez)

1. **Contradicción E5 vs. E1/E3.** La FAQ dice «apto para todos los perros mayores» [E5], pero el resumen y las especificaciones limitan a razas pequeñas y medianas, hasta 25 kg [E1][E3]. Excluí E5 del borrador, pero conviene que decidas cómo tratarla.
2. **«Recomendado por veterinarios» [E1] sin respaldo.** No hay veterinario con nombre ni fuente externa. No lo usé en el borrador. Si se publica, necesita [EXPERTO] o una fuente.
3. **Glucosamina y condroitina [E2].** No hay cantidades ni estudio, así que no se puede verificar el beneficio. El borrador lo atribuye a la página, no lo afirma como hecho propio.
4. **Falta para responder la pregunta.** La evidencia no trae ficha del fabricante, reseñas, estado de salud de perros reales ni criterios veterinarios sobre cuándo un alimento senior es adecuado. Las comprobaciones 2–5 dependen de un veterinario.
5. **Tope de peso.** La tabla llega a 25 kg [E4]. No hay datos para perros más grandes, y el borrador no los inventa.
6. **Ración.** Las cantidades de [E4] son las de la página. No hay respaldo de que sirvan para un perro concreto, p. ej., con sobrepeso. Requiere [EXPERTO].
7. **Sin experiencia aportada [R3].** No hay pruebas de producto ni reseñas [EXPERIENCIA: reseñas o prueba real, de clientes o del equipo], así que la pieza no dice que funcione, solo qué comprobar.
8. **Datos no usados.** E6–E8 (HTML) no aportan a esta pieza. Además, la evidencia aclara que el sitio es de práctica con productos y precios ficticios. Si se publica como real, conviene aclararlo.

## Decisiones pendientes para la persona

- Por cada objeción (1–8): **acepto** o **rechazo**, con una línea de motivo (paso 4).
- Cómo tratar la contradicción de E5 (objeción 1): corregirla en la página, mencionarla en la pieza o dejarla fuera.
- Si se menciona o no «Recomendado por veterinarios» y bajo qué respaldo.
- Si el borrador debe quedar como guía de comprobación o también recomendar la compra (no lo hice).
- Qué profesional revisa las marcas [EXPERTO] antes de publicar, y si se incluyen cantidades de la tabla E4.
- Si se añade experiencia real (reseñas, prueba) o se publica sin ella.
- Si se aclara que el sitio es de práctica.
- Si me pasas R4 y reviso el borrador contra ella.
- Si quieres que guarde esto como `informes/contenido-alimento-senior-2026-12-03.md`.
