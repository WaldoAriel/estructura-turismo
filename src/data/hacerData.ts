export interface HacerItem {
  title: string
  description: string
  category: string
  subcategory?: string
  address?: string
  phone?: string
  web?: string
  mapUrl?: string
  hours?: string
  recommendations?: string
  difficulty?: string
  duration?: string
  distance?: string
  price?: string
  gallery?: string[]
  children?: HacerItem[]
}

const PLACEHOLDER_IMAGES: Record<string, string[]> = {
  'Cerro Vía Crucis': ['https://municipiosantarosa.com.ar/assets/images/via-crucis-1.jpeg'],
  'Reserva Natural La Cascada': ['https://municipiosantarosa.com.ar/assets/images/cascada-1.jpg'],
  'Desafío Aguarayba': ['https://municipiosantarosa.com.ar/assets/images/aguarayba-1.jpg'],
  'Circuito del Arroyo Seco': ['https://municipiosantarosa.com.ar/assets/images/arroyo-seco-1.jpg'],
  'Costanera y Balnearios': ['/images/placeholder/costanera.svg'],
  'Calicanto Jesuita': ['/images/placeholder/calicanto.svg', '/images/placeholder/calicanto.svg'],
  'Puente Colgante': ['/images/placeholder/puente-colgante.svg'],
  'Escalera de los Inmigrantes': ['/images/placeholder/escalera.svg'],
  'Falla Geológica': ['/images/placeholder/falla.svg'],
  'Museo Estanislao Baños (MEB)': ['/images/placeholder/meb.svg'],
  'Museo de Arte Religioso Santa Rosa de Lima': ['/images/placeholder/museo-religioso.svg'],
  'Sass': ['/images/placeholder/sass.svg'],
  'Bowling Kamama': ['/images/placeholder/bowling.svg'],
  'Arca de Noé': ['/images/placeholder/arca-de-noe.svg'],
  'Cutulecita': ['/images/placeholder/cutulecita.svg'],
  'Cine Teatro Deportivo Italiano': ['/images/placeholder/cine-teatro.svg'],
  'Club Hípico El Chulengo': ['/images/placeholder/cabalgata.svg'],
  'Tribu Serrana': ['/images/placeholder/tribu-serrana.svg'],
  'Dafne Tribu Serrana': ['/images/placeholder/dafne.svg'],
  'Alquiler de Caballos': ['/images/placeholder/caballos.svg'],
  'Arte Nuestro': ['/images/placeholder/art-nuestro.svg'],
  'Manos Calamuchitanas': ['/images/placeholder/manos-calamuchitanas.svg'],
  'Paseo de los Artesanos': ['/images/placeholder/paseo-artesanos.svg'],
  'Haceres Ancestrales': ['/images/placeholder/haceres-ancestrales.svg'],
  'El Almacén del Mate': ['/images/placeholder/almacen-mate.svg'],
  'Esencias Naturales De La Meca': ['/images/placeholder/esencias.svg'],
  'Establecimiento Apícola Yullin': ['/images/placeholder/yullin.svg'],
  'Orfebre Caminitti y Aguaribú Cerámica': ['/images/placeholder/orfebre.svg'],
  'Cervecería Artesanal Emily Brau': ['/images/placeholder/emily-brau.svg'],
  'La Isabelina': ['/images/placeholder/la-isabelina.svg'],
  'Complejo La Estancia': ['/images/placeholder/complejo-estancia.svg'],
  'Plazoleta del Tercer Milenio': ['/images/placeholder/plazoleta-milenio.svg'],
  'Monumento a la Madre': ['/images/placeholder/monumento-madre.svg'],
  'Monumento a Güemes': ['/images/placeholder/monumento-guemes.svg'],
  'Mirador del Valle': ['/images/placeholder/mirador-valle.svg'],
  'Paseo del Remanso': ['/images/placeholder/paseo-remanso.svg'],
  'Paseo Las Higueras': ['/images/placeholder/paseo-las-higueras.svg'],
  'Paseo Libertad': ['/images/placeholder/paseo-libertad.svg'],
  'Paseo de la Historia': ['/images/placeholder/paseo-historia.svg'],
  'Chau Sostenido': ['/images/placeholder/chau-sostenido.svg'],
  'Complejo Valle del Sol': ['/images/placeholder/valle-sol.svg'],
  'Complejo Coovaeco': ['/images/placeholder/coovaeco.svg'],
  'Hotel Evita': ['/images/placeholder/hotel-evita.svg'],
  'Armonías del Río': ['/images/placeholder/armonias-rio.svg'],
  'Alquiler de Bicicletas': ['/images/placeholder/bicicletas.svg'],
  'Alquiler de Bicicletas - Centro Bike': ['/images/placeholder/bici-centro.svg'],
  'Alquiler de Bicicletas - Bicicletería Medina': ['/images/placeholder/bici-medina.svg'],
}

export const getPlaceholderImages = (title: string): string[] => {
  return PLACEHOLDER_IMAGES[title] || []
}

export const introText = 'Santa Rosa de Calamuchita es una ciudad que combina la imponente belleza natural de las sierras y el río Santa Rosa con una rica oferta cultural y de entretenimiento. Desde aventuras en la montaña hasta experiencias gastronómicas únicas, descubrí todo lo que te espera en el corazón del Valle de Calamuchita.'

