# Cliente SQL

Postgres del entorno de desarrollo no se publica en el host con `make up`. Para abrirlo desde DBeaver, TablePlus u otro cliente:

```bash
make debug-up
```

Eso levanta el mismo stack y suma `docker-compose.debug.yml`, que publica el puerto `5432`. Si el stack ya estaba arriba, el mismo comando alcanza: el volumen `pgdata` se conserva.

## Conexión

El tipo de base es PostgreSQL. Los dos clientes piden los mismos datos.

| Campo | Valor |
|---|---|
| Host | `localhost` |
| Puerto | `5432` |
| Base de datos | `holocron` |
| Usuario | `POSTGRES_USER` del `.env`. Si no existe, `admin` |
| Contraseña | `POSTGRES_PASSWORD` del `.env`. Si no existe, `secret` |
| SSL | Desactivado |

La base se llama `holocron` en el compose. No sale de una variable.

Si el cliente corre en Windows y Docker está en WSL, `localhost` suele bastar porque el puerto publicado llega al host de Windows. Si la conexión falla, usa la IP de la distro (`hostname -I` dentro de WSL) y el mismo puerto.

Si `5432` ya está ocupado en el host, cambia el número de la izquierda en `docker-compose.debug.yml` (`"5433:5432"`) y usa ese número en el cliente. El de la derecha es el puerto interno del contenedor.

## Qué no publica el puerto

`make up` deja Postgres solo en la red `holocron-network`. Desde el host no hay nada que escuchar en `5432`. `make prod-up` tampoco publica Postgres: nginx es el único puerto del compose de producción.

`make down` para los contenedores y conserva los datos. `make clean` borra el volumen.
