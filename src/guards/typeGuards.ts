import { Estudiante, Ponente, RegistroParticipante } from '../types/interfaces';
import { TipoParticipante } from '../types/enums';

export function esEstudiante(participante: RegistroParticipante): participante is Estudiante {
  return typeof participante !== 'string' && 
         participante.tipo === TipoParticipante.ESTUDIANTE;
}

export function esPonente(participante: RegistroParticipante): participante is Ponente {
  return typeof participante !== 'string' && 
         participante.tipo === TipoParticipante.PONENTE;
}