export const senderismoItems: HacerItem[] = [
  {
    title: 'Cerro Vía Crucis',
    description: `¡Prepárate para desafiar tus límites y llegar a la cima de la ciudad!

El cordón de las Sierras Chicas, eterno centinela del Valle, es el lugar que todos desean alcanzar. El sendero al Cerro Vía Crucis es uno de los más elegidos para abrazar el sueño de llegar a la cima.

De dificultad media, el sendero recorre 14 estaciones y al llegar a la cima conseguiremos una imponente vista panorámica de todo el Valle de Calamuchita.

El trekking es de una hora y media ida y vuelta. Desde la primera cruz ya podrás obtener una hermosa vista de toda la ciudad y el trayecto del Río Santa Rosa.

Ingreso
Todo el año, aunque según las condiciones meteorológicas puede existir alguna restricción en el ingreso a este sector. Antes de iniciar el trayecto, consultar en las oficinas de información turística o en informes de la base del Cerro.

<strong>Horarios:</strong>

<em>- Temporada alta:</em>
Todos los días de 09:00 hs a 17:00 hs con permanencia hasta las 19:00hs

<em>- Temporada baja:</em>
Viernes, sábados, domingos y feriados de 10:00 hs a 16:00 hs, con permanencia hasta las 18:00 hs.

<strong>Recomendaciones:</strong>
- Llevar agua, protector solar, ropa y calzado adecuados.
- No arrojar residuos.
- No encender fuego.`,
    category: 'senderismo',
    hours: 'Temporada alta: 09:00 a 17:00 hs (permanencia hasta 19:00)\nTemporada baja: Vie, sáb, dom y feriados 10:00 a 16:00 hs (permanencia hasta 18:00)',
    recommendations: 'Llevar agua, protector solar, ropa y calzado adecuados. No arrojar residuos. No encender fuego.',
    difficulty: 'Media',
    duration: '1h 30min',
    gallery: [
      'https://municipiosantarosa.com.ar/assets/images/via-crucis-1.jpeg',
      'https://municipiosantarosa.com.ar/assets/images/via-crucis-2.jpeg',
      'https://municipiosantarosa.com.ar/assets/images/via-crucis-3.jpeg',
      'https://municipiosantarosa.com.ar/assets/images/via-crucis-4.jpeg',
    ],
    mapUrl: 'https://goo.gl/maps/Y7B2NDCtYqaWYU3j8',
  },
  {
    title: 'Reserva Natural La Cascada',
    description: `La Reserva Natural La Cascada es uno de los lugares más visitados de Santa Rosa de Calamuchita para renovar energías en pleno bosque serrano. A través de un sendero de 1.700 metros que bordea el arroyo Loyola, con una duración de 1 hora para llegar, la caminata propone un equilibrio perfecto entre la tranquilidad de la naturaleza y un desafío físico que se ve recompensado con un espectacular salto de agua de 6 metros.

Dentro del recorrido se pueden apreciar árboles y plantas nativas como Talas, Molles, Espinillos, Chañares, Piquillines, Peperina y dentro de la fauna cabe destacar la presencia de aves como Mirlos, Semilleros, Carpinteros, y Rey del Bosque.

Durante el recorrido cada 150 metros se encuentran ubicadas postas numeradas del 1 al 10. El visitante podrá optar desde la posta número 7 por dos circuitos: circuito alto y circuito bajo, para llegar al pie de la cascada.

Tener en cuenta que el sendero tiene horarios de ingreso y egreso, con un registro de visitantes.

<strong>Horarios:</strong>

- Temporada alta:
Se puede ingresar todos los días de 09:00 hs a 17:00 hs con permanencia hasta las 19:00 hs
- Temporada baja:
Viernes, sábados y domingos de 10:00 hs a 16:00 hs con permanencia hasta las 18:00 hs.

<strong>Recomendaciones:</strong>
- Llevar agua, protector solar, ropa y calzado adecuados.
- No arrojar residuos.
- No encender fuego.`,
    category: 'senderismo',
    hours: 'Temporada alta: 09:00 a 17:00 hs (permanencia hasta 19:00)\nTemporada baja: Vie, sáb, dom 10:00 a 16:00 hs (permanencia hasta 18:00)',
    recommendations: 'Llevar agua, protector solar, ropa y calzado adecuados. No arrojar residuos. No encender fuego.',
    difficulty: 'Baja a media',
    duration: '1h ida',
    distance: '1.7 km',
    gallery: [
      'https://municipiosantarosa.com.ar/assets/images/cascada-1.jpg',
      'https://municipiosantarosa.com.ar/assets/images/cascada-2.jpg',
      'https://municipiosantarosa.com.ar/assets/images/cascada-3.JPG',
      'https://municipiosantarosa.com.ar/assets/images/cascada-4.jpg',
      'https://municipiosantarosa.com.ar/assets/images/cascada-5.jpeg',
      'https://municipiosantarosa.com.ar/assets/images/cascada-6.jpeg',
    ],
    mapUrl: 'https://goo.gl/maps/Y7B2NDCtYqaWYU3j8',
  },
  {
    title: 'Desafío Aguarayba',
    description: `Esta propuesta combina el ejercicio físico con la contemplación de entornos autóctonos mediante un recorrido guiado de seis kilómetros en las Sierras Chicas. El itinerario demanda cerca de tres horas de marcha y presenta una exigencia intermedia. La caminata inicia su trayecto atravesando el cauce de la Cañada del Durazno y, a medida que se avanza, el relieve revela paradores fotográficos ideales con vistas panorámicas excepcionales.

El ingreso al sendero se localiza sobre la Ruta Provincial 5, exactamente a doscientos metros hacia el norte de la intersección con la Avenida Fuerza Aérea. La aventura culmina en una plataforma elevada que domina toda la extensión del Valle. Dado que el circuito transcurre dentro de un establecimiento de propiedad privada, el acceso está restringido: la excursión se coordina de manera exclusiva a través de la Secretaría de Turismo y requiere el acompañamiento obligatorio de un guía habilitado.

<strong>Ingreso:</strong>

Las excursiones se organizan durante el año los fines de semana largos y durante toda la temporada de verano.

<strong>A tener en cuenta:</strong>
- Llevar agua, protector solar, ropa y calzado adecuados.
- No arrojes residuos.
- No encender fuego.`,
    category: 'senderismo',
    hours: 'Fines de semana largos y temporada de verano',
    recommendations:
      'Llevar agua, protector solar, ropa y calzado adecuados. No arrojar residuos. No encender fuego. Reserva con anticipación.',
    difficulty: 'Intermedia',
    duration: '~3h',
    distance: '6 km',
    gallery: [
      'https://municipiosantarosa.com.ar/assets/images/aguarayba-1.jpg',
      'https://municipiosantarosa.com.ar/assets/images/aguarayba-2.JPG',
      'https://municipiosantarosa.com.ar/assets/images/aguarayba-3.jpg',
      'https://municipiosantarosa.com.ar/assets/images/aguarayba-4.jpg',
      'https://municipiosantarosa.com.ar/assets/images/aguarayba-5.jpg',
      'https://municipiosantarosa.com.ar/assets/images/aguarayba-6.jpg',
    ],
    mapUrl: 'https://goo.gl/maps/kFMpFotsrwGWKTfNA',
  },
  {
    title: 'Circuito del Arroyo Seco',
    description: `Este sendero de 6,2 km (ida y vuelta) une el sector del Calicanto Jesuita con la Escuela Rural José Ingenieros, bordeando el entorno natural del Arroyo Seco. Gracias a su escaso desnivel, presenta una dificultad general baja, ideal para disfrutar del paisaje sin grandes exigencias físicas.

El principal atractivo y particularidad del recorrido son sus 18 cruces de arroyo (contando ida y vuelta). Al no existir puentes, estos pasos requieren precaución y la asistencia permanente del guía, ya que el terreno varía según el caudal del agua y las condiciones climáticas.

Importante: Al desarrollarse dentro de una propiedad privada, el acceso libre no está permitido. La excursión se coordina exclusivamente a través de la Secretaría de Turismo y requiere el acompañamiento obligatorio de un guía habilitado.

<strong>Ingreso:</strong>

Las excursiones se organizan durante el año los fines de semana largos y durante toda la temporada de verano.

<strong>A tener en cuenta:</strong>
- Llevar agua, protector solar, ropa y calzado adecuados.
- No arrojes residuos.
- No encender fuego.`,
    category: 'senderismo',
    hours: 'Fines de semana largos y temporada de verano',
    recommendations:
      'Llevar agua, protector solar, ropa y calzado adecuados. No arrojar residuos. No encender fuego. Reserva con anticipación.',
    difficulty: 'Baja',
    distance: '6.2 km',
    gallery: [
      'https://municipiosantarosa.com.ar/assets/images/arroyo-seco-1.jpg',
      'https://municipiosantarosa.com.ar/assets/images/arroyo-seco-2.jpg',
      'https://municipiosantarosa.com.ar/assets/images/arroyo-seco-3.jpg',
      'https://municipiosantarosa.com.ar/assets/images/arroyo-seco-4.jpg',
      'https://municipiosantarosa.com.ar/assets/images/arroyo-seco-5.jpg',
    ],
    mapUrl: 'https://maps.app.goo.gl/it3BXZJVo2aB2QHT9?g_st=iw',
  },
]

export const cicloturismoItems: HacerItem[] = [
  {
    title: 'Alquiler de Bicicletas - Centro Bike',
    description: 'Recorrer los senderos de Santa Rosa en bicicleta es una excelente alternativa disponible todo el año. Centro Bike ofrece alquiler por hora o por día para explorar los circuitos serranos y la costanera.',
    category: 'cicloturismo',
    address: 'Calle España 130',
    phone: '03546 – 422496 / 15455943',
    gallery: ['/images/placeholder/bici-centro.svg'],
  },
  {
    title: 'Alquiler de Bicicletas - Bicicletería Medina',
    description: 'Recorrer los senderos de Santa Rosa en bicicleta es una excelente alternativa disponible todo el año. Bicicletería Medina ofrece alquiler por hora o por día para explorar los circuitos serranos y la costanera.',
    category: 'cicloturismo',
    address: 'Av. Roberto Giachetto y Calle Piedras',
    phone: '03546 – 436395',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/bicis-3.jpg'],
  },
]

export const cabalgatasItems: HacerItem[] = [
  {
    title: 'Club Hípico El Chulengo',
    description:
      'Centro ecuestre integral en Santa Rosa de Calamuchita, Córdoba, que combina formación deportiva, escuela de monta y actividades recreativas al aire libre en un entorno natural con vista a las sierras.',
    category: 'cabalgatas',
    address: 'Ruta Prov. Y Vado Gde. - Sta. Rosa de Calamuchita',
    phone: '1161933067',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/cabalgatas-4.jpg'],
  },
  {
    title: 'Tribu Serrana',
    description:
      'Establecimiento especializado en cabalgatas guiadas dentro de un predio de campo privado. Combina turismo activo con aprendizaje sobre historia local y flora/fauna nativas. Requiere reserva anticipada.',
    category: 'cabalgatas',
    address: 'Santa Mónica',
    phone: '351 5742283',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/cabalgatas-2.jpg'],
  },
  {
    title: 'Alquiler de Caballos',
    description:
      'Servicio de alquiler de caballos para recorridos independientes o guiados. Ideal para explorar los caminos de la sierra a tu propio ritmo. Incluye guía opcional y equipamiento básico.',
    category: 'cabalgatas',
    address: 'Ruta Prov. y Vado Gde. - Sta. Rosa de Calamuchita',
    phone: '\n(03546) 15651262\n(03546) 15451809\n(03546) 15415183\n(03546) 15528388',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/cabalgatas-3.jpg'],
  },
]

