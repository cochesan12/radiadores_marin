// Datos del negocio. Los datos no confirmados se mantienen marcados como pendientes.
const NEGOCIO = {
  nombre: "Radiadores Marín",

  // Contacto confirmado
  telefono: "+527822435973",
  telefonoVisible: "782 243 5973",
  whatsapp: "527822435973",

  // Especialidad y tipos de vehículos confirmados
  especialidad: "Servicio, venta y reparación de radiadores y sistemas de enfriamiento",
  vehiculos: [
    "Automóviles",
    "Camionetas",
    "Camiones y tractocamiones",
    "Maquinaria",
    "Motores estacionarios"
  ],

  // El negocio cuenta con logotipo, pero el archivo no venía incluido en este ZIP.
  // Al agregarlo en assets/images/logo.png, cambiar logo a esa ruta.
  logo: "",
  favicon: "",

  // Dirección y horarios anteriores: visibles como provisionales hasta verificarlos.
  direccionVerificada: false,
  horarioVerificado: false,
  mapsUrl: "",
  mapsEmbed: "",
  direccion: "Carr. Costera del Golfo, Plan de Ayala, Poza Rica de Hidalgo, Veracruz, México",
  semana: "09:00 a 18:00",
  sabado: "09:30 a 18:00",

  // Agregar únicamente reseñas reales y autorizadas por sus autores.
  resenas: []
};
