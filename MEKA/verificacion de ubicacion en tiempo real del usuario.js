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


  //añadir despues del pago de google maps 
  