export const historiaItems: HacerItem[] = [
  {
    description: `El Antiguo Calicanto Jesuita es un importante componente del patrimonio histórico-cultural de Santa Rosa de Calamuchita, ubicado a cuatro kilómetros del centro de la ciudad. Esta estructura consiste en un puente acueducto que atraviesa el Arroyo Seco y que originalmente formó parte de un complejo sistema de canalización hidráulica del siglo XVIII. Su función principal era el riego de las huertas pertenecientes a la Estancia Jesuítica de San Ignacio de los Santos Ejercicios y a otras estancias vecinas, abastecido por una red de seis acequias principales y subsistemas que se extendían a lo largo de 36 kilómetros. En su construcción inicial se utilizaron materiales propios de la zona como piedra, cal y ladrillos artesanales, aunque durante el siglo XIX y épocas posteriores sumó refacciones con tecnologías modernas como cemento y ladrillos industriales.

En la actualidad, este sitio arqueológico representa la sexta estancia jesuítica, denominada San Ignacio de Calamuchita; sin embargo, debido a que las ruinas del núcleo principal del asentamiento se encuentran en tierras privadas, esa sección no está accesible para el turismo por el momento.

Podrán conocer parte de nuestra historia, haciendo esta caminata de 300 metros, con una dificultad baja, que bordea el Arroyo Seco, demandando un tiempo estimado de 20 minutos de recorrido total rodeado de vegetación autóctona.

Este espacio puede visitarse de manera libre todos los días del año.`,
    title: 'Calicanto Jesuita',
    category: 'historia',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/calicanto-2.jpeg'],
    mapUrl: 'https://maps.app.goo.gl/it3BXZJVo2aB2QHT9?g_st=iw',
  },
  {
    description: `Inaugurado en 1959, el Puente Colgante es el principal ícono cultural y paisajístico de Santa Rosa de Calamuchita. Esta pasarela peatonal fue construida por los propios vecinos y el Centro Comercial, bajo el diseño del Ingeniero Luis Arturo Hughes, para permitir el acceso al centro de la ciudad durante las crecidas del río. Su estructura flexible de tablas de madera y alambre tejido fue planificada para resistir la fuerza del agua. Ofrece una de las mejores vistas panorámicas de nuestro río y de las sierras, una postal imposible de olvidar.

Este espacio puede visitarse de manera libre todos los días del año.`,
    title: 'Puente Colgante',
    category: 'historia',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/puente-colgante-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/X6UGZrxx5MvgbpVm7',
  },
  {
    description: `¡Una auténtica explosión de color!

Los espacios, los lugares, sólo adquieren su real existencia cuando pasan a estar habitados por los vecinos que en ellos desarrollan sus experiencias y generan sus recuerdos.

La escalera, que nació como un atajo que permitía comunicar el centro con las zonas altas del pueblo; con la llegada de otros pobladores fue adquiriendo una nueva identidad que se asoció a la familia Trucchi, quienes sobre su senda construyeron una hostería. Con el paso del tiempo la familia fue realizando mejoras para permitir una comunicación más accesible para los visitantes. Primero fueron piedras, luego el cemento.

Pero como el progreso no se detiene, el tiempo, las experiencias y nuestras memorias se procesan a un ritmo vertiginoso. Aquel atajo entre sierras, hoy es un magnífico paseo con una impronta innovadora. Impregnada de puro arte y colorido, la artista Carmen Abonizzio, revistió la cara frontal de las escaleras con miles de mosaicos multicolores, inspirada en la naturaleza. Cada parte plasmada representa los recursos naturales de la ciudad.

Desde el primer día en que fue renovada, se convirtió en un foco de turistas y un enclave ineludible si se viaja a Santa Rosa. Cada rincón posee características únicas y distintivas que invitan a ser recorridas. Los interesados no sólo son viajeros, sino también vecinos que buscan conocer nuestras bellezas con otros ojos.

Su nombre evoca a quienes sumaron voluntades y de a poco la construyeron, Los Inmigrantes.

Este espacio puede visitarse de manera libre todos los días del año.`,
    title: 'Escalera de los Inmigrantes',
    category: 'historia',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/escalera-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/fJxUcPUrJRTsPpsC7',
  },
  {
    description: `El Museo Estanislao Baños de la Ciudad de Santa Rosa de Calamuchita, se erige en el corazón mismo de aquella manzana que se donó para poblar, de aquel sitio que fue testigo del arribo de los primeros pobladores, de aquel lugar que dio nacimiento e inicio a nuestra ciudad.

Originalmente el Museo se abrió en el año 2006 para mostrar parte de nuestra historia, pero años más tarde se reconstruyó, inaugurando finalmente en el año 2021.

A través del recorrido de sus salas se transmite parte de la historia de nuestro pueblo: Comienza con la Megafauna, Primeros Habitantes, Periodo Colonial, Los Inmigrantes, culminando con la sala de Fundación de Santa Rosa. Así, diferentes elementos cuentan su historia, nuestra historia: morteros, conanas, herramientas rurales, utensilios de cocina, valijas, medallas, monedas, fotografías, cartas, adornos… a simple vista objetos de uso cotidiano, pero que, puestos en una dinámica temporal y resignificados, nos hablan de identidades y de espacios vividos.

El MEB exhibe en su interior un gliptodonte de gran valor histórico, hallado en junio de 1991, sobre la margen izquierda del Río Santa Rosa. Este género se desarrolló hasta la última glaciación (era de hielo) y marcó el final de la mega fauna.

Visitar el Museo, te transporta a la historia desde nuestros orígenes hasta la actualidad, en un viaje a través del tiempo.

El horario varía según la temporada. Los días lunes todos los museos se encuentran cerrados.

Este espacio puede visitarse de manera libre todos los días del año.`,
    title: 'Museo de la Ciudad Estanislao Baños (MEB)',
    category: 'historia',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/museo-1.jpeg'],
    mapUrl: 'https://maps.app.goo.gl/VckLvCsYyDaSdxnVA',
  },
  {
    description: `La Capilla, una de las más importantes del Valle,  formó parte de lo que se conoció como el Curato de Calamuchita en el siglo XVIII. Los primeros datos de la misma son  del año 1784, donde se ha podido recaudar información a través de libros históricos que se encuentran en el Arzobispado de la ciudad de Córdoba, que allí se realizó el bautizo de un niño esclavo negro de nombre José Hilario.

Su valor no sólo es arquitectónico, sino que fue núcleo a partir del cual se genera el centro urbano de nuestra localidad, ya que cuando Estanislao Baños y su esposa Mercedes Prado Núñez la donan el 10 de diciembre de 1877, lo hicieron con ese propósito.

En el año 1997, después de ser refaccionada pasa a ser Museo de Arte Religioso Santa Rosa de Lima.

En su interior, se pueden observar, imágenes de culto, una cruz tallada del siglo XVII por un aborígen en la época en que estuvieron en el Valle los jesuitas, vestimentas religiosas de la época y la distribución en forma de cruz latina, que caracterizaba la arquitectura, de los templos antiguos.

La histórica capilla representa el legado cultural más importante de Santa Rosa. Al resguardar la memoria local, el edificio permanece como el principal testigo arquitectónico de las transformaciones y del crecimiento de la ciudad.`,
    title: 'Museo de Arte Religioso Santa Rosa de Lima',
    category: 'cultura',
    subcategory: 'Atractivos Culturales',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/capilla-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/QDVwfPqnSt7ZvZER8',
  },
]

