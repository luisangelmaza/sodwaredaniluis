// ============================================================================
// SG-SST Manager — TypeScript Type Definitions
// Sistema de Gestión de Seguridad y Salud en el Trabajo
// ============================================================================

import { Timestamp } from 'firebase/firestore';

// ============================================================================
// ENUMS
// ============================================================================

export type UserRole = 'consultor' | 'empresa';

export type ModuloEstado = 'pendiente' | 'en_proceso' | 'completado';

export type CicloPHVA = 'planear' | 'hacer' | 'verificar' | 'actuar';

export type NivelRiesgo = 'I' | 'II' | 'III' | 'IV';

export type NivelCumplimiento = 'critico' | 'moderadamente_aceptable' | 'aceptable';

export type TipoMantenimiento = 'preventivo' | 'correctivo' | 'predictivo';

export type TipoInspeccion = 'locativa' | 'electrica' | 'equipos' | 'epp';

export type JerarquiaControl =
  | 'eliminacion'
  | 'sustitucion'
  | 'ingenieria'
  | 'administrativo'
  | 'epp';

export type PlanTipo = 'basico' | 'profesional' | 'enterprise';

export type TipoDocumento =
  | 'politica'
  | 'procedimiento'
  | 'formato'
  | 'acta'
  | 'informe'
  | 'matriz'
  | 'evidencia'
  | 'otro';

export type TipoAlerta =
  | 'epp_vencido'
  | 'mantenimiento_pendiente'
  | 'evaluacion_medica'
  | 'capacitacion_vencida'
  | 'documento_por_vencer'
  | 'modulo_atrasado'
  | 'vencimiento_general';

export type TipoActividad =
  | 'creacion'
  | 'actualizacion'
  | 'eliminacion'
  | 'aprobacion'
  | 'exportacion'
  | 'comentario'
  | 'carga_documento';

// ============================================================================
// USER & AUTH
// ============================================================================

export interface User {
  id: string;
  email: string;
  nombre: string;
  apellido: string;
  role: UserRole;
  plan: PlanTipo;
  avatarUrl: string | null;
  telefono: string | null;
  activo: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  nombre: string;
  apellido: string;
  role: UserRole;
  telefono?: string;
}

// ============================================================================
// CONSULTOR
// ============================================================================

