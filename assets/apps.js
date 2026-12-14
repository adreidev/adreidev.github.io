/* Datos de las apps y de sus demos.
   Zonas clicables (hot) en píxeles de la captura: [x, y, ancho, alto].
   on: solo en esas capturas · not: en todas menos esas · only: 'web' | 'm' · role: vista de la demo.
   parts: pantalla larga en varios tramos. */
const APPS = [
  { id:'projekt', name:'Projekt', logo:'img/lg-projekt.png', kicker:'Empresas de servicios técnicos',
    desc:'Toda la operativa de una empresa de instalaciones y mantenimiento en un solo lugar: quién trabaja dónde, qué órdenes están abiertas, cómo van los proyectos y qué queda por cobrar.',
    tags:['Planificación','Órdenes de trabajo','App del técnico','Proyectos','Facturación'],
    page:'projekt.html',
    demo:{ w:2560, h:1274,
      roles:[{ id:'oficina', label:'Oficina' }, { id:'tecnico', label:'Técnico' }],
      screens:[
        { id:'acceso', label:'Inicio' },
        { id:'panel', label:'Panel', parts:['panel','panel-2'] },
        { id:'planificacion', label:'Planificación' }, { id:'intervencion', label:'Editar intervención' },
        { id:'ordenes', label:'Órdenes' }, { id:'orden', label:'Orden de trabajo', parts:['orden','orden-2'] },
        { id:'rrhh', label:'RRHH' }, { id:'jornada', label:'Jornada' },
        { id:'ausencias', label:'Ausencias' }, { id:'rrhh-docs', label:'Documentos RRHH' },
        { id:'recursos', label:'Recursos' }, { id:'recurso', label:'Editar recurso' },
        { id:'clientes', label:'Clientes' }, { id:'cliente', label:'Cliente' },
        { id:'cliente-docs', label:'Cliente · documentos' }, { id:'cliente-informe', label:'Cliente · informe' },
        { id:'proyectos', label:'Proyectos' }, { id:'proyecto', label:'Proyecto' },
        { id:'proyecto-ot', label:'Proyecto · órdenes' }, { id:'proyecto-fact', label:'Proyecto · facturación' },
        { id:'facturacion', label:'Facturación' },
        { id:'productos', label:'Productos' }, { id:'producto', label:'Producto' },
        { id:'almacenes', label:'Almacenes' }, { id:'sector', label:'Sector de almacén' },
        { id:'entrada', label:'Fichar entrada', role:'tecnico', only:'m' },
        { id:'mijornada', label:'Mi jornada', role:'tecnico', only:'m', parts:['mijornada','mijornada-2','mijornada-3'] },
        { id:'fichar', label:'Fichar salida', role:'tecnico', only:'m' },
        { id:'planning', label:'Planificación', role:'tecnico', only:'m' },
        { id:'ot', label:'Orden de trabajo', role:'tecnico', only:'m' },
      ],
      hot:[
        /* Barra lateral (no aparece entera en modales ni en las fichas con la barra plegada) */
        { to:'panel',          r:[32,127,360,64], not:['acceso','intervencion','recurso','cliente','cliente-docs','cliente-informe','proyecto-ot','proyecto-fact'] },
        { to:'planificacion',  r:[32,216,360,64], not:['acceso','intervencion','recurso','cliente','cliente-docs','cliente-informe','proyecto-ot','proyecto-fact'] },
        { to:'ordenes',        r:[32,281,360,64], not:['acceso','intervencion','recurso','cliente','cliente-docs','cliente-informe','proyecto-ot','proyecto-fact'] },
        { to:'rrhh',           r:[32,346,360,64], not:['acceso','intervencion','recurso','cliente','cliente-docs','cliente-informe','proyecto-ot','proyecto-fact'] },
        { to:'recursos',       r:[32,411,360,64], not:['acceso','intervencion','recurso','cliente','cliente-docs','cliente-informe','proyecto-ot','proyecto-fact'] },
        { to:'clientes',       r:[32,498,360,64], not:['acceso','intervencion','recurso','cliente','cliente-docs','cliente-informe','proyecto-ot','proyecto-fact'] },
        { to:'proyectos',      r:[32,564,360,64], not:['acceso','intervencion','recurso','cliente','cliente-docs','cliente-informe','proyecto-ot','proyecto-fact'] },
        { to:'facturacion',    r:[32,629,360,64], not:['acceso','intervencion','recurso','cliente','cliente-docs','cliente-informe','proyecto-ot','proyecto-fact'] },
        { to:'productos',      r:[32,716,360,64], not:['acceso','intervencion','recurso','cliente','cliente-docs','cliente-informe','proyecto-ot','proyecto-fact'] },
        { to:'almacenes',      r:[32,781,360,64], not:['acceso','intervencion','recurso','cliente','cliente-docs','cliente-informe','proyecto-ot','proyecto-fact'] },
        { to:'panel',          r:[1856,1000,576,80],  on:['acceso'] },
        /* Panel y planificación */
        { to:'planificacion',  r:[1560,525,190,56],   on:['panel'] },
        { to:'intervencion',   r:[1590,868,180,48],   on:['planificacion'] },
        { to:'planificacion',  r:[2480,20,64,64],     on:['intervencion'] },
        { to:'planificacion',  r:[2200,1180,150,60],  on:['intervencion'] },
        /* Órdenes */
        { to:'orden',          r:[440,560,2060,70],   on:['ordenes'] },
        { to:'ordenes',        r:[450,176,280,44],    on:['orden'] },
        /* RRHH: pestañas */
        { to:'rrhh',           r:[460,352,150,60],    on:['rrhh','ausencias','rrhh-docs'] },
        { to:'jornada',        r:[870,352,140,60],    on:['rrhh','ausencias','rrhh-docs'] },
        { to:'ausencias',      r:[1040,352,170,60],   on:['rrhh','ausencias','rrhh-docs'] },
        { to:'rrhh-docs',      r:[1240,352,200,60],   on:['rrhh','ausencias','rrhh-docs'] },
        { to:'rrhh',           r:[460,192,150,60],    on:['jornada'] },
        { to:'ausencias',      r:[1040,192,170,60],   on:['jornada'] },
        { to:'rrhh-docs',      r:[1240,192,200,60],   on:['jornada'] },
        /* Recursos */
        { to:'recurso',        r:[440,630,2060,60],   on:['recursos'] },
        { to:'recursos',       r:[2480,20,64,64],     on:['recurso'] },
        { to:'recursos',       r:[2200,1180,150,60],  on:['recurso'] },
        /* Clientes */
        { to:'cliente',        r:[440,540,2060,64],   on:['clientes'] },
        { to:'clientes',       r:[160,140,140,44],    on:['cliente','cliente-docs','cliente-informe'] },
        { to:'cliente',        r:[190,340,140,56],    on:['cliente','cliente-docs','cliente-informe'] },
        { to:'cliente-docs',   r:[370,340,190,56],    on:['cliente','cliente-docs','cliente-informe'] },
        { to:'cliente-informe',r:[600,340,130,56],    on:['cliente','cliente-docs','cliente-informe'] },
        /* Proyectos */
        { to:'proyecto',       r:[440,770,2060,60],   on:['proyectos'] },
        { to:'proyectos',      r:[460,180,270,44],    on:['proyecto'] },
        { to:'proyecto-ot',    r:[570,460,200,56],    on:['proyecto'] },
        { to:'proyecto-fact',  r:[825,460,170,56],    on:['proyecto'] },
        { to:'proyectos',      r:[190,150,270,44],    on:['proyecto-ot','proyecto-fact'] },
        { to:'proyecto',       r:[145,432,150,56],    on:['proyecto-ot','proyecto-fact'] },
        { to:'proyecto-ot',    r:[295,432,250,56],    on:['proyecto-ot','proyecto-fact'] },
        { to:'proyecto-fact',  r:[555,432,170,56],    on:['proyecto-ot','proyecto-fact'] },
        /* Productos y almacenes */
        { to:'producto',       r:[440,540,2060,64],   on:['productos'] },
        { to:'productos',      r:[450,180,270,44],    on:['producto'] },
        { to:'sector',         r:[1940,512,580,40],   on:['almacenes'] },
        { to:'almacenes',      r:[2430,390,60,56],    on:['sector'] },
      ],
      /* App del técnico: img/demo/projekt/m/<id>.webp */
      m:{ w:1320, h:2868,
        hot:[
          /* Barra inferior */
          { to:'mijornada', r:[0,2679,660,189],     on:['entrada','mijornada','mijornada-2','mijornada-3','planning'] },
          { to:'planning',  r:[660,2679,660,189],   on:['entrada','mijornada','mijornada-2','mijornada-3','planning'] },
          /* Fichaje */
          { to:'mijornada', r:[124,782,1074,116],   on:['entrada'] },
          { to:'fichar',    r:[124,1025,1074,116],  on:['mijornada'] },
          { to:'planning',  r:[872,142,326,78],     on:['mijornada-3'] },
          { to:'mijornada', r:[1208,33,78,78],      on:['fichar'] },
          { to:'mijornada', r:[610,2712,210,110],   on:['fichar'] },
          { to:'mijornada', r:[872,2712,378,110],   on:['fichar'] },
          /* Planning y orden */
          { to:'ot',        r:[942,629,352,85],     on:['planning'] },
          { to:'planning',  r:[1208,33,78,78],      on:['ot'] },
        ] } } },
  { id:'finstack', name:'FinStack', logo:'img/lg-finstack.svg', kicker:'Finanzas personales',
    desc:'Una visión completa del dinero: patrimonio, cuentas y movimientos, con los cobros y pagos de los próximos 30 días para decidir antes de que pasen.',
    tags:['Patrimonio','Previsión','Presupuestos','Informes'],
    page:'finstack.html',
    /* Capturas en img/demo/finstack/<id>.webp y m/<id>.webp. Zonas clicables en píxeles de la captura: [x, y, ancho, alto].
       mparts: tramos de la versión móvil cuando no coinciden con los de escritorio. */
    demo:{ w:2560, h:1274, both:true,
      screens:[
        { id:'acceso', label:'Inicio', only:'web' },
        { id:'dashboard', label:'Panel' },
        { id:'transacciones', label:'Movimientos' }, { id:'revisar', label:'Por revisar' },
        { id:'nueva', label:'Nueva transacción' },
        { id:'cuentas', label:'Cuentas' }, { id:'cuenta', label:'Detalle de cuenta' },
        { id:'importar', label:'Importar extracto' },
        { id:'informes', label:'Informes', parts:['informes','informes-2','informes-3'], mparts:['informes','informes-2'] },
        { id:'presupuestos', label:'Presupuestos', parts:['presupuestos','presupuestos-2'] },
        { id:'objetivos', label:'Objetivos', parts:['objetivos','objetivos-2'] },
        { id:'recurrentes', label:'Recurrentes', parts:['recurrentes','recurrentes-2','recurrentes-3'], mparts:['recurrentes','recurrentes-2'] },
      ],
      hot:[
        { to:'dashboard',     r:[2198,32,186,64],  on:['acceso'] },
        { to:'dashboard',     r:[176,931,226,88],  on:['acceso'] },
        /* Barra lateral */
        { to:'dashboard',     r:[32,144,448,64],   not:['acceso','nueva'] },
        { to:'transacciones', r:[32,216,448,64],   not:['acceso','nueva'] },
        { to:'cuentas',       r:[32,288,448,64],   not:['acceso','nueva'] },
        { to:'informes',      r:[32,360,448,64],   not:['acceso','nueva'] },
        { to:'presupuestos',  r:[32,432,448,64],   not:['acceso','nueva'] },
        /* Panel */
        { to:'recurrentes',   r:[2340,680,130,50],   on:['dashboard'] },
        /* Movimientos */
        { to:'revisar',       r:[918,298,212,52],    on:['transacciones'] },
        { to:'transacciones', r:[812,298,102,52],    on:['revisar'] },
        { to:'nueva',         r:[2062,192,186,80],   on:['transacciones','revisar'] },
        { to:'transacciones', r:[2480,16,64,64],     on:['nueva'] },
        { to:'transacciones', r:[2176,1170,182,72],  on:['nueva'] },
        /* Cuentas */
        { to:'cuenta',        r:[1214,378,628,478],  on:['cuentas'] },
        { to:'importar',      r:[2166,318,288,58],   on:['cuenta'] },
        { to:'cuentas',       r:[560,196,240,36],    on:['cuenta'] },
        { to:'cuentas',       r:[600,56,124,48],     on:['cuenta','importar'] },
        { to:'cuenta',        r:[560,196,214,36],    on:['importar'] },
        /* Planificación */
        { to:'presupuestos',  r:[570,274,242,64],  on:['presupuestos','objetivos','recurrentes'] },
        { to:'objetivos',     r:[818,274,188,64],  on:['presupuestos','objetivos','recurrentes'] },
        { to:'recurrentes',   r:[1012,274,224,64], on:['presupuestos','objetivos','recurrentes'] },
        { to:'presupuestos',  r:[2262,186,232,56], on:['informes'] },
      ],
      /* Versión móvil: img/demo/finstack/m/<id>.webp (coordenadas a 1320×2868) */
      m:{ w:1320, h:2868,
        hot:[
          /* Barra inferior */
          { to:'dashboard',     r:[0,2677,220,191],   not:['nueva'] },
          { to:'transacciones', r:[220,2677,220,191], not:['nueva'] },
          { to:'cuentas',       r:[440,2677,220,191], not:['nueva'] },
          { to:'informes',      r:[660,2677,220,191], not:['nueva'] },
          { to:'presupuestos',  r:[880,2677,220,191], not:['nueva'] },
          /* Panel */
          { to:'recurrentes',   r:[1048,996,168,78],   on:['dashboard'] },
          /* Movimientos */
          { to:'revisar',       r:[217,401,313,78],    on:['transacciones'] },
          { to:'transacciones', r:[57,401,150,78],     on:['revisar'] },
          { to:'nueva',         r:[1108,2464,160,155], on:['transacciones','revisar'] },
          { to:'transacciones', r:[1203,39,78,78],     on:['nueva'] },
          { to:'transacciones', r:[743,2712,267,109],  on:['nueva'] },
          /* Cuentas */
          { to:'cuenta',        r:[49,1185,1222,647],  on:['cuentas'] },
          { to:'importar',      r:[776,430,432,88],    on:['cuenta'] },
          { to:'cuentas',       r:[47,246,355,52],     on:['cuenta'] },
          { to:'cuenta',        r:[47,246,316,52],     on:['importar'] },
          /* Planificación */
          { to:'presupuestos',  r:[63,386,340,96],  on:['presupuestos','objetivos','recurrentes'] },
          { to:'objetivos',     r:[412,386,257,96], on:['presupuestos','objetivos','recurrentes'] },
          { to:'recurrentes',   r:[680,386,307,96], on:['presupuestos','objetivos','recurrentes'] },
          { to:'presupuestos',  r:[920,254,351,87], on:['informes'] },
        ] } } },
  { id:'wrenk', name:'Wrenk', logo:'img/lg-wrenk.svg', kicker:'Flotas y mantenimiento',
    desc:'Control total de la flota en un solo panel: mantenimientos preventivos planificados, repostajes, consumo y coste real por kilómetro de cada vehículo. Menos averías imprevistas y decisiones basadas en datos.',
    tags:['Mantenimiento preventivo','Planificación','Consumo','Coste por km','Comparativa anual'],
    page:'wrenk.html',
    /* parts: pantallas largas capturadas en varios tramos; se recorren con la rueda o el botón de desplazar. */
    demo:{ w:2560, h:1274,
      screens:[
        { id:'acceso', label:'Inicio', only:'web' },
        { id:'panel', label:'Panel', parts:['panel','panel-2','panel-3'] },
        { id:'vehiculos', label:'Vehículos' }, { id:'ficha', label:'Ficha' },
        { id:'registro', label:'Registro' }, { id:'preventivos', label:'Preventivos' },
        { id:'estadisticas', label:'Estadísticas', parts:['estadisticas','estadisticas-2'] },
        { id:'documentos', label:'Documentos' },
        { id:'combustible', label:'Combustible', parts:['combustible','combustible-2'] },
        { id:'calendario', label:'Calendario' },
      ],
      hot:[
        { to:'panel',        r:[2232,42,136,72],   on:['acceso'] },
        { to:'panel',        r:[192,1062,282,80],  on:['acceso'] },
        /* Barra lateral */
        { to:'panel',        r:[34,158,64,64],     not:['acceso'] },
        { to:'vehiculos',    r:[34,255,64,64],     not:['acceso'] },
        { to:'combustible',  r:[34,326,64,64],     not:['acceso'] },
        { to:'calendario',   r:[34,421,64,64],     not:['acceso'] },
        /* Listado → ficha del Golf */
        { to:'ficha',        r:[1750,432,745,320], on:['vehiculos'] },
        /* Migas: Vehículos › Golf */
        { to:'vehiculos',    r:[270,24,136,48],  on:['ficha','registro','preventivos','estadisticas','estadisticas-2','documentos'] },
        { to:'ficha',        r:[450,24,74,48],   on:['registro','preventivos','estadisticas','estadisticas-2','documentos'] },
        /* Pestañas en la ficha */
        { to:'registro',     r:[316,698,190,64],  on:['ficha'] },
        { to:'preventivos',  r:[552,698,216,64],  on:['ficha'] },
        { to:'estadisticas', r:[810,698,176,64],  on:['ficha'] },
        { to:'documentos',   r:[1022,698,186,64], on:['ficha'] },
        /* Pestañas en las subpáginas */
        { to:'ficha',        r:[188,98,86,64],    on:['registro','preventivos','estadisticas','documentos'] },
        { to:'registro',     r:[316,98,190,64],   on:['registro','preventivos','estadisticas','documentos'] },
        { to:'preventivos',  r:[552,98,216,64],   on:['registro','preventivos','estadisticas','documentos'] },
        { to:'estadisticas', r:[810,98,176,64],   on:['registro','preventivos','estadisticas','documentos'] },
        { to:'documentos',   r:[1022,98,186,64],  on:['registro','preventivos','estadisticas','documentos'] },
      ] } },
];
