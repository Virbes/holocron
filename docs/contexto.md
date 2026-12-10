# Contexto del producto

Orientación general de Holocron. Sirve para que una persona, o un agente, sepa de qué va el proyecto antes de entrar a un módulo.

No es una especificación. El flujo real de cada módulo es más específico y se cierra cuando ese módulo se construye. Si esta nota y el módulo en curso se contradicen, manda el módulo en curso.

## Qué es

Holocron es una plataforma para organizar eventos deportivos. El nombre es genérico por ahora.

La primera versión se concentra en eventos de tipo carrera. La meta de esa versión es poder crear una carrera con la información que le corresponde, y que un participante pueda inscribirse, pagar y después consultar resultados y posiciones.

Qué campos lleva una carrera, cómo se cobra, cómo se calcula un resultado y en qué pantalla ocurre cada paso se decide en el módulo correspondiente.

## Personas

Por ahora una cuenta tiene un solo tipo de persona, en `users.user_type`. No es un rol ni un permiso. Los valores que el código escribe están en `UserType`: `participant`, `organizer` y `superadmin`.

**participant.** Ve carreras ya publicadas, se inscribe, paga, guarda carreras en favoritos o guardados, y consulta resultados y posiciones. Su espacio comparte el layout público: no necesita un dashboard propio. Otras piezas de su espacio (historial, guardados, inscripciones) aparecen cuando se construya ese módulo.

**organizer.** Opera las carreras que le pertenecen: crearlas, organizarlas, publicarlas y el resto de funciones de ese trabajo. En su portal ve métricas, insights y facturación. También puede inscribirse en carreras de otros organizadores. Su trabajo de organización vive en un portal propio, `/dashboard`.

**superadmin.** Persona encargada del desarrollo y la operación del software. En el producto también se le llama platform. Puede entrar a todos los módulos. Ve datos hasta donde haga falta para operar la plataforma, con un límite: esa visibilidad respeta la privacidad de organizadores y participantes. También trabaja desde `/dashboard`.

## Primera versión

El recorrido de la primera versión es corto.

Hay un login genérico, el mismo para todas las personas. Al registrarse, el tipo es `participant`. En algún lugar del producto esa persona puede pasar a `organizer`. Cada tipo tiene su espacio. Quien organiza sigue pudiendo inscribirse en carreras ajenas.

El participante se queda en el layout público. El organizador y el superadmin tienen el portal `/dashboard` para hacer su trabajo.

La meta concreta de esta versión es una carrera publicada, con su información, a la que un participante se inscribe, paga, y de la que después puede ver resultados y posiciones.

## Cómo se construye

Se avanza módulo por módulo, de forma controlada. Esta nota no abre el siguiente módulo ni fija su diseño.

Hoy el repositorio tiene un backend monolito modular y un corte de identidad (registro, login con correo verificado, restablecimiento de contraseña, usuario actual y edición del perfil del participante, incluida la foto). Las vistas que ya existían en el proyecto Laravel anterior siguen montadas como maqueta con datos fijos. Esa maqueta muestra la dirección visual. Conectarla al backend forma parte del módulo que se esté construyendo, no de esta nota.
