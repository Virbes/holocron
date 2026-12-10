# Siembra local

Datos para probar en la máquina. No forman parte del arranque, no están en el Makefile y no corren en producción. La aplicación no importa `app.seed`.

Hay dos piezas:

| Pieza | Para qué | Dónde corre |
|---|---|---|
| Seeder | Cuentas fijas, las mismas cada vez | `docker compose exec`, contra Postgres de desarrollo |
| Factory | Inventa el resto de los campos de una fila | El seeder de volumen, en el mismo comando, y `pytest` en el host |

## Cuentas fijas

`UserSeeder` crea dos personas ya verificadas, para poder entrar sin el correo de confirmación.

| `UserType` | Usuario | Nombre |
|---|---|---|
| `UserType.SUPERADMIN` | `superadmin` | Juve Virbes |
| `UserType.ORGANIZER` | `organizer` | Francisco Virbes |

El correo de cada cuenta está en `development_accounts`. La contraseña es `12344321`, escrita en `UserSeeder`. Al guardar, `make_user` la sustituye por un hash bcrypt. En `users.password_hash` no queda el texto. Si el correo ya está en `users`, el seeder no hace nada: no duplica la fila y no cambia la contraseña ni el tipo. Para volver a crearla hay que borrar esa fila.

Con el stack de desarrollo arriba:

```bash
docker compose exec backend python -m app.seed
docker compose exec backend python -m app.seed --class UserSeeder
```

El primero corre todas las clases, en el orden de `backend/app/seed/registry.py`: primero las cuentas fijas y después el volumen. El segundo corre una. El nombre es el de la clase (`UserSeeder`, `UserFactorySeeder`).

Si `ENVIRONMENT` es `production`, el comando sale sin escribir.

## Personas inventadas

`UserFactorySeeder` no está dentro de `UserSeeder`. Las dos cuentas de arriba se quedan como están. El volumen es otra clase, en el mismo `backend/app/modules/auth/seed.py`, para poder correrla sola.

Esa clase llama a `create_user`. factory_boy inventa nombre, teléfono y dirección con datos de México. `make_user` sigue siendo quien escribe: valida y guarda el hash bcrypt, no el texto. La contraseña es la misma `12344321`.

Los correos no salen al azar, para que una segunda corrida no duplique filas:

| `UserType` | Correo | Cuántos |
|---|---|---|
| `UserType.PARTICIPANT` | `participante-01@example.com` … | `FACTORY_PARTICIPANTS` (10) |
| `UserType.ORGANIZER` | `organizador-01@example.com` … | `FACTORY_ORGANIZERS` (2) |

Si el correo ya está, no se toca. Subir el número en `seed.py` y volver a correr crea solo las que faltan. Bajarlo no borra las que sobran.

```bash
docker compose exec backend python -m app.seed --class UserFactorySeeder
```

factory_boy vive en el grupo dev. La imagen de desarrollo lo instala; la de producción no. Si el contenedor se construyó antes de esa dependencia, hay que reconstruir el backend: `docker compose up -d --build backend`.

## Factories

Cada módulo que tiene tablas expone `make_<cosa>` en `factories.py`. Persiste en la sesión que le pasan y hace `flush`, sin `commit`: el test o el seeder deciden cuándo cerrar la transacción.

`make_user` no inventa nada. Pide correo y contraseña. El resto tiene un valor fijo (`participant`, correo verificado, nombre "Prueba Local") y se reemplaza con un argumento. El seeder de cuentas fijas y los tests que quieren una persona concreta usan esta función.

```python
from app.modules.auth.factories import make_user
from app.modules.auth.models import UserType

usuario = make_user(db, email="ana@example.com", password="secret123", user_type=UserType.PARTICIPANT)
```

Cuando el test necesita una persona cualquiera, llama a la factory. Cada llamada inventa otro correo.

```python
from app.modules.auth.models import UserType
from app.modules.auth.user_factory import create_user

usuario = create_user(db, password="secret123", user_type=UserType.PARTICIPANT)
```

Un módulo que referencia a una persona guarda el `id`, no el modelo de auth. Su factory recibe ese id:

```python
def make_result(db: Session, *, user_id: int) -> Result:
    ...
```

El test crea primero el usuario, lee `usuario.id` y llama a la factory del otro módulo. Esa factory no importa `app.modules.auth.models`.

## Un módulo nuevo

1. `backend/app/modules/<modulo>/factories.py` con `make_<cosa>(db, ...)`. Si hace falta inventar campos, una factory aparte que llame a esa función.
2. Si hace falta una fila fija en local, `seed.py` con una clase que hereda de `Seeder` y un método `run(self, db)`.
3. El volumen, si hace falta, va en otra clase del mismo archivo. No se mete en el seeder de las filas fijas.
4. Agregar esas clases al final de `SEEDERS` en `backend/app/seed/registry.py`, después de las cuentas de las que dependen.
5. Si el seeder necesita una persona que ya existe, la pide por el servicio de auth (`find_by_email`), no por el repositorio ni el modelo.

Los datos inventados usan una librería del grupo dev. La imagen de producción no la instala. El comando de siembra sigue sin estar en el Makefile y no corre si `ENVIRONMENT` es `production`.
