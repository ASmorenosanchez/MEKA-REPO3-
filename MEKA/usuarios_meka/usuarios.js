-- Activar extensión para generar identificadores únicos (UUID)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

roles =
// recordar solo correo o numero telefonico y codigo de verificacion api 
CREATE TABLE roles (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(50) UNIQUE NOT NULL,              -- cliente, conductor, admin
  descripcion TEXT,
  fecha_creacion TIMESTAMP DEFAULT NOW()
);

-- Insertar roles por defecto
INSERT INTO roles (nombre, descripcion) VALUES
('cliente', 'Usuario que solicita servicios de asistencia'),
('conductor', 'Usuario que presta el servicio con su vehículo'),
('admin', 'Administrador del sistema');


#tabla de usuarios base 

CREATE TABLE usuarios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),  -- Identificador único
  rol_id INTEGER REFERENCES roles(id) ON DELETE SET NULL, -- Relación con la tabla roles
  nombre VARCHAR(100) NOT NULL,
  apellido VARCHAR(100) NOT NULL,
  correo VARCHAR(150) UNIQUE NOT NULL,
  telefono VARCHAR(20),
  tipo_documento VARCHAR(20) CHECK (tipo_documento IN ('CC', 'CE', 'NIT', 'PASAPORTE')),
  numero_documento VARCHAR(50) UNIQUE,
  fecha_nacimiento DATE,
  genero VARCHAR(20) CHECK (genero IN ('masculino', 'femenino', 'otro')),
  foto_perfil TEXT,
  contrasena TEXT NOT NULL,                         Contraseña cifrada
  verificado BOOLEAN DEFAULT FALSE,                Indica si confirmó su cuenta
  estado_cuenta VARCHAR(20) DEFAULT 'activo' CHECK (estado_cuenta IN ('activo', 'suspendido', 'eliminado')),
  fecha_registro TIMESTAMP DEFAULT NOW(),
  ultima_conexion TIMESTAMP

);


# direccion de la persona del serv  
// recordar preguntar a papá si es relevante o mas bien se puede obviar 
 TABLA DE DIRECCIONES DE USUARIOS

CREATE TABLE direcciones_usuarios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
  etiqueta VARCHAR(50) DEFAULT 'Principal',        
  direccion TEXT NOT NULL,
  ciudad VARCHAR(100),
  latitud DECIMAL(10, 7),
  longitud DECIMAL(10, 7),
  es_predeterminada BOOLEAN DEFAULT TRUE,
  fecha_creacion TIMESTAMP DEFAULT NOW()
);

# inicios de sesiones 
// acordarse de porfa agregar los conductores para el carro tipo familiares y asi 

CREATE TABLE sesiones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
  token_acceso TEXT NOT NULL,                      -- Token generado por JWT o Supabase Auth
  dispositivo VARCHAR(100),
  ip VARCHAR(45),
  sistema_operativo VARCHAR(100),
  fecha_inicio TIMESTAMP DEFAULT NOW(),
  fecha_fin TIMESTAMP
);

# cambio de datos, solo id fechas y descripcion de datos 

 (LOG DE CAMBIOS EN USUARIOS)

CREATE TABLE log_usuarios (
  id SERIAL PRIMARY KEY,
  usuario_id UUID REFERENCES usuarios(id),
  accion VARCHAR(100),                             -- login, update, delete, etc.
  descripcion TEXT,
  fecha TIMESTAMP DEFAULT NOW(),
  ip_origen VARCHAR(45)
);

#para ver el usuario = informacion completa---- esta api la inserto en menu de datos completos 


CREATE VIEW vista_usuarios_detalle AS
SELECT 
  u.id AS usuario_id,
  CONCAT(u.nombre, ' ', u.apellido) AS nombre_completo,
  u.correo,
  u.telefono,
  r.nombre AS rol,
  u.estado_cuenta,
  u.verificado,
  du.direccion AS direccion_principal,
  du.ciudad,
  du.latitud,
  du.longitud,
  u.fecha_registro,
  u.ultima_conexion
FROM usuarios u
LEFT JOIN roles r ON u.rol_id = r.id
LEFT JOIN direcciones_usuarios du ON du.usuario_id = u.id AND du.es_predeterminada = TRUE;