export const cultureItems: HacerItem[] = [
  {
    title: 'Calicanto Jesuita',
    description: `El Antiguo Calicanto Jesuita es un importante componente del patrimonio histórico-cultural de Santa Rosa de Calamuchita, ubicado a cuatro kilómetros del centro de la ciudad. Esta estructura consiste en un puente acueducto que atraviesa el Arroyo Seco y que originalmente formó parte de un complejo sistema de canalización hidráulica del siglo XVIII. Su función principal era el riego de las huertas pertenecientes a la Estancia Jesuítica de San Ignacio de los Santos Ejercicios y a otras estancias vecinas, abastecido por una red de seis acequias principales y subsistemas que se extendían a lo largo de 36 kilómetros. En su construcción inicial se utilizaron materiales propios de la zona como piedra, cal y ladrillos artesanales, aunque durante el siglo XIX y épocas posteriores sumó refacciones con tecnologías modernas como cemento y ladrillos industriales.

En la actualidad, este sitio arqueológico representa la sexta estancia jesuítica, denominada San Ignacio de Calamuchita; sin embargo, debido a que las ruinas del núcleo principal del asentamiento se encuentran en tierras privadas, esa sección no está accesible para el turismo por el momento.

Podrán conocer parte de nuestra historia, haciendo esta caminata de 300 metros, con una dificultad baja, que bordea el Arroyo Seco, demandando un tiempo estimado de 20 minutos de recorrido total rodeado de vegetación autóctona.

Este espacio puede visitarse de manera libre todos los días del año.`,
    category: 'cultura',
    subcategory: 'Atractivos Culturales',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/calicanto-2.jpeg'],
    mapUrl: 'https://maps.app.goo.gl/it3BXZJVo2aB2QHT9?g_st=iw',
  },
  {
    title: 'Puente Colgante',
    description: `Inaugurado en 1959, el Puente Colgante es el principal ícono cultural y paisajístico de Santa Rosa de Calamuchita. Esta pasarela peatonal fue construida por los propios vecinos y el Centro Comercial, bajo el diseño del Ingeniero Luis Arturo Hughes, para permitir el acceso al centro de la ciudad durante las crecidas del río. Su estructura flexible de tablas de madera y alambre tejido fue planificada para resistir la fuerza del agua. Ofrece una de las mejores vistas panorámicas de nuestro río y de las sierras, una postal imposible de olvidar.

Este espacio puede visitarse de manera libre todos los días del año.`,
    category: 'cultura',
    subcategory: 'Atractivos Culturales',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/puente-colgante-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/X6UGZrxx5MvgbpVm7',
  },
  {
    title: 'Escalera de los Inmigrantes',
    description: `¡Una auténtica explosión de color!

Los espacios, los lugares, sólo adquieren su real existencia cuando pasan a estar habitados por los vecinos que en ellos desarrollan sus experiencias y generan sus recuerdos.

La escalera, que nació como un atajo que permitía comunicar el centro con las zonas altas del pueblo; con la llegada de otros pobladores fue adquiriendo una nueva identidad que se asoció a la familia Trucchi, quienes sobre su senda construyeron una hostería. Con el paso del tiempo la familia fue realizando mejoras para permitir una comunicación más accesible para los visitantes. Primero fueron piedras, luego el cemento.

Pero como el progreso no se detiene, el tiempo, las experiencias y nuestras memorias se procesan a un ritmo vertiginoso. Aquel atajo entre sierras, hoy es un magnífico paseo con una impronta innovadora. Impregnada de puro arte y colorido, la artista Carmen Abonizzio, revistió la cara frontal de las escaleras con miles de mosaicos multicolores, inspirada en la naturaleza. Cada parte plasmada representa los recursos naturales de la ciudad.

Desde el primer día en que fue renovada, se convirtió en un foco de turistas y un enclave ineludible si se viaja a Santa Rosa. Cada rincón posee características únicas y distintivas que invitan a ser recorridas. Los interesados no sólo son viajeros, sino también vecinos que buscan conocer nuestras bellezas con otros ojos.

Su nombre evoca a quienes sumaron voluntades y de a poco la construyeron, Los Inmigrantes.

Este espacio puede visitarse de manera libre todos los días del año.`,
    category: 'cultura',
    subcategory: 'Atractivos Culturales',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/escalera-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/fJxUcPUrJRTsPpsC7',
  },
  {
    title: 'Falla Geológica',
    description: `La falla de la Sierra Chica (sección Santa Rosa) es un sector donde el corte de la ruta expone de forma directa el origen de las sierras.

En este espacio se pueden observar las diferentes capas de sedimento y el fenómeno de las placas tectónicas.

Se trata de una falla de cabalgamiento, caracterizada por rocas antiguas que se montan sobre rocas más modernas, quedando las últimas por debajo de las antiguas rocas. Este desplazamiento comenzó hace unos 23 millones de años a causa del levantamiento de los Andes, evento que reactivó esta falla y dio forma definitiva a las Sierras Pampeanas de Córdoba.

Al encontrarse sobre la ruta, este espacio puede visitarse de manera libre todos los días del año.

<strong>A tener en cuenta:</strong>
No acercarse demasiado a la barranca.`,
    category: 'cultura',
    subcategory: 'Atractivos Culturales',
    recommendations: 'No acercarse demasiado a la barranca.',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/falla-3.jpg'],
    mapUrl: 'https://goo.gl/maps/pqne1oxoJLDAoVGr9',
  },
  {
    title: 'Museo de la Ciudad Estanislao Baños (MEB)',
    description: `El Museo Estanislao Baños de la Ciudad de Santa Rosa de Calamuchita, se erige en el corazón mismo de aquella manzana que se donó para poblar, de aquel sitio que fue testigo del arribo de los primeros pobladores, de aquel lugar que dio nacimiento e inicio a nuestra ciudad.

Originalmente el Museo se abrió en el año 2006 para mostrar parte de nuestra historia, pero años más tarde se reconstruyó, inaugurando finalmente en el año 2021.

A través del recorrido de sus salas se transmite parte de la historia de nuestro pueblo: Comienza con la Megafauna, Primeros Habitantes, Periodo Colonial, Los Inmigrantes, culminando con la sala de Fundación de Santa Rosa. Así, diferentes elementos cuentan su historia, nuestra historia: morteros, conanas, herramientas rurales, utensilios de cocina, valijas, medallas, monedas, fotografías, cartas, adornos… a simple vista objetos de uso cotidiano, pero que, puestos en una dinámica temporal y resignificados, nos hablan de identidades y de espacios vividos.

El MEB exhibe en su interior un gliptodonte de gran valor histórico, hallado en junio de 1991, sobre la margen izquierda del Río Santa Rosa. Este género se desarrolló hasta la última glaciación (era de hielo) y marcó el final de la mega fauna.

Visitar el Museo, te transporta a la historia desde nuestros orígenes hasta la actualidad, en un viaje a través del tiempo.

El horario varía según la temporada. Los días lunes todos los museos se encuentran cerrados.

Este espacio puede visitarse de manera libre todos los días del año.`,
    category: 'cultura',
    subcategory: 'Atractivos Culturales',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/museo-1.jpeg'],
    mapUrl: 'https://maps.app.goo.gl/VckLvCsYyDaSdxnVA',
  },
  {
    title: 'Museo de Arte Religioso Santa Rosa de Lima',
    description: `La Capilla, una de las más importantes del Valle,  formó parte de lo que se conoció como el Curato de Calamuchita en el siglo XVIII. Los primeros datos de la misma son  del año 1784, donde se ha podido recaudar información a través de libros históricos que se encuentran en el Arzobispado de la ciudad de Córdoba, que allí se realizó el bautizo de un niño esclavo negro de nombre José Hilario.

Su valor no sólo es arquitectónico, sino que fue núcleo a partir del cual se genera el centro urbano de nuestra localidad, ya que cuando Estanislao Baños y su esposa Mercedes Prado Núñez la donan el 10 de diciembre de 1877, lo hicieron con ese propósito.

En el año 1997, después de ser refaccionada pasa a ser Museo de Arte Religioso Santa Rosa de Lima.

En su interior, se pueden observar, imágenes de culto, una cruz tallada del siglo XVII por un aborígen en la época en que estuvieron en el Valle los jesuitas, vestimentas religiosas de la época y la distribución en forma de cruz latina, que caracterizaba la arquitectura, de los templos antiguos.

La histórica capilla representa el legado cultural más importante de Santa Rosa. Al resguardar la memoria local, el edificio permanece como el principal testigo arquitectónico de las transformaciones y del crecimiento de la ciudad.`,
    category: 'cultura',
    subcategory: 'Atractivos Culturales',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/capilla-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/QDVwfPqnSt7ZvZER8',
  },
]

export const esparcimientoItems: HacerItem[] = [
  {
    title: 'Sala de Entretenimientos Sass',
    description:
      'La Sala de Entretenimientos SASS es un lugar con  juegos electrónicos distribuido en dos plantas que ofrece una amplia gama de opciones para toda la familia. Además de su uso recreativo diario, el establecimiento brinda el servicio de alquiler de sus instalaciones como salón de eventos para la celebración de cumpleaños.',
    category: 'esparcimiento',
    subcategory: 'Esparcimiento',
    address: 'Libertad 106',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/sass-1.jpg'],
  },
  {
    title: 'Bowling Kamama',
    description:
      'Bowling Kamama es un espacio recreativo ideal para el entretenimiento familiar y social, equipado con pistas de bowling y mesas de pool. <br>El establecimiento complementa su propuesta con un servicio gastronómico que incluye picadas, variedad de pizzas, tragos y cervezas.',
    category: 'esparcimiento',
    subcategory: 'Esparcimiento',
    address: 'Güemes 74',
    phone: '(03546) 15-45-8083',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/kamama-1.jpg'],
  },
  {
    title: 'Arca de Noé',
    description:
      'El Multiparque Arca de Noé reúne siete parques temáticos en un solo predio, enfocado en el entretenimiento para toda la familia. <br>Su infraestructura combina un sector acuático con piletas de olas y toboganes de 15 metros, mientras que el área de aventura ofrece kartings de última generación y más de 50 juegos para todas las edades que incluyen palestra, arquería, minigolf, laberinto y una supertirolesa de 1.200 metros. <br>El complejo completa su propuesta con un sector de dinosaurios con movimientos, realizados en  tamaño real, una minigranja interactiva diseñada para el público infantil y una zona de spa con piscinas climatizadas y servicios de relax.',
    category: 'esparcimiento',
    subcategory: 'Esparcimiento',
    address: 'Ruta 5 km 83.9',
    phone: '3546 414161',
    web: 'https://www.multiparquearcadenoe.com',
    gallery: ['/images/placeholder/arca-de-noe.svg'],
  },
  {
    title: 'Cutulecita',
    description:
      'En el Parador La Choza, los niños pueden disfrutar de esta calesita, o deleitarse con un algodón de azúcar, garrapiñadas, pochoclos etc.',
    category: 'esparcimiento',
    subcategory: 'Esparcimiento',
    address: 'Av. Pedro Roasenda',
    phone: '(03546) 15-40-9510',
    gallery: ['/images/placeholder/cutulecita.svg'],
  },
  {
    title: 'Cine Teatro Deportivo Italiano',
    description:
      'Durante la temporada alta, se puede disfrutar cada noche de una obra de teatro diferente, con artistas reconocidos a nivel nacional e internacional.',
    category: 'esparcimiento',
    subcategory: 'Esparcimiento',
    address: 'Mendoza esquina Independencia',
    phone: '(03546) 42-0262',
    gallery: ['/images/placeholder/cine-teatro-italiano.svg'],
  },
  {
    title: 'Alquiler de Bicicletas',
    description: `Para los aficionados al turismo aventura, recorrer los senderos de Santa Rosa en bicicleta es una excelente alternativa y está disponible todo el año. La localidad cuenta con dos locales comerciales que ofrecen el alquiler de rodados tanto por hora como por día, permitiendo explorar los circuitos serranos y la costanera con total flexibilidad.

<strong>Centro Bike</strong>
- Dirección: calle España 130
- Teléfonos: 03546 – 422496 / 15455943
<strong>Bicicleteria Medina</strong>
- Dirección: Av Roberto Giagetto y Calle Piedras
- Teléfonos: 03546 – 436395`,
    category: 'esparcimiento',
    subcategory: 'Esparcimiento',
    address: '',
    phone: '',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/bicis-1.jpeg'],
  },
]

