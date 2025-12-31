# Auth Service
The authentication service is implemented using a Dockerized Keycloak server backed by a MySQL database for persistent storage.

## Move to the directory
```bash
cd auth-service/
```

## Run the Service

#### Start containers:

```bash
docker compose up -d
```

#### Stop containers:

```bash
docker compose down
```

## Access the Service

1. URL: http://localhost:8181
1. Username: `admin`
1. Password: `admin`