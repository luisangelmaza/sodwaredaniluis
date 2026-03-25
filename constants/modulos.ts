// ============================================================================
// SG-SST Manager — Definición de los 32 Módulos SG-SST
// Basado en Resolución 0312 de 2019 y Decreto 1072 de 2015
// ============================================================================

import { type ModuloDefinicion, type ModuloCodigo, type CicloPHVA } from '@/types';

export const CICLOS_PHVA: Record<CicloPHVA, { nombre: string; color: string; icono: string }> = {
  planear: { nombre: 'Planear', color: 'bg-blue-500', icono: 'ClipboardList' },
  hacer: { nombre: 'Hacer', color: 'bg-green-500', icono: 'Hammer' },
  verificar: { nombre: 'Verificar', color: 'bg-amber-500', icono: 'SearchCheck' },
  actuar: { nombre: 'Actuar', color: 'bg-red-500', icono: 'RotateCcw' },
};

export const MODULOS_SGSST: ModuloDefinicion[] = [
  // ====== CICLO PLANEAR (M01 - M12) ======
  { codigo: 'm01', nombre: 'Responsable del SG-SST', descripcion: 'Designación del responsable del SG-SST con formación, curso de 50 horas y licencia vigente.', ciclo: 'planear', icono: 'UserCheck', estandaresRelacionados: ['1.1.1','1.1.2','1.1.3','1.1.4'], peso: 4 },
  { codigo: 'm02', nombre: 'Responsabilidades por Cargo', descripcion: 'Asignación de responsabilidades en SST a todos los niveles, rendición de cuentas anual.', ciclo: 'planear', icono: 'Users', estandaresRelacionados: ['1.1.5','1.1.6'], peso: 2 },
  { codigo: 'm03', nombre: 'Recursos y Presupuesto SST', descripcion: 'Asignación de recursos financieros, técnicos y humanos para el SG-SST.', ciclo: 'planear', icono: 'DollarSign', estandaresRelacionados: ['1.1.7','1.1.8'], peso: 3 },
  { codigo: 'm04', nombre: 'Afiliaciones (ARL, EPS, AFP, CCF)', descripcion: 'Gestión de afiliaciones al SGRL de todos los trabajadores.', ciclo: 'planear', icono: 'ShieldCheck', estandaresRelacionados: ['1.2.1','1.2.2'], peso: 2 },
  { codigo: 'm05', nombre: 'COPASST / Vigía SST', descripcion: 'Conformación y funcionamiento del COPASST o Vigía de SST.', ciclo: 'planear', icono: 'UsersRound', estandaresRelacionados: ['1.1.3','2.4.1'], peso: 2 },
  { codigo: 'm06', nombre: 'Comité de Convivencia Laboral', descripcion: 'Conformación y gestión del Comité de Convivencia Laboral (Res. 652/2012).', ciclo: 'planear', icono: 'Handshake', estandaresRelacionados: ['1.1.4'], peso: 2 },
  { codigo: 'm07', nombre: 'Programa de Capacitación', descripcion: 'Plan anual de capacitación en SST con evidencias y evaluación.', ciclo: 'planear', icono: 'GraduationCap', estandaresRelacionados: ['1.2.1','1.2.2'], peso: 3 },
  { codigo: 'm08', nombre: 'Inducción y Reinducción', descripcion: 'Programa de inducción y reinducción en SST para trabajadores y contratistas.', ciclo: 'planear', icono: 'BookOpen', estandaresRelacionados: ['1.2.1'], peso: 2 },
  { codigo: 'm09', nombre: 'Política del SG-SST', descripcion: 'Establecimiento, publicación y comunicación de la Política de SST.', ciclo: 'planear', icono: 'FileText', estandaresRelacionados: ['2.1.1'], peso: 1 },
  { codigo: 'm10', nombre: 'Objetivos y Metas', descripcion: 'Definición de objetivos medibles, cuantificables y coherentes con la política.', ciclo: 'planear', icono: 'Target', estandaresRelacionados: ['2.2.1'], peso: 1 },
  { codigo: 'm11', nombre: 'Evaluación Inicial del SG-SST', descripcion: 'Diagnóstico de condiciones de salud y trabajo como línea base.', ciclo: 'planear', icono: 'ClipboardCheck', estandaresRelacionados: ['2.3.1'], peso: 1 },
  { codigo: 'm12', nombre: 'Plan de Trabajo Anual', descripcion: 'Plan de trabajo anual con metas, responsables, recursos y cronograma.', ciclo: 'planear', icono: 'CalendarDays', estandaresRelacionados: ['2.4.1'], peso: 2 },
  // ====== CICLO HACER (M13 - M28) ======
  { codigo: 'm13', nombre: 'Gestión Documental', descripcion: 'Control de documentos y registros del SG-SST.', ciclo: 'hacer', icono: 'FolderOpen', estandaresRelacionados: ['2.5.1'], peso: 2 },
  { codigo: 'm14', nombre: 'Matriz Legal', descripcion: 'Identificación y actualización de requisitos legales aplicables en SST.', ciclo: 'hacer', icono: 'Scale', estandaresRelacionados: ['2.6.1'], peso: 2 },
  { codigo: 'm15', nombre: 'Comunicaciones', descripcion: 'Plan de comunicación interna y externa en SST.', ciclo: 'hacer', icono: 'MessageSquare', estandaresRelacionados: ['2.7.1'], peso: 1 },
  { codigo: 'm16', nombre: 'Gestión de Proveedores y Contratistas', descripcion: 'Procedimientos SST para selección y control de proveedores.', ciclo: 'hacer', icono: 'Building2', estandaresRelacionados: ['2.8.1'], peso: 2 },
  { codigo: 'm17', nombre: 'Perfil Sociodemográfico', descripcion: 'Caracterización sociodemográfica de los trabajadores.', ciclo: 'hacer', icono: 'PieChart', estandaresRelacionados: ['3.1.1'], peso: 1 },
  { codigo: 'm18', nombre: 'Promoción y Prevención en Salud', descripcion: 'Actividades de promoción y prevención: pausas activas, vacunación, etc.', ciclo: 'hacer', icono: 'HeartPulse', estandaresRelacionados: ['3.1.2','3.1.3'], peso: 2 },
  { codigo: 'm19', nombre: 'Evaluaciones Médicas Ocupacionales', descripcion: 'Gestión de evaluaciones médicas: ingreso, periódicas y retiro.', ciclo: 'hacer', icono: 'Stethoscope', estandaresRelacionados: ['3.1.4','3.1.5','3.1.6'], peso: 3 },
  { codigo: 'm20', nombre: 'Estilos de Vida y Entornos Saludables', descripcion: 'Prevención de consumo de sustancias y promoción de vida saludable.', ciclo: 'hacer', icono: 'Leaf', estandaresRelacionados: ['3.1.7'], peso: 1 },
  { codigo: 'm21', nombre: 'FURAT — Reporte de Accidentes', descripcion: 'Registro y reporte de accidentes e incidentes vía FURAT.', ciclo: 'hacer', icono: 'AlertTriangle', estandaresRelacionados: ['3.2.1','3.2.2'], peso: 3 },
  { codigo: 'm22', nombre: 'Investigación de Accidentes', descripcion: 'Investigación conforme a Resolución 1401 de 2007.', ciclo: 'hacer', icono: 'Search', estandaresRelacionados: ['3.2.3'], peso: 3 },
  { codigo: 'm23', nombre: 'Estadísticas de Accidentalidad', descripcion: 'Registro y análisis estadístico de accidentalidad laboral.', ciclo: 'hacer', icono: 'BarChart3', estandaresRelacionados: ['3.3.1'], peso: 2 },
  { codigo: 'm24', nombre: 'Indicadores de Seguridad (IF, IS, ILI)', descripcion: 'Cálculo de IF, IS, ILI con metas anuales.', ciclo: 'hacer', icono: 'TrendingUp', estandaresRelacionados: ['3.3.2','3.3.3','3.3.4','3.3.5','3.3.6'], peso: 3 },
  { codigo: 'm25', nombre: 'Identificación de Peligros (GTC-45)', descripcion: 'Identificación de peligros con metodología GTC-45.', ciclo: 'hacer', icono: 'Radar', estandaresRelacionados: ['4.1.1','4.1.2'], peso: 4 },
  { codigo: 'm26', nombre: 'Matriz de Riesgos', descripcion: 'Matriz IPER: NR = NP × NC, clasificación I/II/III/IV.', ciclo: 'hacer', icono: 'Grid3x3', estandaresRelacionados: ['4.1.3','4.1.4'], peso: 4 },
  { codigo: 'm27', nombre: 'Controles de Riesgo', descripcion: 'Medidas de control: eliminación, sustitución, ingeniería, admin, EPP.', ciclo: 'hacer', icono: 'Shield', estandaresRelacionados: ['4.2.1','4.2.2','4.2.3','4.2.4','4.2.5','4.2.6'], peso: 4 },
  { codigo: 'm28', nombre: 'Procedimientos e Instructivos', descripcion: 'Procedimientos de trabajo seguro con control de versiones.', ciclo: 'hacer', icono: 'BookMarked', estandaresRelacionados: ['4.2.5'], peso: 2 },
  // ====== CICLO VERIFICAR (M29 - M32) ======
  { codigo: 'm29', nombre: 'Inspecciones de Seguridad', descripcion: 'Programa de inspecciones locativas, eléctricas, equipos y EPP.', ciclo: 'verificar', icono: 'ClipboardSearch', estandaresRelacionados: ['5.1.1','5.1.2'], peso: 3 },
  { codigo: 'm30', nombre: 'Mantenimiento de Equipos', descripcion: 'Mantenimiento preventivo, correctivo y predictivo.', ciclo: 'verificar', icono: 'Wrench', estandaresRelacionados: ['5.1.2'], peso: 2 },
  { codigo: 'm31', nombre: 'Entrega de EPP', descripcion: 'Gestión de EPP: entrega, registro, vencimientos, capacitación.', ciclo: 'verificar', icono: 'HardHat', estandaresRelacionados: ['4.2.4'], peso: 3 },
  { codigo: 'm32', nombre: 'Indicadores del SG-SST', descripcion: 'Indicadores de estructura, proceso y resultado del SG-SST.', ciclo: 'verificar', icono: 'Activity', estandaresRelacionados: ['6.1.1','6.1.2','6.1.3','6.1.4'], peso: 3 },
];

export function getModuloByCodigo(codigo: ModuloCodigo): ModuloDefinicion | undefined {
  return MODULOS_SGSST.find((m) => m.codigo === codigo);
}

export function getModulosByCiclo(ciclo: CicloPHVA): ModuloDefinicion[] {
  return MODULOS_SGSST.filter((m) => m.ciclo === ciclo);
}

export const PESO_TOTAL_MODULOS = MODULOS_SGSST.reduce((sum, m) => sum + m.peso, 0);

export const MODULOS_MAP: Record<ModuloCodigo, ModuloDefinicion> = MODULOS_SGSST.reduce(
  (acc, m) => { acc[m.codigo] = m; return acc; },
  {} as Record<ModuloCodigo, ModuloDefinicion>
);