export const artesanosItems: HacerItem[] = [
  {
    title: 'Manos Calamuchitanas',
    description:
      'Manos Calamuchitanas es una agrupación y feria de artesanos del Valle de Calamuchita que comercializa de forma directa productos regionales. <br>Su oferta incluye artesanías tradicionales (madera, metal, tejidos), gastronomía local (chacinados, miel, dulces) y objetos de diseño pintados a mano. El paseo se inauguró el 7 de diciembre de 2021, y se encuentra en la intersección de Paseo Viena y Soberanía Nacional. <br>Está abierto los fines de semana y en temporada alta todos los días.',
    category: 'artesanos',
    address: 'Intersección Paseo Viena y Soberanía Nacional',
    hours: 'Fines de semana y temporada alta todos los días',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/manos-1.jpg'],
  },
  {
    title: 'Paseo de los Artesanos',
    description:
      'El Paseo de los Artesanos es un emblemático rincón cultural en el centro de Santa Rosa de Calamuchita, situado en la intersección de España y el Puente Viena, junto al río. <br>El complejo reúne más de 40 puestos de madera donde los artesanos venden directamente obras exclusivas de alfarería, cuero, textiles, joyería, cosmética natural y juguetes didácticos, sumando un patio central con shows musicales y eventos artísticos familiares.',
    category: 'artesanos',
    address: 'Intersección España y Puente Viena, junto al río',
    hours: 'Por la tarde y noche (temporada alta y fines de semana largos)',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/artesanos-1.png'],
  },
  {
    title: 'Haceres Ancestrales',
    description:
      'Esta feria se destaca por reunir a creadores, productores y artesanos tradicionales (como expertos en cuchillería artesanal, tejidos y cerámica) con el objetivo de rescatar y celebrar las raíces culturales de la región.',
    category: 'artesanos',
    address: 'Ex Torino Hotel - Libertad 355',
    hours: 'Jueves a Domingos a partir de las 19:00 h',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/haceres-1.jpg'],
  },
]

export const caminoProductorItems: HacerItem[] = [
  {
    title: 'El Almacén del Mate',
    description:
      'Ubicado en el Parador de la Montaña, a 10 kilómetros del centro de Santa Rosa de Calamuchita, internándose en las Sierras Chicas por un camino de ripio, se llega a éste maravilloso lugar que su dueño y creador denominó "El Almacén del Mate". Es un espacio artesanal creado por el galardonado artista Ignacio Valerio que constituye un atractivo turístico,  donde los viajeros pueden observar el proceso de elaboración de mates tallados en calabaza y adquirir piezas únicas . Gracias a la dedicación en su oficio, Valerio ha recibido numerosas distinciones tanto a nivel nacional como internacional.',
    category: 'artesanos',
    subcategory: 'Camino del Productor',
    address: 'Parador de la Montaña (10 km del centro)',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/mate-1.jpg'],
  },
  {
    title: 'Esencias Naturales De La Meca',
    description:
      'Esencias De La Meca es una firma familiar del Valle de Calamuchita que inició en 1993 destilando resinas de pinos regionales, para luego expandirse a la producción de plantas aromáticas mediante alambiques. <br>El emprendimiento elabora aceites esenciales, fragancias y cremas de exportación que se destacan por su pureza, ya que están totalmente libres de aditivos químicos. Las instalaciones están abiertas al público para constatar de forma directa todo el proceso productivo. <br>Actualmente, la empresa amplía sus cultivos de romero, salvia y lavanda para abastecer la creciente demanda de sus productos naturales',
    category: 'artesanos',
    subcategory: 'Camino del Productor',
    address: 'Calle 3 esquina 10',
    phone: '+54 (3546) 421931',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/meca-2.jpg'],
  },
  {
    title: 'Establecimiento Apícola Yullin',
    description:
      'Empresa familiar con más de 20 años de experiencia apícola. Ofrece visitas didácticas para conocer el mundo de las abejas, la recolección del néctar y la producción de miel, polen, jalea real y derivados de cuidado.',
    category: 'artesanos',
    subcategory: 'Camino del Productor',
    address: 'Ruta Provincial 3737',
    phone: '(03546) 15528231',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/yullin-1.jpg'],
  },
  {
    title: 'Orfebre Caminitti y Aguaribú Cerámica',
    description:
      'Caminitti Orfebre es un atelier y taller abierto en Santa Rosa de Calamuchita que fusiona las disciplinas del escultor y orfebre Marcelo Caminiti y la ceramista Denise Vignolio. Marcelo, galardonado con múltiples distinciones nacionales e internacionales, crea obras exclusivas y esculturas de gran porte,  moldeadas mediante técnicas de fundido, calado, soldadura y pulido en hierro, alpaca y madera. Por su parte, Denise complementa el espacio con una producción artesanal de vajilla y objetos utilitarios en arcilla. <br> El establecimiento invita a los visitantes a realizar un recorrido vivencial para conocer de cerca los procesos creativos, las anécdotas y la filosofía de vida de la pareja de artistas.',
    category: 'artesanos',
    subcategory: 'Camino del Productor',
    address: 'Los Eucaliptus 175',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/caminiti-1.jpg'],
  },
  {
    title: 'Cervecería Artesanal Emily Brau',
    description:
      'Emily Brau es la cervecería artesanal pionera en la producción y venta de variedades premium en Santa Rosa de Calamuchita. <br>El establecimiento basa su filosofía en técnicas tradicionales que priorizan los estándares de calidad por encima de los volúmenes de rentabilidad comercial. <br>El lugar ofrece a los visitantes recorridos guiados personalizados con explicaciones técnicas sobre el proceso de cocción, concluyendo la experiencia con la degustación de un estilo seleccionado por el maestro cervecero. Asimismo, la fábrica dispone de atención al público para la compra directa de todas sus bebidas y productos de merchandising.',
    category: 'artesanos',
    subcategory: 'Camino del Productor',
    address: 'La Ribera 984',
    phone: '3571 598023',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/emily-brau-1.jpg'],
  },
  {
    title: 'La Isabelina',
    description:
      'La Isabelina es un establecimiento que combina una destilería artesanal con un showroom de bienestar y una tienda de artículos exclusivos. <br>En el sector de destilería, el público puede observar el proceso de elaboración en vivo de su producto estrella, el gin. <br>Dentro de las distintas variedades que se producen en el lugar, destaca el Gin Botánico Rouge, una bebida que recibió medallas de plata en certámenes a nivel nacional. Las instalaciones permiten a los visitantes conocer la fabricación y probar las alternativas disponibles. <br>El lugar integra también un espacio enfocado en el cuidado personal, donde se exhiben y comercializan fragancias, aceites esenciales y cremas de origen natural. <br>También podrán encontrar  objetos decorativos exclusivos y recuerdos de la región.',
    category: 'artesanos',
    subcategory: 'Camino del Productor',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/isabelina-1.webp'],
  },
]

