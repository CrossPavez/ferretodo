/* FerreTodo — datos del catálogo (demo). Precios referenciales, no constituyen oferta. */
(function () {
  "use strict";

  var STORES = {
    sodimac:    { name: "Sodimac",    url: "https://www.sodimac.cl" },
    easy:       { name: "Easy",       url: "https://www.easy.cl" },
    construmart:{ name: "Construmart",url: "https://www.construmart.cl" },
    imperial:   { name: "Imperial",   url: "https://www.imperial.cl" },
    chilemat:   { name: "Chilemat",   url: "https://www.chilemat.cl" }
  };

  var CATS = [
    { id: "electricas",  name: "Herramientas Eléctricas", img: "assets/img/taladro.svg",   blurb: "Taladros, esmeriles, sierras y más" },
    { id: "manuales",    name: "Herramientas Manuales",   img: "assets/img/martillo.svg",  blurb: "Martillos, llaves, huinchas, destornilladores" },
    { id: "fijaciones",  name: "Pernos y Fijaciones",     img: "assets/img/pernos.svg",    blurb: "Pernos, tornillos, clavos y tarugos" },
    { id: "electricidad",name: "Electricidad",            img: "assets/img/cable.svg",     blurb: "Cables, alargadores e iluminación" },
    { id: "pinturas",    name: "Pinturas y Adhesivos",    img: "assets/img/latex.svg",     blurb: "Látex, esmaltes y accesorios de pintor" },
    { id: "gasfiteria",  name: "Gasfitería",              img: "assets/img/llave-paso.svg",blurb: "Llaves de paso, flexibles y sellos" },
    { id: "seguridad",   name: "Seguridad",               img: "assets/img/casco.svg",     blurb: "Cascos, guantes y protección personal" },
    { id: "jardin",      name: "Jardín y Exterior",       img: "assets/img/carretilla.svg",blurb: "Mangueras, carretillas y escaleras" }
  ];

  /* p: { id, cat, name, brand, img, rating, reviews, specs[], prices{store:precio|null} } */
  var PRODUCTS = [
    { id:"taladro-percutor", cat:"electricas", name:"Taladro Percutor 13 mm 650 W", brand:"Bosch", img:"assets/img/taladro.svg", rating:4.7, reviews:312,
      specs:["Potencia 650 W","Mandril 13 mm con llave","Velocidad variable y reversa","Función percutor para hormigón"],
      prices:{ sodimac:52990, easy:54990, construmart:49990, imperial:51990, chilemat:56990 } },
    { id:"esmeril-angular", cat:"electricas", name:"Esmeril Angular 4½\" 720 W", brand:"Makita", img:"assets/img/esmeril.svg", rating:4.8, reviews:428,
      specs:["Potencia 720 W","Disco 115 mm (4½\")","11.000 rpm","Protector ajustable sin herramientas"],
      prices:{ sodimac:39990, easy:37990, construmart:41990, imperial:36990, chilemat:null } },
    { id:"sierra-circular", cat:"electricas", name:"Sierra Circular 7¼\" 1500 W", brand:"DeWalt", img:"assets/img/sierra-circular.svg", rating:4.6, reviews:187,
      specs:["Potencia 1500 W","Hoja 184 mm (7¼\")","Corte a 90°: 65 mm","Base de acero estampado"],
      prices:{ sodimac:94990, easy:99990, construmart:null, imperial:92990, chilemat:97990 } },
    { id:"atornillador-12v", cat:"electricas", name:"Taladro Atornillador Inalámbrico 12 V", brand:"Bauker", img:"assets/img/atornillador.svg", rating:4.4, reviews:256,
      specs:["Batería 12 V ión-litio incluida","Mandril automático 10 mm","18 posiciones de torque","Luz LED de trabajo"],
      prices:{ sodimac:24990, easy:27990, construmart:26990, imperial:null, chilemat:25990 } },

    { id:"martillo-carpintero", cat:"manuales", name:"Martillo Carpintero Mango Fibra 16 oz", brand:"Stanley", img:"assets/img/martillo.svg", rating:4.7, reviews:203,
      specs:["Cabeza forjada 16 oz (450 g)","Mango fibra de vidrio antivibración","Grip antideslizante","Uña extractora curva"],
      prices:{ sodimac:9990, easy:8990, construmart:9490, imperial:9990, chilemat:8790 } },
    { id:"set-destornilladores", cat:"manuales", name:"Set 6 Destornilladores Punta Imantada", brand:"Truper", img:"assets/img/destornilladores.svg", rating:4.5, reviews:164,
      specs:["3 puntas planas + 3 Phillips","Puntas imantadas","Barra cromo-vanadio","Mango ergonómico bimaterial"],
      prices:{ sodimac:10990, easy:9990, construmart:11990, imperial:9490, chilemat:10490 } },
    { id:"llave-ajustable", cat:"manuales", name:"Llave Ajustable Cromada 10\"", brand:"Bahco", img:"assets/img/llave-ajustable.svg", rating:4.8, reviews:341,
      specs:["Apertura máx. 30 mm","Acero aleado cromado","Escala grabada mm","Ajuste de precisión"],
      prices:{ sodimac:16990, easy:15990, construmart:14990, imperial:16490, chilemat:null } },
    { id:"huincha-5m", cat:"manuales", name:"Huincha de Medir 5 m Autobloqueo", brand:"Stanley", img:"assets/img/huincha.svg", rating:4.6, reviews:518,
      specs:["Cinta 5 m × 19 mm","Autobloqueo","Carcasa con grip de goma","Clip para cinturón"],
      prices:{ sodimac:5990, easy:6490, construmart:5490, imperial:5990, chilemat:5790 } },

    { id:"pernos-hex", cat:"fijaciones", name:"Perno Hexagonal Zincado 3/8×2\" (25 un)", brand:"Mamut", img:"assets/img/pernos.svg", rating:4.5, reviews:87,
      specs:["Caja 25 unidades","Acero zincado grado 2","Incluye tuerca hexagonal","Rosca UNC 3/8\""],
      prices:{ sodimac:4290, easy:4590, construmart:3990, imperial:3890, chilemat:4190 } },
    { id:"tornillos-madera", cat:"fijaciones", name:"Tornillo Madera Fresado 6×1½\" (100 un)", brand:"Mamut", img:"assets/img/tornillos.svg", rating:4.6, reviews:132,
      specs:["Caja 100 unidades","Cabeza fresada Phillips","Zincado amarillo","Rosca gruesa alta fijación"],
      prices:{ sodimac:6990, easy:7490, construmart:6490, imperial:6290, chilemat:6790 } },
    { id:"clavos-2", cat:"fijaciones", name:"Clavo Corriente 2\" (1 kg)", brand:"Inchalam", img:"assets/img/clavos.svg", rating:4.4, reviews:59,
      specs:["Bolsa 1 kg","Largo 2\" (50 mm)","Acero pulido","Cabeza plana estriada"],
      prices:{ sodimac:3290, easy:3490, construmart:2990, imperial:3190, chilemat:2890 } },
    { id:"tarugos-kit", cat:"fijaciones", name:"Kit Tarugos Nylon 8 mm + Tornillos (50 un)", brand:"Fischer", img:"assets/img/tarugos.svg", rating:4.7, reviews:98,
      specs:["50 tarugos + 50 tornillos","Nylon de alta expansión","Para muro sólido y ladrillo","Diámetro 8 mm"],
      prices:{ sodimac:5990, easy:5490, construmart:6490, imperial:5290, chilemat:5690 } },

    { id:"cable-25m", cat:"electricidad", name:"Cable Libre de Halógenos 2,5 mm² (25 m)", brand:"Cocesa", img:"assets/img/cable.svg", rating:4.8, reviews:76,
      specs:["Rollo 25 m","Sección 2,5 mm²","Libre de halógenos (H07Z1-K)","Certificado SEC"],
      prices:{ sodimac:27990, easy:29990, construmart:25490, imperial:25990, chilemat:28990 } },
    { id:"alargador-10m", cat:"electricidad", name:"Alargador Eléctrico 10 m 10 A", brand:"Total", img:"assets/img/alargador.svg", rating:4.3, reviews:145,
      specs:["Largo 10 m","Capacidad 10 A / 2500 W","Enchufe schuko L+N+T","Cable reforzado IP20"],
      prices:{ sodimac:11990, easy:10990, construmart:12990, imperial:11490, chilemat:null } },
    { id:"ampolletas-led", cat:"electricidad", name:"Pack 3 Ampolletas LED 9 W E27 Luz Fría", brand:"Philips", img:"assets/img/ampolleta.svg", rating:4.7, reviews:264,
      specs:["Pack 3 unidades","9 W = 60 W incandescente","806 lúmenes, 6500 K","Vida útil 15.000 h"],
      prices:{ sodimac:6490, easy:5990, construmart:6990, imperial:6290, chilemat:6190 } },

    { id:"latex-galon", cat:"pinturas", name:"Látex Interior Blanco (galón)", brand:"Ceresita", img:"assets/img/latex.svg", rating:4.6, reviews:198,
      specs:["Rendimiento 40–45 m²/galón","Acabado mate lavable","Secado al tacto 30 min","Base agua, bajo olor"],
      prices:{ sodimac:16990, easy:17990, construmart:15990, imperial:16490, chilemat:15490 } },
    { id:"esmalte-agua", cat:"pinturas", name:"Esmalte al Agua Satinado 1 L", brand:"Sipa", img:"assets/img/esmalte.svg", rating:4.5, reviews:112,
      specs:["Envase 1 L","Acabado satinado","Interior y exterior","Lavable con agua"],
      prices:{ sodimac:9990, easy:9490, construmart:10490, imperial:9290, chilemat:9790 } },
    { id:"kit-rodillo", cat:"pinturas", name:"Kit Pintor: Rodillo 9\" + Brocha 2\" + Bandeja", brand:"Atlas", img:"assets/img/rodillo.svg", rating:4.4, reviews:88,
      specs:["Rodillo 9\" antigota","Brocha 2\" cerda mixta","Bandeja plástica reforzada","Para látex y esmalte al agua"],
      prices:{ sodimac:8490, easy:7990, construmart:8990, imperial:7690, chilemat:8190 } },

    { id:"llave-paso", cat:"gasfiteria", name:"Llave de Paso Bola 1/2\" Palanca", brand:"Stretto", img:"assets/img/llave-paso.svg", rating:4.7, reviews:67,
      specs:["Conexión 1/2\" HI-HI","Cuerpo latón niquelado","Palanca de acero","Presión máx. 16 bar"],
      prices:{ sodimac:7490, easy:7990, construmart:6990, imperial:7290, chilemat:6890 } },
    { id:"flexible-conexion", cat:"gasfiteria", name:"Flexible de Conexión 1/2\" 40 cm", brand:"Stretto", img:"assets/img/flexible.svg", rating:4.5, reviews:93,
      specs:["Largo 40 cm","Trenzado acero inoxidable","Conexión 1/2\" HE-HI","Sello EPDM incluido"],
      prices:{ sodimac:3990, easy:4290, construmart:3690, imperial:3490, chilemat:3890 } },
    { id:"teflon-pack", cat:"gasfiteria", name:"Cinta Teflón 12 mm × 10 m (pack 3)", brand:"Tigre", img:"assets/img/teflon.svg", rating:4.6, reviews:154,
      specs:["Pack 3 rollos","12 mm × 10 m × 0,075 mm","PTFE alta densidad","Para uniones roscadas de agua y gas"],
      prices:{ sodimac:2490, easy:2090, construmart:2690, imperial:2290, chilemat:2390 } },

    { id:"casco-seguridad", cat:"seguridad", name:"Casco de Seguridad Certificado", brand:"Libus", img:"assets/img/casco.svg", rating:4.7, reviews:176,
      specs:["Certificación ANSI Z89.1","Arnés 4 puntas con ajuste ratchet","Ranuras para accesorios","Colores de alta visibilidad"],
      prices:{ sodimac:6990, easy:7490, construmart:6490, imperial:6290, chilemat:6690 } },
    { id:"guantes-cabritilla", cat:"seguridad", name:"Guantes de Cabritilla Reforzados Talla L", brand:"Salo", img:"assets/img/guantes.svg", rating:4.5, reviews:221,
      specs:["Cuero de cabritilla flexible","Refuerzo en palma","Puño elasticado","Talla L (9)"],
      prices:{ sodimac:4990, easy:4490, construmart:5290, imperial:4290, chilemat:4690 } },
    { id:"lentes-seguridad", cat:"seguridad", name:"Lentes de Seguridad Antiempañante UV", brand:"3M", img:"assets/img/lentes.svg", rating:4.6, reviews:389,
      specs:["Filtro UV 99,9%","Tratamiento antiempañante","Policarbonato resistente a impacto","Patillas ajustables"],
      prices:{ sodimac:3490, easy:3290, construmart:3690, imperial:2990, chilemat:3190 } },

    { id:"manguera-25m", cat:"jardin", name:"Manguera de Jardín Reforzada 25 m + Pistola", brand:"Gardena", img:"assets/img/manguera.svg", rating:4.6, reviews:142,
      specs:["Largo 25 m, diámetro 1/2\"","Refuerzo trenzado antitorsión","Incluye pistola 5 funciones","Conectores de acople rápido"],
      prices:{ sodimac:19990, easy:18990, construmart:21990, imperial:17990, chilemat:18490 } },
    { id:"carretilla-65l", cat:"jardin", name:"Carretilla Metálica 65 L Rueda Neumática", brand:"Truper", img:"assets/img/carretilla.svg", rating:4.5, reviews:97,
      specs:["Capacidad 65 L / 90 kg","Tolva acero calibre 22","Rueda neumática 3.25-8","Mangos de madera barnizada"],
      prices:{ sodimac:54990, easy:52990, construmart:49990, imperial:53990, chilemat:51990 } },
    { id:"escalera-6p", cat:"jardin", name:"Escalera Tijera Aluminio 6 Peldaños", brand:"Cuprum", img:"assets/img/escalera.svg", rating:4.7, reviews:203,
      specs:["6 peldaños antideslizantes","Aluminio, peso 5,4 kg","Capacidad 102 kg","Altura 1,78 m"],
      prices:{ sodimac:46990, easy:44990, construmart:48990, imperial:43990, chilemat:45990 } }
  ];

  /* --- helpers compartidos --- */
  function minPrice(p) {
    var v = null, s = null, k;
    for (k in p.prices) if (p.prices[k] != null && (v === null || p.prices[k] < v)) { v = p.prices[k]; s = k; }
    return { value: v, store: s };
  }
  function maxPrice(p) {
    var v = null, k;
    for (k in p.prices) if (p.prices[k] != null && (v === null || p.prices[k] > v)) v = p.prices[k];
    return v;
  }
  function storeCount(p) {
    var n = 0, k;
    for (k in p.prices) if (p.prices[k] != null) n++;
    return n;
  }
  function clp(n) { return "$" + Math.round(n).toLocaleString("es-CL"); }
  /* Historial de precios determinístico (demo) — 8 meses, en torno al mínimo actual */
  function history(p) {
    var seed = 0, i;
    for (i = 0; i < p.id.length; i++) seed = (seed * 31 + p.id.charCodeAt(i)) >>> 0;
    var min = minPrice(p).value || 10000, pts = [], v = min * 1.12;
    for (i = 0; i < 8; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      var r = (seed % 1000) / 1000;                 /* 0..1 */
      v = v * (0.96 + r * 0.09);                    /* deriva suave */
      if (i === 7) v = min;                         /* el último punto = precio actual */
      pts.push(Math.round(Math.max(v, min * 0.92)));
    }
    return pts;
  }

  window.__FT__ = {
    stores: STORES, cats: CATS, products: PRODUCTS,
    minPrice: minPrice, maxPrice: maxPrice, storeCount: storeCount, clp: clp, history: history
  };
})();
