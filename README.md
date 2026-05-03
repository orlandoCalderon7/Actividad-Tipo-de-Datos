# Sistema de Registro de Participantes en Eventos

Sistema desarrollado en **TypeScript** para gestionar el registro de participantes (estudiantes y ponentes) en eventos académicos. Implementa conceptos avanzados como **Type Guards**, **Union Types**, **Enums** e **Interfaces**.

---


## Características Principales

**Type Guards** - Validación segura de tipos en tiempo de ejecución  
**Union Types** - Flexibilidad para múltiples tipos de datos  
**Enumeraciones** - Definición de conjuntos de valores constantes  
**Interfaces Tipadas** - Estructura de datos clara y segura  
**Strict Mode** - Verificación estricta de tipos habilitada  
**Separación de Responsabilidades** - Arquitectura modular y escalable

---

## Estructura del Proyecto

Actividad-Tipo-de-Datos/
├── src/
│   ├── index.ts              # Punto de entrada principal
│   ├── types/
│   │   ├── enums.ts         # Enumeraciones (TipoParticipante, AreaEstudio)
│   │   └── interfaces.ts    # Interfaces (Estudiante, Ponente)
│   ├── guards/
│   │   └── typeGuards.ts    # Type Guards para validación de tipos
│   └── services/
│       └── registro.ts      # Lógica de registro de participantes
├── .gitignore               # Archivos ignorados por Git
├── package.json             # Configuración del proyecto
├── package-lock.json        # Versiones exactas de dependencias
├── tsconfig.json            # Configuración del compilador TypeScript
└── README.md                # Este archivo


---

### **Requisitos Previos**

- **Node.js** versión 16 o superior ([Descargar](https://nodejs.org/))
- **npm** (incluido con Node.js)
- **Git** ([Descargar](https://git-scm.com/))

### **Instalación**

```bash
# 1. Clonar el repositorio
git clone https://github.com/orlandoCalderon7/Actividad-Tipo-de-Datos.git

# 2. Navegar al directorio
cd Actividad-Tipo-de-Datos

# 3. Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

### **Tecnologías Utilizadas**

Tecnología	Versión	Descripción
TypeScript	6.0.3	Lenguaje principal con tipado estático
Node.js	    16+	    Entorno de ejecución JavaScript
ts-node	    10.9.2	Ejecución directa de TypeScript
nodemon	    3.1.14	Auto-recarga en desarrollo

### **Propósito Académico**

Este proyecto fue desarrollado como parte de:

Institución: Zegel IPAE
Ciclo: 4to Ciclo
Curso: Desarrollo de Interfaces
Semana: 3
Tema: TypeScript - Type Guards y Union Types
Grupo: Grupo 3