export const natureItems: HacerItem[] = [
  {
    title: 'Cerro Vía Crucis',
    description: `¡Prepárate para desafiar tus límites y llegar a la cima de la ciudad!

El cordón de las Sierras Chicas, eterno centinela del Valle, es el lugar que todos desean alcanzar. El sendero al Cerro Vía Crucis es uno de los más elegidos para abrazar el sueño de llegar a la cima.

De dificultad media, el sendero recorre 14 estaciones y al llegar a la cima conseguiremos una imponente vista panorámica de todo el Valle de Calamuchita.

El trekking es de una hora y media ida y vuelta. Desde la primera cruz ya podrás obtener una hermosa vista de toda la ciudad y el trayecto del Río Santa Rosa.

Ingreso
Todo el año, aunque según las condiciones meteorológicas puede existir alguna restricción en el ingreso a este sector. Antes de iniciar el trayecto, consultar en las oficinas de información turística o en informes de la base del Cerro.

<strong>Horarios:</strong>

<em>- Temporada alta:</em>
Todos los días de 09:00 hs a 17:00 hs con permanencia hasta las 19:00hs

<em>- Temporada baja:</em>
Viernes, sábados, domingos y feriados de 10:00 hs a 16:00 hs, con permanencia hasta las 18:00 hs.

<strong>Recomendaciones:</strong>
- Llevar agua, protector solar, ropa y calzado adecuados.
- No arrojar residuos.
- No encender fuego.`,
    category: 'naturaleza',
    difficulty: 'Media',
    duration: '1h 30min',
    gallery: [
      'https://municipiosantarosa.com.ar/assets/images/via-crucis-1.jpeg',
      'https://municipiosantarosa.com.ar/assets/images/via-crucis-2.jpeg',
      'https://municipiosantarosa.com.ar/assets/images/via-crucis-3.jpeg',
      'https://municipiosantarosa.com.ar/assets/images/via-crucis-4.jpeg',
    ],
    mapUrl: 'https://goo.gl/maps/Y7B2NDCtYqaWYU3j8',
  },
  {
    title: 'Reserva Natural La Cascada',
    description: `La Reserva Natural La Cascada es uno de los lugares más visitados de Santa Rosa de Calamuchita para renovar energías en pleno bosque serrano. A través de un sendero de 1.700 metros que bordea el arroyo Loyola, con una duración de 1 hora para llegar, la caminata propone un equilibrio perfecto entre la tranquilidad de la naturaleza y un desafío físico que se ve recompensado con un espectacular salto de agua de 6 metros.

Dentro del recorrido se pueden apreciar árboles y plantas nativas como Talas, Molles, Espinillos, Chañares, Piquillines, Peperina y dentro de la fauna cabe destacar la presencia de aves como Mirlos, Semilleros, Carpinteros, y Rey del Bosque.

Durante el recorrido cada 150 metros se encuentran ubicadas postas numeradas del 1 al 10. El visitante podrá optar desde la posta número 7 por dos circuitos: circuito alto y circuito bajo, para llegar al pie de la cascada.

Tener en cuenta que el sendero tiene horarios de ingreso y egreso, con un registro de visitantes.

<strong>Horarios:</strong>

- Temporada alta:
Se puede ingresar todos los días de 09:00 hs a 17:00 hs con permanencia hasta las 19:00 hs
- Temporada baja:
Viernes, sábados y domingos de 10:00 hs a 16:00 hs con permanencia hasta las 18:00 hs.

<strong>Recomendaciones:</strong>
- Llevar agua, protector solar, ropa y calzado adecuados.
- No arrojar residuos.
- No encender fuego.`,
    category: 'naturaleza',
    difficulty: 'Baja a media',
    duration: '1h ida',
    distance: '1.7 km',
    gallery: [
      'https://municipiosantarosa.com.ar/assets/images/cascada-1.jpg',
      'https://municipiosantarosa.com.ar/assets/images/cascada-2.jpg',
      'https://municipiosantarosa.com.ar/assets/images/cascada-3.JPG',
      'https://municipiosantarosa.com.ar/assets/images/cascada-4.jpg',
      'https://municipiosantarosa.com.ar/assets/images/cascada-5.jpeg',
      'https://municipiosantarosa.com.ar/assets/images/cascada-6.jpeg',
    ],
    mapUrl: 'https://maps.app.goo.gl/pUzczGUuGHguxka48',
  },
  {
    title: 'Desafío Aguarayba',
    description: `Esta propuesta combina el ejercicio físico con la contemplación de entornos autóctonos mediante un recorrido guiado de seis kilómetros en las Sierras Chicas. El itinerario demanda cerca de tres horas de marcha y presenta una exigencia intermedia. La caminata inicia su trayecto atravesando el cauce de la Cañada del Durazno y, a medida que se avanza, el relieve revela paradores fotográficos ideales con vistas panorámicas excepcionales.

El ingreso al sendero se localiza sobre la Ruta Provincial 5, exactamente a doscientos metros hacia el norte de la intersección con la Avenida Fuerza Aérea. La aventura culmina en una plataforma elevada que domina toda la extensión del Valle. Dado que el circuito transcurre dentro de un establecimiento de propiedad privada, el acceso está restringido: la excursión se coordina de manera exclusiva a través de la Secretaría de Turismo y requiere el acompañamiento obligatorio de un guía habilitado.

<strong>Ingreso:</strong>

Las excursiones se organizan durante el año los fines de semana largos y durante toda la temporada de verano.

<strong>A tener en cuenta:</strong>
- Llevar agua, protector solar, ropa y calzado adecuados.
- No arrojes residuos.
- No encender fuego.`,
    category: 'naturaleza',
    difficulty: 'Intermedia',
    duration: '~3h',
    distance: '6 km',
    gallery: [
      'https://municipiosantarosa.com.ar/assets/images/aguarayba-1.jpg',
      'https://municipiosantarosa.com.ar/assets/images/aguarayba-2.JPG',
      'https://municipiosantarosa.com.ar/assets/images/aguarayba-3.jpg',
      'https://municipiosantarosa.com.ar/assets/images/aguarayba-4.jpg',
      'https://municipiosantarosa.com.ar/assets/images/aguarayba-5.jpg',
      'https://municipiosantarosa.com.ar/assets/images/aguarayba-6.jpg',
    ],
    mapUrl: 'https://goo.gl/maps/kFMpFotsrwGWKTfNA',
  },
  {
    title: 'Circuito del Arroyo Seco',
    description: `Este sendero de 6,2 km (ida y vuelta) une el sector del Calicanto Jesuita con la Escuela Rural José Ingenieros, bordeando el entorno natural del Arroyo Seco. Gracias a su escaso desnivel, presenta una dificultad general baja, ideal para disfrutar del paisaje sin grandes exigencias físicas.

El principal atractivo y particularidad del recorrido son sus 18 cruces de arroyo (contando ida y vuelta). Al no existir puentes, estos pasos requieren precaución y la asistencia permanente del guía, ya que el terreno varía según el caudal del agua y las condiciones climáticas.

Importante: Al desarrollarse dentro de una propiedad privada, el acceso libre no está permitido. La excursión se coordina exclusivamente a través de la Secretaría de Turismo y requiere el acompañamiento obligatorio de un guía habilitado.

<strong>Ingreso:</strong>

Las excursiones se organizan durante el año los fines de semana largos y durante toda la temporada de verano.

<strong>A tener en cuenta:</strong>
- Llevar agua, protector solar, ropa y calzado adecuados.
- No arrojes residuos.
- No encender fuego.`,
    category: 'naturaleza',
    difficulty: 'Baja',
    distance: '6.2 km',
    gallery: [
      'https://municipiosantarosa.com.ar/assets/images/arroyo-seco-1.jpg',
      'https://municipiosantarosa.com.ar/assets/images/arroyo-seco-2.jpg',
      'https://municipiosantarosa.com.ar/assets/images/arroyo-seco-3.jpg',
      'https://municipiosantarosa.com.ar/assets/images/arroyo-seco-4.jpg',
      'https://municipiosantarosa.com.ar/assets/images/arroyo-seco-5.jpg',
    ],
    mapUrl: 'https://maps.app.goo.gl/it3BXZJVo2aB2QHT9?g_st=iw',
  },
]

export const balneariosItems: HacerItem[] = [
  {
    title: 'Parador La Playa',
    description:
      'Se encuentra cruzando el puente La Olla, a unos 8 km del centro de la ciudad. Es un balneario familiar con playas de arena, ollas de agua y sectores de arboleda. Cuenta con servicios como mesas, bancos, asadores, sanitarios, proveeduría y estacionamiento privado.',
    category: 'naturaleza',
    subcategory: 'Costanera y Balnearios',
    gallery: ['/images/placeholder/costanera.svg'],
    mapUrl: 'https://maps.app.goo.gl/Gvk6PAp5d6G8H8YSA',
  },
  {
    title: 'Balneario La Olla',
    description:
      'Muy próximo al balneario Miami, se caracteriza por la profundidad de sus aguas, arboleda y grandes piedras que ofrecen sectores de sombra natural y espacios para instalarse a pocos metros de la orilla. De aguas doradas y piletones calados en las piedras. No cuenta con mesas, bancos, asadores ni sanitarios.',
    category: 'naturaleza',
    subcategory: 'Costanera y Balnearios',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/olla-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/mtefSVhMwLprGptV6',
  },
  {
    title: 'Balneario Miami',
    description:
      'Ubicado a 6 km del centro de la ciudad, se caracteriza por sus playas de gran extensión de arena. Aguas claras, playitas y zonas más profundas. Por sus características es elegido por familias y sobre todo por jóvenes locales y turistas. No cuenta con mesas, bancos, asadores ni sanitarios.',
    category: 'naturaleza',
    subcategory: 'Costanera y Balnearios',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/miami-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/SyMQWTiYXLq3zRu38',
  },
  {
    title: 'Playa Mate de Luna',
    description:
      'Ideal para las familias, se encuentra en el barrio Santa Mónica. Se caracteriza por sus aguas transparentes y calmas. No posee mesas, sanitarios, bancos ni asadores.',
    category: 'naturaleza',
    subcategory: 'Costanera y Balnearios',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/mate-de-luna-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/iDdYcCKkvmsUxSXd9',
  },
  {
    title: 'Playa Piedras Rosadas',
    description:
      'Se encuentra a 3 km del centro de la ciudad, en el barrio Santa Rosa del Río, y se llega por Av. Costanera Río Suquía. De aguas cristalinas, cuenta con bancos de arena, espacios de aguas profundas y también de menor profundidad, ideal para los niños. No cuenta con servicios.',
    category: 'naturaleza',
    subcategory: 'Costanera y Balnearios',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/piedras-rosadas-1.jpeg'],
    mapUrl: 'https://maps.app.goo.gl/NNwwDdB19L7PTaDg8',
  },
  {
    title: 'Balneario Refugio de los Pájaros',
    description:
      'Si preferís esquivar las multitudes, es el lugar ideal, con una gran arboleda donde se pueden observar las casitas de los pájaros. Sus aguas poco profundas lo vuelven perfecto para apoyar la reposera en el río y disfrutar. Cuenta con mesas, bancos, asadores, proveeduría y sanitarios.',
    category: 'naturaleza',
    subcategory: 'Costanera y Balnearios',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/refugio-pajaros-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/M9tAvEzpVwQBg8AB9',
  },
  {
    title: 'Balneario Santa Rita',
    description:
      'A tan solo 15 cuadras del centro, este balneario familiar ofrece una amplia extensión de espacios verdes con juegos para niños. Próximo al Puente de Hierro, es el escenario ideal para llevarte unas hermosas postales de nuestra ciudad. Cuenta con mesas, bancos, asadores, proveeduría y sanitarios.',
    category: 'naturaleza',
    subcategory: 'Costanera y Balnearios',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/santa-rita-1.JPG'],
    mapUrl: 'https://maps.app.goo.gl/xdhDy8r2yVzW6GJs5',
  },
  {
    title: 'Balneario La Choza',
    description:
      'Tiene amplios espacios verdes donde podés disfrutar de los más ricos asados a orillas del río. Para los más chicos hay juegos, heladería y una calesita ideal para entretenerse. Cuenta con mesas, bancos, asadores, proveeduría y sanitarios. También un restaurante con balcón orientado para tener las mejores vistas del río y de las sierras.',
    category: 'naturaleza',
    subcategory: 'Costanera y Balnearios',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/choza-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/7A4mvVLhtFuXvZwY6',
  },
  {
    title: 'Playa Puente Colgante',
    description:
      'Es un lugar perfecto para disfrutar de amplios espacios verdes y aguas cristalinas de poca profundidad, ideal para los más pequeños. No cuenta con mesas, bancos, asadores ni sanitarios.',
    category: 'naturaleza',
    subcategory: 'Costanera y Balnearios',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/puente-colgante-2.JPG'],
    mapUrl: 'https://maps.app.goo.gl/a6pwTxYdZmTkaytr7',
  },
  {
    title: 'Balneario Puchuqui',
    description:
      'Elegido por familias y por jóvenes, rodeado por un entorno de frondosos árboles que en verano regalan grandes espacios de sombra. Se encuentra a pocas cuadras del centro de la ciudad. Cuenta con mesas, bancos, asadores, bar y sanitarios.',
    category: 'naturaleza',
    subcategory: 'Costanera y Balnearios',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/puchuqui-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/Vu9Lx84hNwEC3NXK7',
  },
  {
    title: 'Balneario Playa Soleada',
    description:
      'Cuenta con aguas poco profundas, por eso es elegido principalmente por las familias. Tiene además pista de skate, cancha de fútbol, básquet y un amplio espacio verde arbolado. Allí podrás encontrar una proveeduría y restaurante que funcionan todo el año. Cuenta con mesas, bancos, asadores y sanitarios.',
    category: 'naturaleza',
    subcategory: 'Costanera y Balnearios',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/playa-soleada-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/3oygckYJFMjPw4VB8',
  },
  {
    title: 'Playa La Rinconada',
    description:
      'Es uno de los rincones más tranquilos, agrestes y familiares de Santa Rosa de Calamuchita. Se destaca por estar alejada del bullicio céntrico, ofreciendo un verdadero remanso de paz. No cuenta con mesas, bancos, asadores ni sanitarios.',
    category: 'naturaleza',
    subcategory: 'Costanera y Balnearios',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/rinconada-1.jpg'],
    mapUrl: 'https://maps.app.goo.gl/2SSq6n6tDGLwtYE26',
  },
]

