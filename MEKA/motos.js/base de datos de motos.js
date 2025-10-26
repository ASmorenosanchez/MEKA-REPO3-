
TABLA DE MOTOCICLISTAS


CREATE TABLE motociclistas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),                -- Identificador único
  usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,     -- Relación con el usuario (conductor)
  licencia_conduccion VARCHAR(50) NOT NULL,                      -- Número de licencia
  categoria_licencia VARCHAR(10) CHECK (categoria_licencia IN ('A1', 'A2')), -- Categoría del pase
  numero_placa VARCHAR(20) UNIQUE NOT NULL,                      -- Placa única de la moto
  marca VARCHAR(50),
  modelo VARCHAR(50),
  color VARCHAR(30),
  cilindraje INTEGER CHECK (cilindraje > 0),
  disponible BOOLEAN DEFAULT TRUE,                               -- Si está activo o no para atender servicios
  ubicacion_actual GEOGRAPHY(Point, 4326),                       -- Coordenadas en tiempo real
  fecha_registro TIMESTAMP DEFAULT NOW(),
  ultima_actividad TIMESTAMP
);

-- Índice para búsquedas rápidas por ubicación (útil para mostrar motociclistas cercanos)
CREATE INDEX idx_motociclistas_ubicacion ON motociclistas USING GIST (ubicacion_actual);



// falta agregar funciones de tiempo de mapa. recordar hacer antes de ingresar la coneccion con el usuario

#recordar leer archivo de el pro gerardo para esto 


