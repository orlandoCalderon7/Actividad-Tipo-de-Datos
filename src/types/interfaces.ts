import { TipoParticipante, AreaEstudio } from './enums';

export interface Estudiante {
  tipo: TipoParticipante.ESTUDIANTE;
  nombre: string;
  edad: number;
  codigo: string;
  carrera: AreaEstudio;
  semestre: number;
  cursos: string[];
}

export interface Ponente {
  tipo: TipoParticipante.PONENTE;
  nombre: string;
  edad: number;
  especialidad: AreaEstudio;
  temas: string[];
  experiencia: number;
}

export type RegistroParticipante = Estudiante | Ponente | string;
