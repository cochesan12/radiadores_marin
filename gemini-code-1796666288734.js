const TALLER_DATA = {
  // Números de WhatsApp de ejemplo (cámbialos por los reales en formato 521 + 10 dígitos)
  whatsappNumbers: [
    { label: "Taller / Mostrador", display: "782 000 0001", phone: "5217820000001" },
    { label: "Mayoreo y Refacciones", display: "782 000 0002", phone: "5217820000002" }
  ],

  serviciosTaller: [
    { id: "sondeo", nombre: "Sondeo de radiador", desc: "Limpieza interna de panal y destape de conductos" },
    { id: "reparacion", nombre: "Reparación de radiador", desc: "Detección y sellado de fugas con prueba de presión" },
    { id: "cambio-tapa", nombre: "Cambio de tapa plástica", desc: "Sustitución y engargolado de cabezal plástico" },
    { id: "cambio-radiador", nombre: "Cambio de radiador", desc: "Desmontaje e instalación de radiador nuevo" },
    { id: "mantenimiento", nombre: "Mantenimiento preventivo", desc: "Lavado de sistema y cambio de anticongelante" }
  ],

  // Marcas y modelos reales con códigos de ejemplo
  vehiculos: {
    Nissan: {
      "2018 - 2024": ["Versa", "March", "NP300 Frontier", "Sentra"],
      "2010 - 2017": ["Tsuru", "Tiida", "Urvan NV350", "X-Trail"]
    },
    Chevrolet: {
      "2018 - 2024": ["Aveo", "Onix", "Beat", "Silverado"],
      "2010 - 2017": ["Spark", "Chevy", "Tornado", "Cruze"]
    },
    Volkswagen: {
      "2018 - 2024": ["Vento", "Virtus", "Jetta A7", "Saveiro"],
      "2008 - 2017": ["Jetta A4 / Clásico", "Gol", "Pointer", "Bora"]
    },
    Ford: {
      "2016 - 2024": ["Ranger", "Figo", "F-150", "Transit"],
      "2008 - 2015": ["Fiesta", "Focus", "Courier", "Lobo"]
    },
    Toyota: {
      "2016 - 2024": ["Hilux", "Hiace", "Corolla", "Avanza"],
      "2008 - 2015": ["Yaris", "Tacoma", "Camry"]
    }
  },

  cosmeticos: [
    { codigo: "COS-EXM-01", nombre: "Muñeco Cabezón Tablero (Varios modelos)", precio: "$120" },
    { codigo: "COS-EXM-02", nombre: "Aromatizante Desodorante Colgante Auto", precio: "$45" },
    { codigo: "COS-EXM-03", nombre: "Pack Pegatinas / Stickers Automotrices", precio: "$60" },
    { codigo: "COS-EXM-04", nombre: "Aromatizante Lata Gel Larga Duración", precio: "$85" },
    { codigo: "COS-EXM-05", nombre: "Cabezón Resorte Edición Taller", precio: "$135" },
    { codigo: "COS-EXM-06", nombre: "Calcomanía Vinil Reflejante", precio: "$50" }
  ],

  otrosClientes: [
    { codigo: "TAP-EXM-13", nombre: "Tapón de Radiador 13 Libras", precio: "$95" },
    { codigo: "TAP-EXM-16", nombre: "Tapón de Radiador 16 Libras", precio: "$110" },
    { codigo: "TAP-EXM-DEP", nombre: "Tapón Depósito Recuperador", precio: "$125" },
    { codigo: "ANT-EXM-ROJ", nombre: "Anticongelante Rojo 50% (Garrafa 3.78L)", precio: "$240" },
    { codigo: "ANT-EXM-VER", nombre: "Anticongelante Verde 50% (Garrafa 3.78L)", precio: "$220" },
    { codigo: "ANT-EXM-AZU", nombre: "Anticongelante Azul 50% (Garrafa 3.78L)", precio: "$250" }
  ],

  // Catálogo Mayoreo ("Soy un negocio")
  mayoreo: {
    tapas: [
      { codigo: "TP-EXM-101", marca: "Nissan", nombre: "Tapa Superior Versa / March", p1: "$280", p10: "$2,450", p20: "$4,500" },
      { codigo: "TP-EXM-102", marca: "Nissan", nombre: "Tapa Inferior NP300", p1: "$340", p10: "$3,000", p20: "$5,600" },
      { codigo: "TP-EXM-201", marca: "Chevrolet", nombre: "Tapa Lateral Aveo", p1: "$260", p10: "$2,300", p20: "$4,200" },
      { codigo: "TP-EXM-202", marca: "Chevrolet", nombre: "Tapa Radiador Spark / Beat", p1: "$250", p10: "$2,200", p20: "$4,000" },
      { codigo: "TP-EXM-301", marca: "Volkswagen", nombre: "Tapa Lateral Jetta A4", p1: "$290", p10: "$2,550", p20: "$4,700" },
      { codigo: "TP-EXM-302", marca: "Volkswagen", nombre: "Tapa Radiador Vento", p1: "$310", p10: "$2,700", p20: "$5,000" },
      { codigo: "TP-EXM-401", marca: "Ford", nombre: "Tapa Superior Ranger", p1: "$360", p10: "$3,200", p20: "$5,900" },
      { codigo: "TP-EXM-402", marca: "Ford", nombre: "Tapa Radiador Fiesta", p1: "$275", p10: "$2,400", p20: "$4,400" },
      { codigo: "TP-EXM-501", marca: "Toyota", nombre: "Tapa Superior Hilux", p1: "$380", p10: "$3,400", p20: "$6,200" },
      { codigo: "TP-EXM-502", marca: "Toyota", nombre: "Tapa Radiador Hiace", p1: "$395", p10: "$3,550", p20: "$6,500" }
    ],
    radiadores: [
      { codigo: "RD-EXM-501", marca: "Nissan", nombre: "Radiador Nissan Versa", p1: "$1,450", p10: "$13,000", p20: "$24,500" },
      { codigo: "RD-EXM-502", marca: "Nissan", nombre: "Radiador Nissan Tsuru", p1: "$1,150", p10: "$10,200", p20: "$19,000" },
      { codigo: "RD-EXM-601", marca: "Chevrolet", nombre: "Radiador Chevrolet Aveo", p1: "$1,380", p10: "$12,400", p20: "$23,200" },
      { codigo: "RD-EXM-602", marca: "Chevrolet", nombre: "Radiador Chevrolet Spark", p1: "$1,320", p10: "$11,800", p20: "$22,000" },
      { codigo: "RD-EXM-701", marca: "Volkswagen", nombre: "Radiador VW Vento / Polo", p1: "$1,520", p10: "$13,600", p20: "$25,600" },
      { codigo: "RD-EXM-801", marca: "Ford", nombre: "Radiador Ford Ranger", p1: "$1,890", p10: "$17,000", p20: "$32,000" },
      { codigo: "RD-EXM-901", marca: "Toyota", nombre: "Radiador Toyota Hilux", p1: "$2,100", p10: "$18,900", p20: "$35,500" }
    ],
    otro: [
      { codigo: "TPN-EXM-01", marca: "Universal", nombre: "Tapón Radiador 13 lbs", p1: "$95", p10: "$750", p20: "$1,350" },
      { codigo: "TPN-EXM-02", marca: "Universal", nombre: "Tapón Radiador 16 lbs", p1: "$110", p10: "$850", p20: "$1,500" },
      { codigo: "TPN-EXM-03", marca: "VW / Audi", nombre: "Tapón Depósito Azul", p1: "$130", p10: "$1,050", p20: "$1,900" },
      { codigo: "TPN-EXM-04", marca: "Nissan", nombre: "Tapón Radiador Cuello Chico", p1: "$105", p10: "$820", p20: "$1,460" },
      { codigo: "ABR-EXM-05", marca: "Accesorios", nombre: "Kit Abrazaderas Reforzadas", p1: "$80", p10: "$650", p20: "$1,150" }
    ]
  }
};