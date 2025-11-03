# Usamos una imagen oficial de Python
FROM python:3.10-slim-bullseye

# Establecemos variables de entorno
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# --- ¡INICIO DE LA CORRECCIÓN! ---
# Instalamos las dependencias del sistema operativo (Debian)
# que son necesarias para compilar mysqlclient
RUN apt-get update && apt-get install -y \
    pkg-config \
    gcc \
    libmariadb-dev \
    --no-install-recommends
# --- FIN DE LA CORRECCIÓN! ---

# Creamos y establecemos el directorio de trabajo
WORKDIR /app

# Instalamos las dependencias
# Copiamos solo requirements.txt primero para aprovechar el caché de Docker
COPY requirements.txt /app/
RUN pip install --upgrade pip
RUN pip install -r requirements.txt  # <-- Ahora esto funcionará

# Copiamos el resto del código del backend
COPY . /app/

# Exponemos el puerto 8000
EXPOSE 8000

# Comando por defecto para correr el servidor (para desarrollo)
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]