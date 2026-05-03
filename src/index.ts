
import { Estudiante, Ponente } from './types/interfaces';
import { TipoParticipante, AreaEstudio } from './types/enums';
import { registrarParticipante } from './services/registro';

console.log('=== SISTEMA DE REGISTRO DE PARTICIPANTES ===\n');



// Ejemplo 1: Estudiante
console.log('\n--- Registro de Estudiante ---');
const estudiante1: Estudiante = {
  tipo: TipoParticipante.ESTUDIANTE,
  nombre: "María García",
  edad: 20,
  codigo: "2021-0234",
  carrera: AreaEstudio.INFORMATICA,
  semestre: 6,
  cursos: ["TypeScript"]
};
console.log(registrarParticipante(estudiante1));

// Ejemplo 2: Ponente
console.log('\n--- Registro de Ponente ---');
const ponente1: Ponente = {
  tipo: TipoParticipante.PONENTE,
  nombre: "Ing. Micaela Suarez",
  edad: 45,
  especialidad: AreaEstudio.INFORMATICA,
  temas: ["DESARROLLO DE INTERFACES"],
  experiencia: 10
};
console.log(registrarParticipante(ponente1));

// Ejemplo 3: Otro estudiante
console.log('\n--- Otro Estudiante ---');
const estudiante2: Estudiante = {
  tipo: TipoParticipante.ESTUDIANTE,
  nombre: "Elmer Querevalu",
  edad: 27,
  codigo: "pi75741136",
  carrera: AreaEstudio.INFORMATICA,
  semestre: 8,
  cursos: ["Interfaces"]
};
console.log(registrarParticipante(estudiante2));

