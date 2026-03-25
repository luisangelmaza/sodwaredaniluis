// ============================================================================
// SG-SST Manager — 60 Estándares de la Resolución 0312 de 2019
// Estándares Mínimos del SG-SST
// ============================================================================

import { type EmpresaTamano, type ModuloCodigo } from '@/types';

export interface EstandarResolucion0312 {
  id: string;
  numero: number;
  item: string;
  criterio: string;
  verificacion: string;
  valorMaximo: number;
  fase: string;
  ciclo: string;
  aplicaA: EmpresaTamano[];
  moduloRelacionado: ModuloCodigo | null;
}

export const ESTANDARES_0312: EstandarResolucion0312[] = [
  // === I. PLANEAR ===
  // 1. Recursos (10%)
  { id: 'e01', numero: 1, item: '1.1.1', criterio: 'Responsable del SG-SST', verificacion: 'Designación del responsable con curso de 50 horas y licencia vigente', valorMaximo: 0.5, fase: 'Recursos', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm01' },
  { id: 'e02', numero: 2, item: '1.1.2', criterio: 'Responsabilidades en SST', verificacion: 'Asignación de responsabilidades en SST a todos los niveles', valorMaximo: 0.5, fase: 'Recursos', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm02' },
  { id: 'e03', numero: 3, item: '1.1.3', criterio: 'Acta de conformación COPASST', verificacion: 'Acta de conformación, convocatoria y capacitación del COPASST/Vigía', valorMaximo: 0.5, fase: 'Recursos', ciclo: 'PLANEAR', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm05' },
  { id: 'e04', numero: 4, item: '1.1.4', criterio: 'Comité de Convivencia Laboral', verificacion: 'Conformación y funcionamiento del Comité de Convivencia', valorMaximo: 0.5, fase: 'Recursos', ciclo: 'PLANEAR', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm06' },
  { id: 'e05', numero: 5, item: '1.1.5', criterio: 'Programa de capacitación anual', verificacion: 'Plan anual de capacitación con cronograma y cobertura', valorMaximo: 2, fase: 'Recursos', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm07' },
  { id: 'e06', numero: 6, item: '1.1.6', criterio: 'Inducción y reinducción en SST', verificacion: 'Programa de inducción y reinducción ejecutado y con evaluación', valorMaximo: 2, fase: 'Recursos', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm08' },
  { id: 'e07', numero: 7, item: '1.1.7', criterio: 'Curso de 50 horas en SST', verificacion: 'Responsable con curso virtual de 50 horas actualizado', valorMaximo: 2, fase: 'Recursos', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm01' },
  { id: 'e08', numero: 8, item: '1.1.8', criterio: 'Presupuesto para el SG-SST', verificacion: 'Asignación de recursos financieros, técnicos y humanos', valorMaximo: 1, fase: 'Recursos', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm03' },
  { id: 'e09', numero: 9, item: '1.2.1', criterio: 'Afiliación al SGRL', verificacion: 'Afiliación al Sistema General de Riesgos Laborales', valorMaximo: 0.5, fase: 'Recursos', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm04' },
  { id: 'e10', numero: 10, item: '1.2.2', criterio: 'Pago de aportes', verificacion: 'Pago de pensión, EPS y ARL conforme a la ley', valorMaximo: 0.5, fase: 'Recursos', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm04' },
  // 2. Gestión Integral del SG-SST (15%)
  { id: 'e11', numero: 11, item: '2.1.1', criterio: 'Política del SG-SST', verificacion: 'Política firmada, fechada, comunicada y publicada', valorMaximo: 1, fase: 'Gestión Integral', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm09' },
  { id: 'e12', numero: 12, item: '2.2.1', criterio: 'Objetivos del SG-SST', verificacion: 'Objetivos claros, medibles y cuantificables', valorMaximo: 1, fase: 'Gestión Integral', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm10' },
  { id: 'e13', numero: 13, item: '2.3.1', criterio: 'Evaluación inicial del SG-SST', verificacion: 'Evaluación inicial identificando prioridades en SST', valorMaximo: 1, fase: 'Gestión Integral', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm11' },
  { id: 'e14', numero: 14, item: '2.4.1', criterio: 'Plan de trabajo anual', verificacion: 'Plan anual con metas, responsables y cronograma firmado', valorMaximo: 2, fase: 'Gestión Integral', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm12' },
  { id: 'e15', numero: 15, item: '2.5.1', criterio: 'Archivo y retención documental', verificacion: 'Sistema de archivo y retención de documentos del SG-SST', valorMaximo: 2, fase: 'Gestión Integral', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm13' },
  { id: 'e16', numero: 16, item: '2.6.1', criterio: 'Rendición de cuentas', verificacion: 'Rendición de cuentas anual en SST documentada', valorMaximo: 1, fase: 'Gestión Integral', ciclo: 'PLANEAR', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm02' },
  { id: 'e17', numero: 17, item: '2.7.1', criterio: 'Matriz legal', verificacion: 'Normograma actualizado y disponible', valorMaximo: 2, fase: 'Gestión Integral', ciclo: 'PLANEAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm14' },
  { id: 'e18', numero: 18, item: '2.8.1', criterio: 'Mecanismos de comunicación', verificacion: 'Procedimiento de comunicación interna y externa en SST', valorMaximo: 1, fase: 'Gestión Integral', ciclo: 'PLANEAR', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm15' },
  { id: 'e19', numero: 19, item: '2.9.1', criterio: 'Adquisiciones y contratación', verificacion: 'Procedimientos de SST para proveedores y contratistas', valorMaximo: 1, fase: 'Gestión Integral', ciclo: 'PLANEAR', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm16' },
  { id: 'e20', numero: 20, item: '2.10.1', criterio: 'Gestión del cambio', verificacion: 'Evaluación del impacto de cambios en SST', valorMaximo: 1, fase: 'Gestión Integral', ciclo: 'PLANEAR', aplicaA: ['mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: null },
  // === II. HACER ===
  // 3. Gestión de la Salud (20%)
  { id: 'e21', numero: 21, item: '3.1.1', criterio: 'Descripción sociodemográfica', verificacion: 'Perfil sociodemográfico actualizado anualmente', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm17' },
  { id: 'e22', numero: 22, item: '3.1.2', criterio: 'Actividades de PYP', verificacion: 'Actividades de promoción y prevención en salud', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm18' },
  { id: 'e23', numero: 23, item: '3.1.3', criterio: 'Información al médico evaluador', verificacion: 'Profesiograma con información para evaluaciones médicas', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm19' },
  { id: 'e24', numero: 24, item: '3.1.4', criterio: 'Evaluaciones médicas ocupacionales', verificacion: 'Evaluaciones de ingreso, periódicas y retiro realizadas', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm19' },
  { id: 'e25', numero: 25, item: '3.1.5', criterio: 'Custodia de historias clínicas', verificacion: 'Garantía de custodia y confidencialidad', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm19' },
  { id: 'e26', numero: 26, item: '3.1.6', criterio: 'Restricciones y recomendaciones', verificacion: 'Seguimiento a restricciones y recomendaciones médico-laborales', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm19' },
  { id: 'e27', numero: 27, item: '3.1.7', criterio: 'Estilos de vida saludable', verificacion: 'Programa de prevención tabaquismo, alcoholismo y SPA', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm20' },
  { id: 'e28', numero: 28, item: '3.1.8', criterio: 'Agua potable, servicios sanitarios', verificacion: 'Suministro de agua potable y servicios sanitarios', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: null },
  { id: 'e29', numero: 29, item: '3.1.9', criterio: 'Eliminación de residuos', verificacion: 'Recolección, tratamiento y disposición de residuos', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: null },
  { id: 'e30', numero: 30, item: '3.2.1', criterio: 'Reporte de AT y EL', verificacion: 'Reporte de accidentes de trabajo y enfermedades laborales a ARL', valorMaximo: 2, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm21' },
  { id: 'e31', numero: 31, item: '3.2.2', criterio: 'Investigación de AT y EL', verificacion: 'Investigación de incidentes, AT y EL con metodología', valorMaximo: 2, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm22' },
  { id: 'e32', numero: 32, item: '3.2.3', criterio: 'Registro y análisis estadístico', verificacion: 'Estadísticas de AT, EL, ausentismo y mortalidad', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm23' },
  { id: 'e33', numero: 33, item: '3.3.1', criterio: 'Frecuencia accidentalidad', verificacion: 'Medición de frecuencia de accidentalidad', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm24' },
  { id: 'e34', numero: 34, item: '3.3.2', criterio: 'Severidad accidentalidad', verificacion: 'Medición de severidad de accidentalidad', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm24' },
  { id: 'e35', numero: 35, item: '3.3.3', criterio: 'Proporción de AT mortales', verificacion: 'Cálculo de proporción de AT con consecuencia mortal', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm24' },
  { id: 'e36', numero: 36, item: '3.3.4', criterio: 'Prevalencia enfermedad laboral', verificacion: 'Cálculo de prevalencia de enfermedad laboral', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm24' },
  { id: 'e37', numero: 37, item: '3.3.5', criterio: 'Incidencia enfermedad laboral', verificacion: 'Cálculo de incidencia de enfermedad laboral', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm24' },
  { id: 'e38', numero: 38, item: '3.3.6', criterio: 'Ausentismo por causa médica', verificacion: 'Medición del ausentismo por incapacidad médica', valorMaximo: 1, fase: 'Gestión Salud', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm24' },
  // 4. Gestión de Peligros y Riesgos (30%)
  { id: 'e39', numero: 39, item: '4.1.1', criterio: 'Metodología para IPER', verificacion: 'Metodología para identificación de peligros, evaluación y valoración de riesgos', valorMaximo: 4, fase: 'Gestión Peligros', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm25' },
  { id: 'e40', numero: 40, item: '4.1.2', criterio: 'Identificación de peligros', verificacion: 'Identificación de peligros con participación de trabajadores', valorMaximo: 4, fase: 'Gestión Peligros', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm25' },
  { id: 'e41', numero: 41, item: '4.1.3', criterio: 'Evaluación y valoración de riesgos', verificacion: 'Evaluación de riesgos: NR = NP x NC con clasificación', valorMaximo: 3, fase: 'Gestión Peligros', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm26' },
  { id: 'e42', numero: 42, item: '4.1.4', criterio: 'Actualización de IPER', verificacion: 'Actualización anual de la IPER o cuando ocurran cambios', valorMaximo: 4, fase: 'Gestión Peligros', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm26' },
  { id: 'e43', numero: 43, item: '4.2.1', criterio: 'Controles para peligros/riesgos', verificacion: 'Implementación de medidas de prevención y control', valorMaximo: 2.5, fase: 'Gestión Peligros', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm27' },
  { id: 'e44', numero: 44, item: '4.2.2', criterio: 'Procedimientos e instructivos', verificacion: 'Procedimientos, instructivos y fichas técnicas', valorMaximo: 2.5, fase: 'Gestión Peligros', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm28' },
  { id: 'e45', numero: 45, item: '4.2.3', criterio: 'Inspecciones a instalaciones', verificacion: 'Inspecciones sistemáticas a instalaciones y equipos', valorMaximo: 2.5, fase: 'Gestión Peligros', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm29' },
  { id: 'e46', numero: 46, item: '4.2.4', criterio: 'Mantenimiento periódico', verificacion: 'Programa de mantenimiento preventivo y correctivo', valorMaximo: 2.5, fase: 'Gestión Peligros', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm30' },
  { id: 'e47', numero: 47, item: '4.2.5', criterio: 'Entrega de EPP', verificacion: 'Suministro de EPP y registro de entrega con firma', valorMaximo: 2.5, fase: 'Gestión Peligros', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm31' },
  { id: 'e48', numero: 48, item: '4.2.6', criterio: 'Plan de prevención y emergencias', verificacion: 'Plan de prevención, preparación y respuesta ante emergencias', valorMaximo: 5, fase: 'Gestión Peligros', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm27' },
  // === III. VERIFICAR ===
  // 5. Verificación del SG-SST (5%)
  { id: 'e49', numero: 49, item: '5.1.1', criterio: 'Gestión de resultados del SG-SST', verificacion: 'Indicadores de estructura, proceso y resultado', valorMaximo: 1.25, fase: 'Verificación', ciclo: 'VERIFICAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm32' },
  { id: 'e50', numero: 50, item: '5.1.2', criterio: 'Auditoría anual', verificacion: 'Auditoría anual del SG-SST (alcance, programa, informe)', valorMaximo: 1.25, fase: 'Verificación', ciclo: 'VERIFICAR', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm32' },
  { id: 'e51', numero: 51, item: '5.1.3', criterio: 'Revisión alta dirección', verificacion: 'Revisión anual por la alta dirección, resultados y alcance', valorMaximo: 1.25, fase: 'Verificación', ciclo: 'VERIFICAR', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm32' },
  { id: 'e52', numero: 52, item: '5.1.4', criterio: 'Investigación de accidentes', verificacion: 'Investigación de incidentes, AT y EL documentada', valorMaximo: 1.25, fase: 'Verificación', ciclo: 'VERIFICAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm22' },
  // === IV. ACTUAR ===
  // 6. Mejoramiento (10%)
  { id: 'e53', numero: 53, item: '6.1.1', criterio: 'Acciones preventivas y correctivas', verificacion: 'Implementación de acciones de mejora continua', valorMaximo: 2.5, fase: 'Mejoramiento', ciclo: 'ACTUAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: null },
  { id: 'e54', numero: 54, item: '6.1.2', criterio: 'Acciones de mejora (auditoría)', verificacion: 'Acciones resultado de la auditoría y revisión', valorMaximo: 2.5, fase: 'Mejoramiento', ciclo: 'ACTUAR', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: null },
  { id: 'e55', numero: 55, item: '6.1.3', criterio: 'Acciones de mejora (revisión dirección)', verificacion: 'Acciones derivadas de la revisión por la dirección', valorMaximo: 2.5, fase: 'Mejoramiento', ciclo: 'ACTUAR', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: null },
  { id: 'e56', numero: 56, item: '6.1.4', criterio: 'Plan de mejoramiento', verificacion: 'Plan de mejoramiento implementado con acciones y responsables', valorMaximo: 2.5, fase: 'Mejoramiento', ciclo: 'ACTUAR', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: null },
  // Estándares adicionales específicos
  { id: 'e57', numero: 57, item: '7.1.1', criterio: 'Brigada de emergencia', verificacion: 'Conformación, capacitación y dotación de la brigada', valorMaximo: 5, fase: 'Gestión Amenazas', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm27' },
  { id: 'e58', numero: 58, item: '7.1.2', criterio: 'Identificación de amenazas', verificacion: 'Análisis de vulnerabilidad e identificación de amenazas', valorMaximo: 5, fase: 'Gestión Amenazas', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm27' },
  { id: 'e59', numero: 59, item: '7.1.3', criterio: 'Simulacros', verificacion: 'Realización de simulacros al menos una vez al año', valorMaximo: 5, fase: 'Gestión Amenazas', ciclo: 'HACER', aplicaA: ['menos_10_riesgo_i_ii_iii','entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm27' },
  { id: 'e60', numero: 60, item: '7.1.4', criterio: 'Señalización y demarcación', verificacion: 'Plan de señalización y demarcación de áreas', valorMaximo: 5, fase: 'Gestión Amenazas', ciclo: 'HACER', aplicaA: ['entre_11_50_riesgo_i_ii_iii','mas_50_riesgo_i_ii_iii_iv_v'], moduloRelacionado: 'm29' },
];

/** Calcular puntaje máximo según tamaño de empresa */
export function getPuntajeMaximo(tamano: EmpresaTamano): number {
  return ESTANDARES_0312
    .filter((e) => e.aplicaA.includes(tamano))
    .reduce((sum, e) => sum + e.valorMaximo, 0);
}

/** Obtener nivel de cumplimiento según puntaje */
export function getNivelCumplimiento(puntaje: number): { nivel: string; color: string; descripcion: string } {
  if (puntaje < 60) {
    return { nivel: 'Crítico', color: 'red', descripcion: 'El SG-SST requiere intervención inmediata. Valoración crítica.' };
  } else if (puntaje < 85) {
    return { nivel: 'Moderadamente Aceptable', color: 'yellow', descripcion: 'Es necesario implementar un plan de mejoramiento.' };
  } else {
    return { nivel: 'Aceptable', color: 'green', descripcion: 'El SG-SST cumple con los estándares mínimos.' };
  }
}

/** Obtener estándares por módulo */
export function getEstandaresByModulo(moduloCodigo: ModuloCodigo): EstandarResolucion0312[] {
  return ESTANDARES_0312.filter((e) => e.moduloRelacionado === moduloCodigo);
}