export const paseosItems: HacerItem[] = [
  {
    title: 'Complejo La Estancia',
    description: `Santa Rosa ofrece sitios que conservan su identidad e idiosincrasia en su patrimonio natural y cultural. Paraísos llenos de historia y naturaleza agreste. Lugares para deleitarse con delicias gastronómicas, hierbas y tradiciones. Cada uno con sonidos y silencios peculiares, pero compartiendo los mismos horizontes infinitos y cielos estrellados. Todo esto y más es lo que “Complejo la Estancia” promete si te tomas un tiempo para visitarlo.

A pocos km del centro, un amplio y sereno predio cargado de historia, es la antesala del soberbio casco, catalogado como emblema de nuestra localidad.

En principio fue una posta de recambio de caballos, en épocas del entonces Camino Real al Alto Perú. Luego se convirtió en oficina de correos, después en policía, más adelante la primera escuela zonal y, finalmente, el primer hotel de nuestro Valle y la primera estación terminal.

El pasar de los años siguió dando cambios a La Estancia, hacia el año 1990, donde se inició un ambicioso proyecto; con áreas deportivas, cabañas y albergue.

El antiguo casco fue en un primer momento un restaurante y confitería, pero hoy se utiliza solamente como Salón de Eventos y Convenciones.`,
    category: 'paseos',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/estancia-2.jpg'],
  },
  {
    title: 'Plazoleta del Tercer Milenio',
    description: `La Plazoleta del Tercer Milenio se encuentra ubicada a metros del Puente de Hierro, específicamente en la intersección de la costanera Pedro Roasenda y el camino a Yacanto. Este espacio público alberga un monumento realizado en hierro, cobre y bronce por el reconocido artista local Juan Carlos Quiroga. La obra se compone de tres cuerpos abstractos sin rostros que representan a un hombre, una mujer y un niño, los cuales se elevan sobre una piedra de granito negro de ocho toneladas que se conserva en su estado original. A través de este diseño, la escultura busca plasmar el concepto de "La familia como punto de partida y apoyo".`,
    category: 'paseos',
    gallery: ['/images/placeholder/plazoleta-milenio.svg'],
  },
  {
    title: 'Monumento a la Madre',
    description:
      'El Monumento a la Madre, inaugurado el 17 de octubre de 1972, es un representativo hito urbano ubicado en una de las calles principales de Santa Rosa de Calamuchita. El espacio, que anteriormente funcionaba solo como una rotonda con una fuente, fue transformado para albergar esta escultura de cemento que rinde homenaje a todas las madres de la comunidad y muestra a una figura materna sosteniendo a su hijo en brazos.',
    category: 'paseos',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/madre-2.jpg'],
  },
  {
    title: 'Monumento a Güemes',
    description:
      'El busto y monumento al General Martín Miguel de Güemes en Santa Rosa de Calamuchita se encuentra ubicado en la Avenida Pedro Roasenda, justo al frente del icónico Puente Colgante. <br>Este espacio de homenaje e identidad patria fue inaugurado por la municipalidad el 16 de noviembre de 2025. La pieza que corona el monumento, el busto del héroe nacional gaucho, fue una donación realizada por el director del Museo de Güemes de Salta. El lugar, conocido también como la Plazoleta Güemes, se ha convertido en el punto de encuentro local para conmemorar cada junio su paso a la inmortalidad con desfiles gauchos.',
    category: 'paseos',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/guemes-1.jpg'],
  },
  {
    title: 'Mirador del Valle',
    description:
      'Se inauguró a fines del año 2021, se encuentra ubicado sobre calle Corrientes y cuenta con una estructura donde señalizan los puntos cardinales. <br>Se puede apreciar una vista panorámica de las sierras grandes y la ciudad.',
    category: 'paseos',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/mirador-1.jpg'],
  },
  {
    title: 'Paseo del Remanso',
    description:
      'El Paseo del Remanso es uno de los espacios recreativos más destacados de Santa Rosa de Calamuchita. Ubicado junto al río, cuenta con un anfiteatro al aire libre donde se realizan eventos y espectáculos culturales. Además, es el punto de partida del “Kilómetro 0”, desde donde comienzan diversos circuitos turísticos de la ciudad.',
    category: 'paseos',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/remanso-2.JPG'],
  },
  {
    title: 'Paseo Las Higueras',
    description:
      'Continuando con la misma línea de remodelación del centro de la ciudad, se inauguró el 10 de diciembre de 2018 este paseo peatonal que comunica las arterias principales del casco céntrico. En él se pueden apreciar obras del orfebre y escultor Marcelo Caminitti.',
    category: 'paseos',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/higueras-3.jpg'],
  },
  {
    title: 'Paseo Libertad',
    description:
      'Paseo Libertad es un corredor de prioridad peatonal que fusiona modernidad, cultura y esparcimiento. Este espacio fue inaugurado el 10 de diciembre de 2017 en el marco de las celebraciones por el 140.° aniversario de la fundación de la localidad. <br> Su diseño transformó integralmente el casco céntrico, sumando veredas adoquinadas, pasarelas, una fuente ornamental y áreas de descanso pensadas para disfrutar del sector comercial. A lo largo del recorrido destacan las esculturas de hierro del orfebre Marcelo Caminitti, dedicadas a la avifauna autóctona. Durante la temporada alta y fines de semana largos, el paseo se convierte en un escenario para los artistas locales.',
    category: 'paseos',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/libertad-1.JPG'],
  },
  {
    title: 'Paseo de la Historia',
    description:
      'Ubicado en el casco histórico sobre la calle Humberto Salgado, el Paseo de la Historia exhibe cuatro esculturas que relatan la identidad local. La primera obra, de Marcelo Caminiti, rinde homenaje al Originario de las sierras cordobesas y a los primeros pueblos cazadores y agricultores. La segunda, realizada por Luciano Carbajo, representa al Peón Rural Mestizo como el gaucho serrano que forjó las tradiciones actuales fusionando raíces indígenas, africanas y europeas. La tercera escultura, de Ariel Conti, distingue a Mercedes Prado Núñez, dueña de la estancia Santa Rosa que donó en 1877 las tierras para fundar la localidad junto a su esposo Estanislao Baños. Por último, la obra de Javier Rivara dedicada a los Inmigrantes de todos los tiempos reconoce tanto a las corrientes europeas históricas como a las familias de diversas provincias argentinas que llegan cada año.',
    category: 'paseos',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/paseo-historia-1.jpg'],
  },
  {
    title: 'Chau Sostenido',
    description:
      'Espacio de reflexión y recuerdos que nos convoca a pensar la realidad desde la ausencia de nuestros afectos y a considerar que ellos nos siguen acompañando con un aura de nostalgias. Para aquellos que vivieron y amaron este lugar. <br> Emplazado a orillas del río y formando parte de nuestra hermosa costanera. <br> <strong> Autor: Oscar De La Mano </strong>',
    category: 'paseos',
    gallery: ['https://municipiosantarosa.com.ar/assets/images/chau-1.jpg'],
  },
]

