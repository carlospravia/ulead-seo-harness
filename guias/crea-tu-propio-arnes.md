# Crea tu propio arnés · Tu copia, tus reglas

Este repositorio es una **plantilla**: sacas una copia a tu cuenta y la haces crecer con tu evidencia, tus reglas y tus skills. Todo desde el navegador, sin instalar nada.

```mermaid
flowchart LR
    A["Plantilla del curso"] -->|Use this template| B["Tu repositorio"]
    B --> C["Tu evidencia"]
    B --> D["Tus reglas"]
    B --> E["Tus skills"]
    C & D & E --> F["Tu chat de IA"]
```

## Paso a paso

1. **Crea tu cuenta gratuita** en [github.com](https://github.com).
2. **Saca tu copia.** En la página de este repositorio pulsa **«Use this template»** → **«Create a new repository»**, ponle un nombre y confirma ([GitHub Docs](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template)).
3. **Pon tu evidencia.** En la carpeta `evidencia/`, **«Add file»** → **«Upload files»**. Anota cada archivo en una lista numerada como la de [fuentes.md](../evidencia/pataclub-alimento-senior/fuentes.md): de ahí salen las citas `[E#]`.
4. **Ajusta una regla.** Abre [reglas/reglas-comunes.md](../reglas/reglas-comunes.md), pulsa el lápiz, añade una regla de tu marca y guarda con **«Commit changes…»**.
5. **Crea tu primera skill.** Sigue [crea tu propia skill](crea-tu-propia-skill.md).
6. **Úsalo en tu chat**, igual que en el [README](../README.md#-empieza-aquí-en-5-minutos): la instrucción, tus reglas, tu skill y tu evidencia.

## Que tu IA lo haga por ti

No necesitas aprender los botones de GitHub. Necesitas saber **pedir** y saber **revisar**.

```mermaid
flowchart LR
    A["Tú pides"] --> B["La IA prepara el cambio"]
    B --> C["Tú revisas"]
    C --> D["Tú aceptas"]
    D --> E["Queda en tu repositorio"]
```

1. **Tu copia la creas tú** (paso 2 de arriba): es un clic.
2. **Conecta el agente de tu IA a tu copia.** Se abre la página de GitHub: inicia sesión ahí y dale acceso solo a ese repositorio. Qué agente tiene cada IA y qué plan pide: [integraciones](../integraciones/README.md#qué-ia-puede-escribir-en-tu-github).
3. **Pídele los cambios con tus palabras**, por ejemplo «Agrega esta evidencia y anótala en `fuentes.md`». Termina siempre con «Muéstrame el cambio antes de guardarlo».
4. **Revisa y acepta.** Si no es lo que pediste, dilo. Solo tú aceptas el cambio.

**Nunca pegues tu contraseña ni una clave de GitHub en el chat.** El permiso se da en la página de GitHub.

El chat normal solo lee tu repositorio. Para escribir hace falta el agente, casi siempre con un plan de pago. Sin él, los pasos 3 a 5 de arriba hacen lo mismo a mano.

## Para que crezca sin enredarse

- **Cambia una cosa a la vez** y repite el mismo caso: así sabes qué produjo la diferencia ([extender el arnés](extender-el-arnes.md)).
- **Cuando un error se repita, conviértelo en regla.** Si solo pasó una vez, no.
- **Antes de añadir, relee.** Si la regla nueva ya está dicha en otra parte, mejora esa.

## Si algo no sale

- **No veo «Use this template».** Inicia sesión en GitHub; el botón está arriba de la lista de archivos.
- **No quiero cuenta todavía.** Usa «Code» → «Download ZIP» y trabaja con la carpeta en tu computadora.
