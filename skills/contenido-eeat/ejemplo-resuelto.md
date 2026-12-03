# Ejemplo resuelto · Flujo B con el alimento senior de PataClub

> **Ejemplo didáctico.** Basado en una salida real de IA (Claude Sonnet, 3 dic 2026) siguiendo [SKILL.md](SKILL.md) con las [reglas comunes](../../reglas/reglas-comunes.md) completas, recortada y adaptada: la transición y las enfermedades, que la IA señaló en su revisión, se pasaron al borrador para mostrar las marcas. Las decisiones del paso 4 son un ejemplo de cómo las escribiría una estudiante. Producto y sitio ficticios.
> La salida completa está en [informes/ejemplo-contenido-r4-activa.md](../../informes/ejemplo-contenido-r4-activa.md).

## Insumos

- Audiencia: personas con un perro de 7 años o más que están por comprarle alimento.
- Pregunta: «¿Qué debe comprobar una persona para saber si el alimento para perros senior le sirve a su perro?»
- Objetivo: ayudar a decidir antes de comprar el Alimento Senior Pollo y Arroz de PataClub.
- Hechos y fuentes: [fuentes.md](../../evidencia/pataclub-alimento-senior/fuentes.md) y [texto-visible.md](../../evidencia/pataclub-alimento-senior/texto-visible.md).

## 1 · Borrador (IA)

**Antes de comprar el Alimento Senior Pollo y Arroz, comprueba esto**

1. **Edad y tamaño.** Es para perros de 7 años o más, de razas pequeñas y medianas, hasta 25 kg [E1][E3]. La página también dice que es apto «para todos los perros mayores» [E5]: eso choca con el límite de tamaño. Guíate por la especificación.
2. **Ingredientes y análisis.** Pollo deshidratado, arroz, avena, pulpa de remolacha, aceite de pescado, glucosamina y condroitina; proteína mín. 24 %, grasa mín. 10 %, 3.450 kcal/kg [E3].
3. **Articulaciones.** La página dice que la glucosamina y la condroitina ayudan a mantener articulaciones sanas [E2]. [PENDIENTE: cantidad de cada una y fuente del beneficio; lo confirma el fabricante] [EXPERTO: si ese beneficio es relevante para tu perro; veterinario]
4. **Salud de tu perro.** Si tiene alguna enfermedad (por ejemplo, renal) o alergias, consulta antes de cambiar su alimento. [EXPERTO: compatibilidad con enfermedades; veterinario]
5. **Cómo hacer el cambio.** La página no explica cómo pasar del alimento anterior a este. [EXPERTO: pauta de transición; veterinario]
6. **Ración.** De 85 g (5 kg) a 285 g (25 kg) al día, en dos comidas [E4].
7. **«Recomendado por veterinarios».** Lo dice la página [E1], sin nombrar a nadie. [PENDIENTE: qué veterinarios y dónde consta; lo confirma PataClub]

## 2 · Tabla de afirmaciones (IA)

| Afirmación | Respaldo [E#] o marca |
|---|---|
| Para perros de 7 años o más | [E1][E3] |
| Razas pequeñas y medianas, hasta 25 kg | [E1][E3] |
| «Apto para todos los perros mayores» choca con el límite | [E5] vs. [E3] |
| Ingredientes y análisis | [E3] |
| Glucosamina y condroitina ayudan a las articulaciones | [E2] + [PENDIENTE: cantidad y fuente] + [EXPERTO] |
| Consultar si hay enfermedad o alergia | [EXPERTO: veterinario] |
| Pauta de transición | [EXPERTO: veterinario] |
| Ración de 85 a 285 g al día | [E4] |
| Recomendado por veterinarios | [E1] como texto de la página + [PENDIENTE: quién y dónde] |

## 3 · Revisión crítica (IA como Revisor, una vez)

1. **Contradicción:** la FAQ [E5] dice «todos los perros mayores»; la ficha [E1][E3] limita a 7+ años y hasta 25 kg. El borrador la señala, pero no sabe cuál es la correcta.
2. **Autoridad sin respaldo:** «Recomendado por veterinarios» [E1] no tiene nombre ni fuente. Mencionarlo, aun marcado, le da peso.
3. **Promesa de salud:** el beneficio articular [E2] no trae cantidades ni estudio.
4. **Falta lo esencial para «¿le sirve a mi perro?»:** transición, enfermedades, si es alimento completo y balanceado. Nada de eso está en la evidencia.
5. **Fuente única:** todo sale de la página del vendedor; no hay ficha del fabricante.

## 4 · Mis decisiones (Estudiante)

| Objeción | Acepto / rechazo | Por qué |
|---|---|---|
| 1 | Acepto | Pediré a PataClub que corrija la FAQ; mientras, publico solo el límite de la ficha. |
| 2 | Acepto | Quito «Recomendado por veterinarios» de la pieza hasta tener la fuente. |
| 3 | Acepto | Dejo la frase como «según la página» y mantengo la marca. |
| 4 | Acepto | Añado una línea final: «consulta con tu veterinario antes de cambiar el alimento». |
| 5 | Rechazo | Para esta pieza basta la página; la ficha del fabricante la pido para la próxima versión. |

## Evidencia

[fuentes.md](../../evidencia/pataclub-alimento-senior/fuentes.md): E1–E5 (texto visible).