export const bienestarItems: HacerItem[] = [
  {
    title: 'Complejo Valle del Sol',
    description:
      'Complejo de salud integral, desarrollo personal y relajación. Ofrece clases de yoga, meditación, spa con tratamientos de masajes, y programas de bienestar holístico en un entorno rodeado de naturaleza.',
    category: 'bienestar',
    address: 'RUTA N° 5 KM.93, 5',
    phone: '(03546) 15543983',
    web: 'https://complejovalledelsol.com/',
    gallery: ['/images/placeholder/valle-sol.svg'],
  },
  {
    title: 'Complejo Coovaeco',
    description:
      'Centro de bienestar con condiciones ambientales naturales de las sierras. Combina spa, hidroterapia, masajes terapéuticos y clases de fitness al aire libre para una experiencia de relajación total.',
    category: 'bienestar',
    address: 'AV. DE LOS PÁJAROS S/N',
    phone: '(0341) 155627713',
    web: 'https://www.complejocoovaeco.com.ar/',
    gallery: ['/images/placeholder/coovaeco.svg'],
  },
  {
    title: 'Hotel Evita',
    description:
      'Situado a orillas del río para disfrutar de la naturaleza con comodidad. Ofrece acogida, restaurante con vista al río y espacios para eventos privados en un entorno privilegiado.',
    category: 'bienestar',
    address: 'RUTA N° 5 KM 90',
    phone: '(03546) 424099',
    gallery: ['/images/placeholder/hotel-evita.svg'],
  },
  {
    title: 'Armonías del Río',
    description:
      'Centro de bienestar con espacios para el cuidado personal y relajación. Proporciona tratamientos de spa, masajes, y sesiones de bienestar emocional en un ambiente acogedor junto al río.',
    category: 'bienestar',
    address: 'CNO. REAL KM 6',
    phone: '(0297) 154138343',
    web: 'https://armoniasdelrio.com.ar/',
    gallery: ['/images/placeholder/armonias-rio.svg'],
  },
  {
    title: 'Hotel Casablanca',
    description: 'Establecimiento con encanto histórico ofreciendo servicios de bienestar.',
    category: 'bienestar',
    address: 'EL NOGAL 33',
    phone: '(03546) 426174',
    web: 'https://www.hotelcasablancacba.com.ar/',
  },
]

interface HacerCategory {
  name: string
  label: string
  description?: string
  items: HacerItem[]
}

export const hacerCategories: HacerCategory[] = [
  {
    name: 'cicloturismo',
    label: 'Cicloturismo',
    description:
      'Para los aficionados al turismo aventura, recorrer los senderos de Santa Rosa en bicicleta es una excelente alternativa disponible todo el año. La localidad cuenta con dos locales comerciales que ofrecen el alquiler de rodados tanto por hora como por día, permitiendo explorar los circuitos serranos y la costanera con total flexibilidad.',
    items: cicloturismoItems,
  },
  {
    name: 'cabalgatas',
    label: 'Cabalgatas',
    description:
      'Para los amantes de la aventura al aire libre, las cabalgatas son una opción para disfrutar paseos recorriendo cascos históricos de estancias, paisajes serranos, cruces de río y espacios de naturaleza autóctona. Para aquellos que deseen optar por una cabalgata en un espacio más agreste, se pueden contactar con "Tribu Serrana".',
    items: cabalgatasItems,
  },
  {
    name: 'senderismo',
    label: 'Senderismo',
    description:
      'Explorá los caminos de la sierra y las orillas del río. Desde caminatas fáciles hasta trekkings de mayor exigencia, cada paso revela paisajes únicos del Valle de Calamuchita.',
    items: senderismoItems,
  },
  {
    name: 'historia',
    label: 'Nuestra Historia',
    description:
      'Santa Rosa de Calamuchita combina una rica herencia histórica con un entorno natural idóneo para las actividades al aire libre. El patrimonio local invita a reconstruir el legado de las generaciones precedentes.',
    items: historiaItems,
  },
]

export const hacerCategoryGradients: Record<string, string> = {
  Cicloturismo: 'linear-gradient(135deg, #3AABB5, #0E98AE)',
  Cabalgatas: 'linear-gradient(135deg, #92C14A, #B9CF41)',
  Senderismo: 'linear-gradient(135deg, #0E98AE, #3AABB5)',
  'Nuestra Historia': 'linear-gradient(135deg, #F89C32, #F37335)',
}

export interface VisitSubcategory {
  name: string
  label: string
  description?: string
  items: HacerItem[]
}

export interface VisitCategory {
  name: string
  label: string
  description: string
  items?: HacerItem[]
  subcategories?: VisitSubcategory[]
}

export const visitarCategories: VisitCategory[] = [
  {
    name: 'naturaleza',
    label: 'Descubrí la Naturaleza',
    description:
      'Hacé una pausa y descubrí la naturaleza en su estado más puro. Contemplá las sierras, caminá junto al río transparente y disfrutá de los paisajes maravillosos que te esperan a cada paso. En nuestra ciudad, lo simple se transforma en un recuerdo inolvidable. ¿Te lo vas a perder?',
    items: natureItems,
    subcategories: [
      {
        name: 'costanera-y-balnearios',
        label: 'Costanera y Balnearios',
        description:
          'El río Santa Rosa constituye uno de los principales atractivos naturales de la ciudad y se consolida como el eje central de su oferta recreativa. A partir de su curso fluvial se desprenden múltiples actividades al aire libre que invitan a acompañar su recorrido, permitiendo a residentes y visitantes explorar el entorno y aprovechar al máximo el potencial',
        items: balneariosItems,
      },
    ],
  },
  {
    name: 'cultura',
    label: 'Cultura y Entretenimiento',
    description:
      'La localidad despliega un abanico de actividades recreativas diseñadas para incentivar el encuentro social, el esparcimiento y el disfrute pleno de los visitantes y locales durante todo el año. Esta oferta combina opciones recreativas desafiantes con espacios de interés cultural, consolidando a la ciudad como un destino que equilibra la naturaleza, la diversión y la vida comunitaria.',
    subcategories: [
      {
        name: 'atractivos-culturales',
        label: 'Atractivos Culturales',
        items: cultureItems,
      },
      {
        name: 'esparcimiento',
        label: 'Esparcimiento',
        description: 'Santa Rosa ofrece una amplia variedad de actividades recreativas para complementar la experiencia de los visitantes. Tras recorrer el río, ascender los senderos de montaña, visitar los museos locales y registrar la clásica fotografía en la Escalera de los Inmigrantes, la localidad dispone de múltiples opciones de entretenimiento y esparcimiento adaptadas a las diferentes preferencias.',
        items: esparcimientoItems,
      },
      {
        name: 'artesanos',
        label: 'Artesanos',
        description: 'Descubrí la riqueza del trabajo artesanal local. Desde productos de cuero y madera hasta joyería y textiles, estos espacios conservan vivas las técnicas tradicionales y ofrecen piezas únicas.',
        items: artesanosItems,
      },
      {
        name: 'camino-productor',
        label: 'Camino del Productor',
        description: 'Un recorrido por la creatividad local. Productores artesanales que transforman materiales naturales en productos únicos: mates tallados, aceites esenciales, miel artesanal, cerámica y cerveza artesanal. Un descubrimiento de auténtica sabor y tradición.',
        items: caminoProductorItems,
      },
    ],
  },
  {
    name: 'paseos',
    label: 'Paseos / Lugares de Interés',
    description:
      'Santa Rosa de Calamuchita es uno de los destinos más atractivos de la provincia gracias a la combinación de su entorno natural, su legado histórico y su moderna arquitectura.',
    items: paseosItems,
  },
]

export const visitarCategoryGradients: Record<string, string> = {
  'Descubrí la Naturaleza': 'linear-gradient(135deg, #92C14A, #B9CF41)',
  'Cultura y Entretenimiento': 'linear-gradient(135deg, #F37335, #F89C32)',
  'Paseos / Lugares de Interés': 'linear-gradient(135deg, #0E98AE, #3AABB5)',
}

export const visitarSubcategoryGradients: Record<string, string> = {
  'Atractivos Culturales': 'linear-gradient(135deg, #F37335, #E29578)',
  Esparcimiento: 'linear-gradient(135deg, #3AABB5, #0E98AE)',
  Artesanos: 'linear-gradient(135deg, #F89C32, #B9CF41)',
  'Camino del Productor': 'linear-gradient(135deg, #F89C32, #F37335)',
  'Costanera y Balnearios': 'linear-gradient(135deg, #0E98AE, #3AABB5)',
}

export const seasonData = [
  {
    name: 'verano',
    label: 'Verano',
    intro:
      'La época estival en Santa Rosa se consolida como el ciclo principal del movimiento turístico regional. El flujo de visitantes diurnos se concentra a lo largo de la franja costera con playas locales que brindan áreas equipadas y servicios gastronómicos al aire libre.',
  },
  {
    name: 'otonio',
    label: 'Otoño',
    intro:
      'Descubrí un mundo de colores. En Santa Rosa podés disfrutar de la calma de las Sierras y llenar tus ojos del color ocre y amarronado que tiñe nuestra ciudad.',
  },
  {
    name: 'invierno',
    label: 'Invierno',
    intro:
      '¡Vení a vivir la naturaleza, vení a ser feliz! Lo simple se vuelve inolvidable: una caminata por la costanera, una escalada al Cerro Vía Crucis, la sorpresa al llegar a La Cascada.',
  },
  {
    name: 'primavera',
    label: 'Primavera',
    intro:
      '¡Un renacer de colores, un reencuentro con los aromas! Santa Rosa se viste de verde y florecen las más coloridas flores.',
  },
]
