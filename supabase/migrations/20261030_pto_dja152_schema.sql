-- ==============================================================================
-- ESQUEMA MAESTRO: CONSOLA DE CONTROL DE OBRA Y ÓRDENES MINERAS DJA-152
-- Titular: Víctor Hernán Espinosa Quevedo | Director Técnico: Ing. Sergio Fajardo
-- Proyecto: Contrato de Concesión DJA-152 (Río Cócora, Ibagué, Tolima)
-- ==============================================================================

-- 1. Habilitar extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Tabla Principal de Órdenes de Trabajo y Radicados Mineros
CREATE TABLE IF NOT EXISTS public.pto_dja152_ordenes (
    id TEXT PRIMARY KEY,                           -- ej: 'ORD-DJA-001'
    titulo TEXT NOT NULL,                          -- Título técnico descriptivo
    tipo TEXT NOT NULL,                            -- Especialidad (Hidrología, Minería, Jurídico, etc.)
    frente TEXT NOT NULL,                          -- Frente 1 a 6 o General
    prioridad TEXT NOT NULL DEFAULT 'media',       -- 'alta', 'media', 'baja'
    estado TEXT NOT NULL DEFAULT 'por_hacer',      -- 'por_hacer', 'en_elaboracion', 'en_revision', 'listo_radicacion', 'radicado_sticker'
    asignado_a TEXT NOT NULL,                      -- Rol ('Director Técnico', 'Especialista Minera', etc.)
    responsable_nombre TEXT NOT NULL,              -- Nombre del profesional
    creado_por TEXT NOT NULL,                      -- Rol creador
    fecha_creacion DATE NOT NULL DEFAULT CURRENT_DATE,
    fecha_limite DATE NOT NULL,
    radicado_oficial TEXT,                         -- Número de radicado oficial (ej. Rad. CORTOLIMA No. 2026-ER-048912)
    fecha_radicacion DATE,                         -- Fecha de estampillado/radicación
    descripcion TEXT NOT NULL,                     -- Alcance detallado
    criterios_aceptacion JSONB DEFAULT '[]'::jsonb,-- Lista de criterios técnicos
    checklist JSONB DEFAULT '[]'::jsonb,           -- Lista de verificación [{ item, ok }]
    evidencias JSONB DEFAULT '[]'::jsonb,          -- Archivos y enlaces [{ nombre, url, tipo }]
    historial JSONB DEFAULT '[]'::jsonb,           -- Bitácora de cambios [{ fecha, usuario, evento }]
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tabla de Auditoría Inmutable (Trazabilidad ECRIS / ANM)
CREATE TABLE IF NOT EXISTS public.pto_dja152_auditoria (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    orden_id TEXT NOT NULL REFERENCES public.pto_dja152_ordenes(id) ON DELETE CASCADE,
    usuario TEXT NOT NULL,
    rol TEXT NOT NULL,
    accion TEXT NOT NULL,                          -- 'CAMBIO_ESTADO', 'FIRMA_QA', 'REGISTRO_STICKER', 'CREACION'
    estado_anterior TEXT,
    estado_nuevo TEXT,
    detalle TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Trigger automático para actualizar updated_at
CREATE OR REPLACE FUNCTION public.handle_pto_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_pto_dja152_updated_at ON public.pto_dja152_ordenes;
CREATE TRIGGER trigger_pto_dja152_updated_at
BEFORE UPDATE ON public.pto_dja152_ordenes
FOR EACH ROW
EXECUTE FUNCTION public.handle_pto_updated_at();

-- 5. Configuración de Seguridad por Filas (Row Level Security - RLS)
ALTER TABLE public.pto_dja152_ordenes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pto_dja152_auditoria ENABLE ROW LEVEL SECURITY;

-- Políticas de lectura y escritura
-- La seguridad perimetral se delega al Middleware de Next.js (MAPZY_TOOLS_USER / MAPZY_TOOLS_PASSWORD)
CREATE POLICY "Permitir lectura ordenes DJA-152"
    ON public.pto_dja152_ordenes
    FOR SELECT
    USING (true);

CREATE POLICY "Permitir insercion/actualizacion ordenes DJA-152"
    ON public.pto_dja152_ordenes
    FOR ALL
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Permitir lectura auditoria DJA-152"
    ON public.pto_dja152_auditoria
    FOR SELECT
    USING (true);

CREATE POLICY "Permitir registro auditoria DJA-152"
    ON public.pto_dja152_auditoria
    FOR INSERT
    WITH CHECK (true);

-- 6. Semilla Inicial: 10 Órdenes Mineras Verificadas (SSOT_PTO.json v2.3.1)
INSERT INTO public.pto_dja152_ordenes (
    id, titulo, tipo, frente, prioridad, estado, asignado_a, responsable_nombre, creado_por,
    fecha_creacion, fecha_limite, radicado_oficial, fecha_radicacion, descripcion,
    criterios_aceptacion, checklist, evidencias, historial
) VALUES
(
    'ORD-DJA-001',
    'Modelación Hidráulica Meyer-Peter & Müller y Balance Sedimentario Neutro (Doc 13)',
    'Hidrología y Dinámica Fluvial',
    'General / Toda la Concesión',
    'alta',
    'radicado_sticker',
    'Director Técnico',
    'Ing. Sergio Ricardo Fajardo Sánchez',
    'Director Técnico',
    '2026-10-12',
    '2026-10-18',
    'Rad. CORTOLIMA No. 2026-ER-048912',
    '2026-10-18',
    'Calcular la capacidad de arrastre MPM (641.045,44 m³/año), la recarga neta EUPS-Julien (33.468,74 m³/año) y sustentar el superávit ecológico del +10,36% para levantar la medida de CORTOLIMA.',
    '["Demostración de que 30.000 m³/año ROM es menor a la recarga neta anual.", "Resguardo basal estricto de cota solera entre +1,00 m y +1,30 m sobre el Thalweg.", "Superávit sedimentario de +3.468,74 m³/año hacia la cuenca del Río Coello."]'::jsonb,
    '[{"item": "Cálculo de esfuerzo cortante crítico y transporte MPM", "ok": true}, {"item": "Estimación de recarga neta con ecuación EUPS-Julien", "ok": true}, {"item": "Secciones transversales con cota solera >= Thalweg + 1.0 m", "ok": true}, {"item": "Memoria de cálculo integrada al expediente 14496", "ok": true}]'::jsonb,
    '[{"nombre": "Memoria de Cálculo Hidrológico MPM y Saneamiento (HTML)", "url": "../../10_PLAN_MANEJO_AMBIENTAL_CORTOLIMA/07_PAQUETE_RADICACION_CORTOLIMA_FINAL/13_Memoria_Calculo_Hidrologico_Trampas_Darsenas_y_Saneamiento_DJA152.html", "tipo": "html"}]'::jsonb,
    '[{"fecha": "2026-10-12 08:30", "usuario": "Director Técnico", "evento": "Orden creada con prioridad alta."}, {"fecha": "2026-10-14 11:00", "usuario": "Director Técnico", "evento": "Simulaciones MPM y EUPS terminadas. En Revisión Técnica."}, {"fecha": "2026-10-16 16:00", "usuario": "Director Técnico", "evento": "Aprobado: Cifras conciliadas con superávit de +10,36%."}, {"fecha": "2026-10-18 10:15", "usuario": "Titular Minero", "evento": "Radicado formalmente ante CORTOLIMA bajo sticker Rad. 2026-ER-048912."}]'::jsonb
),
(
    'ORD-DJA-002',
    'Prueba Reina Forense AnnA Minería y Liquidación Deuda Real Auto 783',
    'Fiscalización y Regalías ANM',
    'General / Toda la Concesión',
    'alta',
    'listo_radicacion',
    'Director Técnico',
    'Ing. Sergio Ricardo Fajardo Sánchez',
    'Director Técnico',
    '2026-10-15',
    '2026-10-25',
    'En cola para radicación ZETA Carpeta 9',
    NULL,
    'Demostrar la inexistencia material del cobro coactivo de $163M. Demostrar que los eventos 919000, 919004 y 919006 fueron muletilla técnica para pago de intereses y acreditar saldo real de $328.022,51 COP.',
    '["Copia de certificados bancarios de pago de FBM 2024 y 2025.", "Captura de pantalla de nombres de archivos en AnnA Minería acreditando pago de intereses.", "Memorial suscrito por Víctor Espinosa solicitando anulación de eventos duplicados."]'::jsonb,
    '[{"item": "Análisis forense de FBM 2024 (Rad. 146060-0) y FBM 2025 (Rad. 146059-0)", "ok": true}, {"item": "Comprobación de nombres de archivo en servidor ANM", "ok": true}, {"item": "Liquidación de intereses moratorios exactos al centavo ($328.022,51)", "ok": true}, {"item": "Firma notarial del memorial por el titular Víctor Espinosa", "ok": true}]'::jsonb,
    '[{"nombre": "Auditoría Forense Eventos Clave AnnA Minería (HTML)", "url": "../FISCALIZACION_FBM_REGALIAS_DJA152/04_Auditoria_Forense_Eventos_Clave_AnnA_Mineria.html", "tipo": "html"}, {"nombre": "Matriz Maestra de Liquidación Regalías Auto 783 (HTML)", "url": "../FISCALIZACION_FBM_REGALIAS_DJA152/01_Matriz_Maestra_Liquidacion_Regalias_y_Anulacion_Eventos_DJA152.html", "tipo": "html"}]'::jsonb,
    '[{"fecha": "2026-10-15 09:00", "usuario": "Director Técnico", "evento": "Iniciando análisis forense de la base de datos AnnA Minería."}, {"fecha": "2026-10-20 18:20", "usuario": "Director Técnico", "evento": "Prueba reina consolidada: archivos de interés moratorio identificados."}, {"fecha": "2026-10-24 14:00", "usuario": "Director Técnico", "evento": "Dictamen de auditoría emitido. Listo para radicación en ZETA Carpeta 9."}]'::jsonb
),
(
    'ORD-DJA-003',
    'Plan de Operación Rotativa de 6 Frentes y Rendimientos de Acarreo (Volquetas 14 m³)',
    'Operación Minera y Extracción',
    'General / Toda la Concesión',
    'alta',
    'en_elaboracion',
    'Especialista Minera',
    'Ingeniera de Minas',
    'Director Técnico',
    '2026-10-24',
    '2026-11-03',
    NULL,
    NULL,
    'Modelar el ciclo operativo de cosecha en las 6 trampas de fondo de 500 m³: 4,33 días hábiles de extracción por trampa con retroexcavadora en seco sobre orilla y 21-22 días de reposo pasivo para recarga natural.',
    '["Tasa de extracción de 115,38 m³/día compatible con retroexcavadora de 1,2 m³ de balde.", "Ciclo de cargue directo a volquetas doble troque de 14 m³ (8 a 9 viajes diarios).", "Prohibición total de maquinaria ingresando al espejo de agua o operando dentro del cauce húmedo."]'::jsonb,
    '[{"item": "Definición geométrica de las 6 trampas de fondo de 500 m³", "ok": true}, {"item": "Cálculo de tiempos de ciclo de cargue y acarreo hasta patio El Porvenir", "ok": true}, {"item": "Cronograma rotativo de 260 días hábiles/año", "ok": false}, {"item": "Protocolo de repliegue de maquinaria a cota segura fuera de ronda", "ok": false}]'::jsonb,
    '[{"nombre": "Esquema Operativo Trampas y Maquinaria (HTML)", "url": "../../08_PRODUCTOS_Y_ENTREGABLES/index.html", "tipo": "html"}]'::jsonb,
    '[{"fecha": "2026-10-24 10:00", "usuario": "Director Técnico", "evento": "Orden asignada a Especialista Minera."}, {"fecha": "2026-10-26 15:30", "usuario": "Especialista Minera", "evento": "Cálculo de volúmenes de balde y rendimiento de volquetas 14m³ completado."}]'::jsonb
),
(
    'ORD-DJA-004',
    'Protocolo de Reposición Arbórea 1:3 y Manejo de Sauces Nativos (Doc 03 / Doc 08)',
    'Compensación y Manejo Ambiental',
    'Frente 2 - Trinchos Filtrantes (K0+500 - K1+000)',
    'media',
    'en_revision',
    'Especialista Ambiental',
    'Biólogo',
    'Director Técnico',
    '2026-10-20',
    '2026-10-31',
    NULL,
    NULL,
    'Formular el plan de compensación forestal ante CORTOLIMA: siembra de 3 plántulas nativas (Salix humboldtiana, Guamo, Guadua angustifolia) por cada árbol intervenido en rondas de acceso.',
    '["Razón de compensación 1:3 aprobada en ficha técnica.", "Georreferenciación de franjas de amortiguación en CTM12.", "Mantenimiento y fertilización garantizados por 24 meses."]'::jsonb,
    '[{"item": "Inventario florístico de especies ribereñas en accesos a orilla", "ok": true}, {"item": "Selección de viveros locales autorizados en Ibagué", "ok": true}, {"item": "Cronograma de siembra en época de lluvias", "ok": true}, {"item": "Firma del Biólogo especialista en el informe", "ok": false}]'::jsonb,
    '[{"nombre": "Plan de Manejo Ambiental - Fichas Forestales (HTML)", "url": "../../10_PLAN_MANEJO_AMBIENTAL_CORTOLIMA/index.html", "tipo": "html"}]'::jsonb,
    '[{"fecha": "2026-10-20 14:00", "usuario": "Director Técnico", "evento": "Orden creada y asignada al frente ambiental."}, {"fecha": "2026-10-27 17:00", "usuario": "Especialista Ambiental", "evento": "Documento radicado a revisión interna con inventario de 12 individuos a compensar."}]'::jsonb
),
(
    'ORD-DJA-005',
    'Protocolo de Seguridad, Salud en el Trabajo e Higiene Minera (D.S. 1886/2015)',
    'Seguridad y Salud en el Trabajo (SST)',
    'General / Toda la Concesión',
    'alta',
    'por_hacer',
    'Especialista Minera',
    'Ingeniera de Minas',
    'Director Técnico',
    '2026-10-28',
    '2026-11-10',
    NULL,
    NULL,
    'Elaborar el manual de seguridad industrial, uso obligatorio de EPP, plan de evacuación inmediata por crecientes súbitas del Río Cócora y señalización preventiva de bermas.',
    '["Alineación estricta con Decreto 1886 de 2015.", "Procedimiento operativo estandarizado ante alertas hidrometeorológicas IDEAM.", "Matriz de identificación de peligros y valoración de riesgos (GTC 45)."]'::jsonb,
    '[{"item": "Matriz de EPP para operador de retroexcavadora y cuadrilla de orilla", "ok": false}, {"item": "Protocolo de sirena y evacuación por crecientes del Río Cócora", "ok": false}, {"item": "Instalación de botiquín, camilla y extintores en patio El Porvenir", "ok": false}]'::jsonb,
    '[]'::jsonb,
    '[{"fecha": "2026-10-28 09:15", "usuario": "Director Técnico", "evento": "Orden creada con requerimiento de entrega para carpeta ZETA No. 11."}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    titulo = EXCLUDED.titulo,
    descripcion = EXCLUDED.descripcion,
    estado = EXCLUDED.estado,
    checklist = EXCLUDED.checklist,
    evidencias = EXCLUDED.evidencias,
    historial = EXCLUDED.historial,
    updated_at = NOW();
