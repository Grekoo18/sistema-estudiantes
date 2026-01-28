interface IEstudiante {
  id: number;
  nombre: string;
  edad: number;
  carrera: string;
  activo: boolean;
  promedio: number;
}

interface IResultado<T> {
  ok: boolean;
  mensaje: string;
  data?: T;
}


class Estudiante implements IEstudiante {
  id: number;
  nombre: string;
  edad: number;
  carrera: string;
  activo: boolean;
  promedio: number;

  constructor(
    id: number,
    nombre: string,
    edad: number,
    carrera: string,
    promedio: number,
    activo: boolean = true
  ) {
    this.id = id;
    this.nombre = nombre;
    this.edad = edad;
    this.carrera = carrera;
    this.promedio = promedio;
    this.activo = activo;
  }
}

class SistemaEstudiantes {
  private estudiantes: Estudiante[] = [];

  agregar(est: Estudiante): IResultado<Estudiante> {
    // Validar ID repetido
    for (let e of this.estudiantes) {
      if (e.id === est.id) {
        return { ok: false, mensaje: "ID repetido" };
      }
    }

    // Validar edad
    if (est.edad < 15 || est.edad > 80) {
      return { ok: false, mensaje: "Edad no válida" };
    }

    // Validar promedio
    if (est.promedio < 0 || est.promedio > 10) {
      return { ok: false, mensaje: "Promedio no válido" };
    }

    this.estudiantes.push(est);
    return { ok: true, mensaje: "Estudiante agregado", data: est };
  }

  listar(): Estudiante[] {
    return this.estudiantes;
  }

  buscarPorId(id: number): IResultado<Estudiante> {
    for (let est of this.estudiantes) {
      if (est.id === id) {
        return { ok: true, mensaje: "Estudiante encontrado", data: est };
      }
    }
    return { ok: false, mensaje: "Estudiante no encontrado" };
  }

  actualizarPromedio(id: number, nuevoPromedio: number): IResultado<Estudiante> {
    if (nuevoPromedio < 0 || nuevoPromedio > 10) {
      return { ok: false, mensaje: "Promedio no válido" };
    }

    for (let est of this.estudiantes) {
      if (est.id === id) {
        est.promedio = nuevoPromedio;
        return { ok: true, mensaje: "Promedio actualizado", data: est };
      }
    }
    return { ok: false, mensaje: "Estudiante no encontrado" };
  }

  cambiarEstado(id: number, activo: boolean): IResultado<Estudiante> {
    for (let est of this.estudiantes) {
      if (est.id === id) {
        est.activo = activo;
        return { ok: true, mensaje: "Estado actualizado", data: est };
      }
    }
    return { ok: false, mensaje: "Estudiante no encontrado" };
  }

  listarActivos(): Estudiante[] {
    const activos: Estudiante[] = [];
    for (let est of this.estudiantes) {
      if (est.activo) {
        activos.push(est);
      }
    }
    return activos;
  }

  promedioGeneral(): number {
    if (this.estudiantes.length === 0) return 0;

    let suma = 0;
    for (let est of this.estudiantes) {
      suma += est.promedio;
    }
    return suma / this.estudiantes.length;
  }
}

function mostrarMenu(): void {
  console.log("SISTEMA DE ESTUDIANTES");
  console.log("1. Agregar estudiante");
  console.log("2. Listar estudiantes");
  console.log("3. Buscar por ID");
  console.log("4. Actualizar promedio");
  console.log("5. Cambiar estado");
  console.log("=================================");
}

function ejecutarDemo(sistema: SistemaEstudiantes): void {
  console.log("\n--- AGREGANDO ESTUDIANTES ---");

  console.log(
    sistema.agregar(new Estudiante(1, "Sofia", 20, "Sistemas", 8.5))
  );
  console.log(
    sistema.agregar(new Estudiante(2, "Paula", 22, "Contabilidad", 7.8))
  );
  console.log(
    sistema.agregar(new Estudiante(3, "Katy", 19, "Derecho", 9.2))
  );

  console.log("\n--- LISTA DE ESTUDIANTES ---");
  console.log(sistema.listar());

  console.log("\n--- BUSCAR ESTUDIANTE ID 2 ---");
  console.log(sistema.buscarPorId(2));

  console.log("\n--- ACTUALIZAR PROMEDIO ID 1 ---");
  console.log(sistema.actualizarPromedio(1, 9.0));

  console.log("\n--- CAMBIAR ESTADO A INACTIVO ID 2 ---");
  console.log(sistema.cambiarEstado(2, false));

  console.log("\n--- LISTAR SOLO ACTIVOS ---");
  console.log(sistema.listarActivos());

  console.log("\n--- PROMEDIO GENERAL ---");
  console.log(sistema.promedioGeneral());
}


mostrarMenu();

const sistema = new SistemaEstudiantes();
ejecutarDemo(sistema);
