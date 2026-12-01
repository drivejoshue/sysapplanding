export const contactEmail = 'contacto@sysapp.com.mx';
export const links = {
  orbana: 'https://orbana.mx/',
  gandy: 'https://gandyid.com/',
  schoolcore: 'https://paselista.sysapp.com.mx/',
  benxon: 'https://benxon.sysapp.com.mx/',
  hes: 'https://hes.sysapp.com.mx/',
};
export const services = [
 { id:'software', title:'Software a la medida', icon:'code', type:'Desarrollo', description:'Sistemas diseñados alrededor de tu operación. Digitaliza procesos, conecta áreas y trabaja con información en un solo lugar.', tags:['Sistemas administrativos','Plataformas web','Integraciones'] },
 { id:'apps', title:'Aplicaciones móviles', icon:'phone', type:'Desarrollo', description:'Lleva tus ideas al teléfono de tus clientes y de tu equipo. Aplicaciones con identidad propia y una experiencia intuitiva.', tags:['Apps empresariales','White label','Movilidad'] },
 { id:'ai', title:'Inteligencia artificial', icon:'spark', type:'Desarrollo', description:'Asistentes, automatizaciones y soluciones que convierten tareas repetitivas en tiempo para tu negocio.', tags:['Asistentes IA','Automatización','Análisis de datos'] },
 { id:'pos', title:'Puntos de venta', icon:'pos', type:'Equipamiento', description:'Soluciones para vender, registrar operaciones y organizar tu comercio. Equipamiento, instalación y configuración.', tags:['Impresoras térmicas','Lectores','Sistemas comerciales'] },
 { id:'computo', title:'Equipos de cómputo', icon:'computer', type:'Equipamiento', description:'El equipo adecuado para trabajar mejor. Computadoras, laptops, periféricos y soluciones para tu empresa.', tags:['Laptops y PC','Accesorios','Equipamiento'] },
 { id:'cctv', title:'Videovigilancia', icon:'camera', type:'Equipamiento', description:'Mantén tu negocio y tu hogar bajo observación con soluciones de seguridad y monitoreo adaptadas a tus espacios.', tags:['CCTV','Grabación','Monitoreo remoto'] },
 { id:'redes', title:'Redes e infraestructura', icon:'network', type:'Equipamiento', description:'Conectividad e infraestructura confiable para que tus herramientas, dispositivos y equipos trabajen en conjunto.', tags:['Redes','Wi-Fi','Conectividad'] },
 { id:'soporte', title:'Soporte tecnológico', icon:'tool', type:'Equipamiento', description:'Te acompañamos en la instalación, configuración y mantenimiento de las herramientas tecnológicas que utilizas.', tags:['Instalación','Mantenimiento','Asistencia'] },
] as const;
export const products = [
 {id:'orbana',name:'Orbana',category:'Movilidad y logística',description:'Tecnología para conectar pasajeros, conductores, centrales y empresas. Movilidad urbana, despacho y operación de flotillas.',features:['Movilidad','Flotillas','Aplicaciones de marca propia'],href:links.orbana,cta:'Explorar Orbana'},
  {id:'benxon',name:'Benxon RT AI',category:'Asistencia personal de negocios',description:'Tu libreta de siempre, ahora inteligente. Habla con Benxon para organizar tus apuntes, ventas, gastos, fiados y compromisos. Para vendedores, emprendedores y propietarios de negocios.',features:['Asistente personal IA','Voz y texto','Cuentas y pendientes'],href:links.benxon,cta:'Conocer Benxon'},
  {id:'hes',name:'HES',category:'Asistencia laboral',description:'Horas, Entradas y Salidas. Registra la asistencia de tu equipo, organiza horarios y consulta incidencias y reportes desde una plataforma con terminales de registro.',features:['Registro de asistencia','Horarios y reportes','Terminales de checado'],href:links.hes,cta:'Conocer HES'},
 {id:'schoolcore',name:'SchoolCore',category:'Tecnología educativa',description:'Una plataforma para conectar la gestión académica, administrativa y la comunicación de las comunidades escolares.',features:['Gestión académica','Asistencia','Comunidad escolar'],href:links.schoolcore,cta:'Conocer SchoolCore'},
  {id:'gandy',name:'Gandy ID',category:'Atención veterinaria y salud animal',description:'Conecta la atención veterinaria con la identidad y el historial de cada mascota. Consultas, citas, seguimiento y herramientas de apoyo clínico para profesionales, con información que acompaña a sus tutores.',features:['Consultas e historial','Agenda y seguimiento','Identidad digital QR'],href:links.gandy,cta:'Conocer Gandy ID'},
] as const;
