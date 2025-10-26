CREATE TABLE usuarios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),  -- Identificador único
  rol_id INTEGER REFERENCES roles(id) ON DELETE SET NULL, -- Relación con la tabla roles
  nombre VARCHAR(100) NOT NULL,
  apellido VARCHAR(100) NOT NULL,
  placa del vehiculo VARCHAR(150) UNIQUE NOT NULL,
  numero de cha VARCHAR(20),
  tipo_documento VARCHAR(20) CHECK (tipo_documento IN ('CC', 'CE', 'NIT', 'PASAPORTE')),
  numero_documento VARCHAR(50) UNIQUE,
  color DATE,
  color del vehiculo VARCHAR(20) CHECK (genero IN (,)),
  foto_perfil TEXT
  contrasena TEXT NOT NULL,                   
  verificado BOOLEAN DEFAULT FALSE,            
  estado_cuenta VARCHAR(20) DEFAULT 'activo' CHECK (estado_cuenta IN ('activo', 'suspendido', 'eliminado')),
  fecha_registro TIMESTAMP DEFAULT NOW(),
  ultima_conexion TIMESTAMP