export interface Consultor {
  id: string;
  userId: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  licenciaSST: string | null;
  plan: PlanTipo;
  maxEmpresas: number;
  empresasActivas: number;
  configuracion: ConsultorConfiguracion;
  branding: ConsultorBranding;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ConsultorConfiguracion {
  notificacionesEmail: boolean;
  notificacionesPush: boolean;
  idioma: string;
  zonaHoraria: string;
}

export interface ConsultorBranding {
  logoUrl: string | null;
  colorPrimario: string;
  colorSecundario: string;
  nombreComercial: string | null;
}

// ============================================================================
// EMPRESA
// ============================================================================

export interface Empresa {
  id: string;
  consultorId: string;
  nombre: string;
  razonSocial: string;
  nit: string;
  sector: string;
  actividadEconomica: string;
  claseRiesgo: number; // 1-5
  codigoCIIU: string;
  direccion: string;
  ciudad: string;
  departamento: string;
  telefono: string;
  email: string;
  representanteLegal: string;
  totalTrabajadores: number;
  trabajadoresDirectos: number;
  trabajadoresIndirectos: number;
  arl: string;
  eps: string[];
  afp: string[];
  ccf: string;
  porcentajeAvance: number;
  nivelCumplimiento: NivelCumplimiento;
  puntajeResolucion0312: number;
  responsableSST: ResponsableSST | null;
  configuracion: EmpresaConfiguracion;
  activa: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ResponsableSST {
  nombre: string;
  cargo: string;
  licenciaSST: string;
  email: string;
  telefono: string;
}

export interface EmpresaConfiguracion {
  logoUrl: string | null;
  colorPrimario: string;
  colorSecundario: string;
  notificacionesEmail: boolean;
  recordatoriosDias: number[];
}

// ============================================================================
// MÓDULOS SG-SST
// ============================================================================

export interface Modulo {
  id: string;
  empresaId: string;
  codigo: ModuloCodigo;
  nombre: string;
  ciclo: CicloPHVA;
  estado: ModuloEstado;
  porcentaje: number;
  datos: Record<string, unknown>;
  responsable: string | null;
  fechaInicio: Timestamp | null;
  fechaFin: Timestamp | null;
  observaciones: string;
  updatedAt: Timestamp;
  updatedBy: string;
}

export type ModuloCodigo =
  | 'm01' | 'm02' | 'm03' | 'm04' | 'm05' | 'm06'
  | 'm07' | 'm08' | 'm09' | 'm10' | 'm11' | 'm12'
  | 'm13' | 'm14' | 'm15' | 'm16' | 'm17' | 'm18'
  | 'm19' | 'm20' | 'm21' | 'm22' | 'm23' | 'm24'
  | 'm25' | 'm26' | 'm27' | 'm28' | 'm29' | 'm30'
  | 'm31' | 'm32';

export interface ModuloDefinicion {
  codigo: ModuloCodigo;
  nombre: string;
  descripcion: string;
  ciclo: CicloPHVA;
  icono: string;
  estandaresRelacionados: string[];
  peso: number;
}

// ============================================================================
// PERSONAL / TRABAJADORES
// ============================================================================

export interface Personal {
  id: string;
  empresaId: string;
  tipoDocumento: 'CC' | 'CE' | 'TI' | 'NIT' | 'PP';
  numeroDocumento: string;
  nombres: string;
  apellidos: string;
  fechaNacimiento: Timestamp;
  genero: 'masculino' | 'femenino' | 'otro';
  estadoCivil: string;
  direccion: string;
  telefono: string;
  email: string;
  cargo: string;
  area: string;
  tipoContrato: 'indefinido' | 'fijo' | 'obra_labor' | 'prestacion_servicios';
  fechaIngreso: Timestamp;
  fechaRetiro: Timestamp | null;
  activo: boolean;
  eps: string;
  afp: string;
  arl: string;
  ccf: string;
  nivelEducativo: string;
  turno: 'diurno' | 'nocturno' | 'rotativo' | 'mixto';
  salarioBase: number;
  evaluacionMedicaVigente: boolean;
  fechaUltimaEvaluacionMedica: Timestamp | null;
  fechaProximaEvaluacionMedica: Timestamp | null;
  eppAsignados: EPPAsignado[];
  capacitacionesCompletadas: string[];
  restriccionesMedicas: string[];
  contactoEmergencia: ContactoEmergencia;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface EPPAsignado {
  id: string;
  nombre: string;
  tipo: string;
  fechaEntrega: Timestamp;
  fechaVencimiento: Timestamp | null;
  cantidadEntregada: number;
  firmaUrl: string | null;
  estado: 'vigente' | 'vencido' | 'devuelto';
}

export interface ContactoEmergencia {
  nombre: string;
  parentesco: string;
  telefono: string;
  direccion: string;
}

// ============================================================================
// DOCUMENTOS
// ============================================================================

export interface Documento {
  id: string;
  empresaId: string;
  moduloCodigo: ModuloCodigo | null;
  tipo: TipoDocumento;
  nombre: string;
  descripcion: string;
  url: string;
  formato: string;
  tamano: number;
  version: number;
  estado: 'borrador' | 'vigente' | 'obsoleto';
  etiquetas: string[];
  firmas: FirmaElectronica[];
  subidoPor: string;
  aprobadoPor: string | null;
  fechaAprobacion: Timestamp | null;
  fechaVencimiento: Timestamp | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface FirmaElectronica {
  userId: string;
  nombre: string;
  cargo: string;
  firmaUrl: string;
  fechaFirma: Timestamp;
  ip: string;
}

// ============================================================================
// ALERTAS
// ============================================================================

export interface Alerta {
  id: string;
  empresaId: string;
  tipo: TipoAlerta;
  moduloCodigo: ModuloCodigo | null;
  titulo: string;
  mensaje: string;
  prioridad: 'baja' | 'media' | 'alta' | 'critica';
  leida: boolean;
  resuelta: boolean;
  fechaVencimiento: Timestamp | null;
  referenciaId: string | null;
  referenciaTipo: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================================================
// ACTIVIDAD / AUDITORÍA
// ============================================================================

export interface Actividad {
  id: string;
  empresaId: string;
  tipo: TipoActividad;
  moduloCodigo: ModuloCodigo | null;
  descripcion: string;
  detalles: Record<string, unknown>;
  usuarioId: string;
  usuarioNombre: string;
  usuarioRole: UserRole;
  ip: string | null;
  createdAt: Timestamp;
}

// ============================================================================
// PLANTILLAS
// ============================================================================

export interface Plantilla {
  id: string;
  consultorId: string;
  tipo: TipoDocumento;
  nombre: string;
  descripcion: string;
  categoria: string;
  moduloCodigo: ModuloCodigo | null;
  contenido: Record<string, unknown>;
  formato: 'word' | 'excel' | 'pdf';
  esDefault: boolean;
  usoCount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================================================
// NOTIFICACIONES
// ============================================================================

export interface Notificacion {
  id: string;
  userId: string;
  titulo: string;
  mensaje: string;
  tipo: 'info' | 'warning' | 'success' | 'error';
  enlace: string | null;
  leida: boolean;
  createdAt: Timestamp;
}

// ============================================================================
// RESOLUCIÓN 0312
// ============================================================================

export interface Estandar0312 {
  id: string;
  numero: number;
  criterio: string;
  modo_verificacion: string;
  valorMaximo: number;
  fase: CicloPHVA;
  aplicaA: EmpresaTamano[];
  moduloRelacionado: ModuloCodigo | null;
  cumplido: boolean;
  valorObtenido: number;
  evidencia: string;
  observaciones: string;
}

export type EmpresaTamano =
  | 'menos_10_riesgo_i_ii_iii'
  | 'entre_11_50_riesgo_i_ii_iii'
  | 'mas_50_riesgo_i_ii_iii_iv_v';

// ============================================================================
// GTC-45 / MATRICES
// ============================================================================

export interface PeligroGTC45 {
  id: string;
  empresaId: string;
  proceso: string;
  zona: string;
  actividad: string;
  tareaRutinaria: boolean;
  clasificacionPeligro: string;
  descripcionPeligro: string;
  fuentePeligro: string;
  medioPeligro: string;
  individuoPeligro: string;
  efectosPosibles: string;
  controlesExistentes: ControlesExistentes;
  evaluacionRiesgo: EvaluacionRiesgo;
  valoracionRiesgo: ValoracionRiesgo;
  medidasIntervencion: MedidasIntervencion;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ControlesExistentes {
  fuente: string;
  medio: string;
  individuo: string;
}

export interface EvaluacionRiesgo {
  nivelDeficiencia: number; // ND
  nivelExposicion: number; // NE
  nivelProbabilidad: number; // NP = ND x NE
  interpretacionNP: string;
  nivelConsecuencia: number; // NC
  nivelRiesgo: number; // NR = NP x NC
  interpretacionNR: NivelRiesgo;
}

export interface ValoracionRiesgo {
  aceptabilidad: 'aceptable' | 'aceptable_con_control' | 'no_aceptable' | 'no_aceptable_significativo';
  criterioLegal: string;
  numeroExpuestos: number;
  peorConsecuencia: string;
  requiereAccionInmediata: boolean;
}

export interface MedidasIntervencion {
  eliminacion: string;
  sustitucion: string;
  controlIngenieria: string;
  controlAdministrativo: string;
  epp: string;
}

// ============================================================================
// INDICADORES
// ============================================================================

export interface IndicadorSST {
  id: string;
  empresaId: string;
  periodo: string; // 'YYYY-MM'
  tipo: 'frecuencia' | 'severidad' | 'mortalidad' | 'ausentismo' | 'prevalencia' | 'incidencia';
  nombre: string;
  formula: string;
  numerador: number;
  denominador: number;
  resultado: number;
  meta: number;
  cumpleMeta: boolean;
  observaciones: string;
  createdAt: Timestamp;
}

// ============================================================================
// ACCIDENTES E INCIDENTES
// ============================================================================

export interface AccidenteIncidente {
  id: string;
  empresaId: string;
  tipo: 'accidente_trabajo' | 'accidente_mortal' | 'incidente' | 'enfermedad_laboral';
  furat: string | null; // número FURAT
  fechaOcurrencia: Timestamp;
  horaOcurrencia: string;
  lugarOcurrencia: string;
  descripcion: string;
  trabajadorId: string;
  trabajadorNombre: string;
  cargo: string;
  area: string;
  diasIncapacidad: number;
  parteCuerpoAfectada: string;
  tipoLesion: string;
  agenteAccidente: string;
  mecanismoAccidente: string;
  investigado: boolean;
  reportadoARL: boolean;
  fechaReporteARL: Timestamp | null;
  causasInmediatas: string[];
  causasBasicas: string[];
  accionesCorrectivas: AccionCorrectiva[];
  evidencias: string[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface AccionCorrectiva {
  id: string;
  descripcion: string;
  responsable: string;
  fechaCompromiso: Timestamp;
  fechaCumplimiento: Timestamp | null;
  estado: 'pendiente' | 'en_proceso' | 'completada' | 'vencida';
  evidenciaUrl: string | null;
}

// ============================================================================
// CAPACITACIONES
// ============================================================================

export interface Capacitacion {
  id: string;
  empresaId: string;
  titulo: string;
  tema: string;
  objetivo: string;
  contenido: string;
  capacitador: string;
  capacitadorExterno: boolean;
  fechaProgramada: Timestamp;
  fechaEjecucion: Timestamp | null;
  duracionHoras: number;
  lugar: string;
  modalidad: 'presencial' | 'virtual' | 'mixta';
  estado: 'programada' | 'ejecutada' | 'cancelada' | 'reprogramada';
  asistentes: AsistenteCapacitacion[];
  evaluacion: boolean;
  materialUrl: string | null;
  actaUrl: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface AsistenteCapacitacion {
  personalId: string;
  nombre: string;
  cargo: string;
  asistio: boolean;
  firmaUrl: string | null;
  calificacion: number | null;
}

// ============================================================================
// INSPECCIONES
// ============================================================================

export interface Inspeccion {
  id: string;
  empresaId: string;
  tipo: TipoInspeccion;
  nombre: string;
  area: string;
  responsable: string;
  fechaProgramada: Timestamp;
  fechaEjecucion: Timestamp | null;
  estado: 'programada' | 'ejecutada' | 'cancelada';
  hallazgos: Hallazgo[];
  observaciones: string;
  evidenciaUrls: string[];
  firmaInspector: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Hallazgo {
  id: string;
  descripcion: string;
  clasificacion: 'conforme' | 'no_conforme' | 'observacion';
  prioridad: 'baja' | 'media' | 'alta' | 'critica';
  accionCorrectiva: string;
  responsable: string;
  fechaCompromiso: Timestamp;
  estado: 'abierto' | 'en_proceso' | 'cerrado';
  evidenciaUrl: string | null;
}

// ============================================================================
// CALENDARIO
// ============================================================================

export interface EventoCalendario {
  id: string;
  empresaId: string;
  titulo: string;
  descripcion: string;
  tipo: 'capacitacion' | 'inspeccion' | 'evaluacion_medica' | 'mantenimiento' | 'comite' | 'auditoria' | 'otro';
  fechaInicio: Timestamp;
  fechaFin: Timestamp;
  todoElDia: boolean;
  recordatorio: number | null; // días antes
  responsable: string;
  moduloCodigo: ModuloCodigo | null;
  color: string;
  recurrente: boolean;
  recurrencia: string | null;
  createdAt: Timestamp;
}

// ============================================================================
// AI CHAT
// ============================================================================

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  metadata: Record<string, unknown>;
  createdAt: Timestamp;
}

export interface ChatSession {
  id: string;
  empresaId: string;
  userId: string;
  tipo: 'consultor' | 'empresa';
  titulo: string;
  mensajesCount: number;
  ultimoMensaje: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================================================
// DASHBOARD & ANALYTICS
// ============================================================================

export interface DashboardKPI {
  label: string;
  valor: number | string;
  cambio: number | null;
  tendencia: 'up' | 'down' | 'neutral';
  icono: string;
  color: string;
}

export interface EmpresaResumen {
  empresaId: string;
  nombre: string;
  nit: string;
  sector: string;
  trabajadores: number;
  porcentajeAvance: number;
  nivelCumplimiento: NivelCumplimiento;
  alertasActivas: number;
  modulosPendientes: number;
  ultimaActividad: Timestamp;
}

// ============================================================================
// API & FORMS
// ============================================================================

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
  message: string | null;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface FilterOptions {
  search: string;
  estado: string;
  fechaInicio: string | null;
  fechaFin: string | null;
  orderBy: string;
  orderDirection: 'asc' | 'desc';
  page: number;
  pageSize: number;
}
