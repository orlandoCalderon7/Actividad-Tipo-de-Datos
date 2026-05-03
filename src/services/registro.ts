import { RegistroParticipante } from '../types/interfaces';
import { esEstudiante, esPonente } from '../guards/typeGuards';

export function registrarParticipante(participante: RegistroParticipante): string {
  
  if (typeof participante === 'string') {
    return `Registro rápido completado para: ${participante}`;
  }
  
  if (esEstudiante(participante)) {
    return `
 ¡Bienvenido Estudiante!
━━━━━━━━━━━━━━━━━━━━━━━━━
Nombre: ${participante.nombre}
Código: ${participante.codigo}
Carrera: ${participante.carrera}
Semestre: ${participante.semestre}
Cursos inscritos: ${participante.cursos.join(', ')}
━━━━━━━━━━━━━━━━━━━━━━━━━
¡Gracias por registrarte en el evento académico!
    `;
  }
  
  if (esPonente(participante)) {
    return `
¡Bienvenido!
━━━━━━━━━━━━━━━━━━━━━━━━━
Nombre: ${participante.nombre}
Especialidad: ${participante.especialidad}
Experiencia: ${participante.experiencia} años
Temas a presentar: ${participante.temas.join(', ')}
━━━━━━━━━━━━━━━━━━━━━━━━━
¡Agradecemos su participación como expositora!
    `;
  }
  
  return "Tipo de participante no reconocido";
}

