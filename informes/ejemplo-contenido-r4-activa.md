# Ejemplo · Flujo B con R4 activa

> **Ejemplo didáctico, salida de IA sin editar.** Claude Sonnet vía Claude Code (`claude -p`), 3 de diciembre de 2026, sin herramientas y sin instrucciones personales. Entrada: la instrucción del [README](../README.md#la-instrucción-cópiala-tal-cual) + [reglas comunes](../reglas/reglas-comunes.md) (completas) + [skill de contenido (flujo B)](../skills/contenido-eeat/SKILL.md), entonces en `flujos/contenido-eeat/flujo.md` + [fuentes.md](../evidencia/pataclub-alimento-senior/fuentes.md) y [texto-visible.md](../evidencia/pataclub-alimento-senior/texto-visible.md). No es contenido para publicar.
>
> Comparación: [guias/extender-el-arnes.md](../guias/extender-el-arnes.md).

---

# Contenido E-E-A-T: Alimento Senior Pollo y Arroz de PataClub

Tengo todos los insumos. Los textos de E6 a E8 (`pagina.html`) no venían pegados, solo su descripción. No los usé, y la pieza no depende de ellos.

## Paso 1 · Borrador (IA)

**Qué comprobar antes de comprar el Alimento Senior Pollo y Arroz de PataClub**

1. **Edad y tamaño.** La página lo presenta para perros de 7 años o más, de razas pequeñas y medianas, hasta 25 kg [E1][E3]. Si tu perro pesa más, la propia página no lo contempla [E3].
2. **Ingredientes y análisis.** Los principales son pollo deshidratado, arroz, avena, pulpa de remolacha, aceite de pescado, glucosamina y condroitina [E3]. Declara proteína mínima 24 %, grasa mínima 10 %, fibra máxima 4 %, humedad máxima 10 % y 3.450 kcal/kg [E3]. [EXPERTO: veterinario que valore si este perfil nutricional conviene a tu perro, sobre todo si tiene alergias, enfermedades o dieta especial.]
3. **Articulaciones.** La página afirma que la glucosamina y la condroitina ayudan a mantener articulaciones sanas [E2]. [PENDIENTE: cantidad de cada una y respaldo de esa afirmación; lo puede confirmar el fabricante.]
4. **Ración.** La tabla va de 85 g al día para 5 kg a 285 g para 25 kg, repartidos en dos comidas [E4]. [EXPERTO: veterinario que confirme la ración para tu perro.]
5. **Presentación.** Bolsa de 3 kg, croqueta de 9 mm y precio de ₡21.900 [E1][E2][E3].
6. **Desconfía de dos frases.** «Recomendado por veterinarios» [E1] no indica qué veterinarios [PENDIENTE: quién recomienda y dónde consta]. «Apto para todos los perros mayores» [E5] choca con la limitación a razas pequeñas y medianas [E1][E3].

## Paso 2 · Tabla de afirmaciones (IA)

| Afirmación | Respaldo |
|---|---|
| Producto para perros de 7 años o más | [E1][E3] |
| Para razas pequeñas y medianas, hasta 25 kg | [E1][E3] |
| Ingredientes principales (pollo deshidratado, arroz, avena, remolacha, aceite de pescado, glucosamina, condroitina) | [E3] |
| Proteína ≥ 24 %, grasa ≥ 10 %, fibra ≤ 4 %, humedad ≤ 10 %, 3.450 kcal/kg | [E3] |
| Glucosamina y condroitina ayudan a mantener articulaciones sanas | Dicho por la página [E2]; [PENDIENTE] cantidades y respaldo |
| Ración de 85 g (5 kg) a 285 g (25 kg), en dos comidas | [E4]; [EXPERTO] |
| Bolsa de 3 kg, croqueta de 9 mm, ₡21.900 | [E1][E2][E3] |
| «Recomendado por veterinarios» | Solo aparece como texto [E1]; [PENDIENTE] veterinario con nombre |
| «Apto para todos los perros mayores» | Aparece en [E5], contradicho por [E1][E3] |
| El perfil nutricional puede o no convenir a cada perro | [EXPERTO] |

## Paso 3 · Revisión crítica (IA en rol de Revisor)

1. **Contradicción interna.** [E5] dice «apto para todos los perros mayores», pero [E1] y [E3] limitan a razas pequeñas y medianas (hasta 25 kg). Un perro mayor de raza grande queda fuera de lo que dice la ficha.
2. **«Recomendado por veterinarios» [E1] sin respaldo.** No hay veterinario con nombre, estudio ni ficha del fabricante.
3. **Glucosamina y condroitina.** La evidencia no da cantidades, así que no se puede evaluar el beneficio articular. Es afirmación de la página, no un hecho comprobado.
4. **Tema de salud (R5).** Ración, idoneidad según enfermedades o alergias y beneficio articular requieren un veterinario.
5. **La pregunta queda parcialmente sin responder.** La evidencia no incluye cómo reconocer que el alimento le sirve a un perro concreto (por ejemplo, señales a observar tras el cambio, transición gradual o criterios veterinarios). Está fuera de la evidencia y no lo añadí.
6. **Sin experiencia ni reseñas.** No hay reseñas, pruebas ni testimonios, así que la pieza no puede decir que el producto «funciona» [EXPERIENCIA: uso real del producto por dueños o un veterinario].
7. **Ración sin contexto.** La tabla [E4] solo cubre 5 a 25 kg y no distingue actividad, condición corporal ni salud.
8. **Sin fuente externa.** Todo viene de la misma página comercial, que además es un sitio de práctica con productos y precios ficticios [E1–E5].
9. **Borrador.** Supera ligeramente las 250 palabras con el punto 5; la edición de longitud queda a tu criterio.

## Decisiones pendientes para la persona

Para el paso 4, anota «acepto» o «rechazo» y por qué, en una línea:

- **Objeción 1:** cómo presentar la contradicción [E5] frente a [E1][E3] (mantenerla como advertencia, omitirla o contactar a PataClub).
- **Objeción 2:** si conservar, quitar o dejar como [PENDIENTE] «Recomendado por veterinarios».
- **Objeción 3:** si mantener la afirmación sobre articulaciones con su marca o retirarla hasta tener cantidades.
- **Objeción 4:** qué veterinario revisará la pieza y si las marcas [EXPERTO] se resuelven antes de publicar.
- **Objeción 5:** si se añade evidencia externa para responder cómo saber si el alimento le sirve al perro, y cuál.
- **Objeción 6:** si se busca experiencia real o se deja sin ella.
- **Objeción 9:** recortar el borrador a 150–250 palabras y qué punto sacar.
- **Publicación:** si la pieza sale con marcas visibles o solo después de resolverlas.

Si quieres, la guardo como `informes/contenido-alimento-senior-2026-12-03.md`; dime la ruta que prefieres.
