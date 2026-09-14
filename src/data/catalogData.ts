// @ts-ignore
import { client } from "../lib/sanity";

// Product images - Equipamiento Taller
import imgAleron from "@/assets/products/aleron-estanteria.jpg";
import imgAleron2 from "@/assets/products/aleron-estanteria2.jpg";
import imgArmarios from "@/assets/products/armarios.jpg";
import imgArmarios2 from "@/assets/products/armarios2.jpg";
import imgCesto from "@/assets/products/cesto-basura.jpg";
import imgCesto2 from "@/assets/products/cesto-basura2.jpg";
import imgCaballeteTrasero from "@/assets/products/caballete-trasero.jpg";
import imgCaballeteTrsero2 from "@/assets/products/caballete-trasero2.jpg";
import imgCaballeteCentral from "@/assets/products/caballete-central.jpg";
import imgElevador from "@/assets/products/elevador-motos.jpg";
import imgElevador2 from "@/assets/products/elevador-motos2.jpg";
import imgEstanteria from "@/assets/products/estanteria-organizadora.jpg";
import imgEstanteria2 from "@/assets/products/estanteria-organizadora2.jpg";
import imgLeneros from "@/assets/products/leneros.jpg";
import imgLeneros2 from "@/assets/products/leneros2.jpg";
import imgMesaTrabajo from "@/assets/products/mesa-trabajo.jpg";
import imgMesaTrabajo2 from "@/assets/products/mesa-trabajo2.jpg";
import imgMesaMovil from "@/assets/products/mesa-movil.jpg";
import imgMesaMovil2 from "@/assets/products/mesa-movil2.jpg";
import imgMesaCompeticion from "@/assets/products/mesa-competicion.jpg";
import imgMesaCompeticion2 from "@/assets/products/mesa-competicion2.jpg";
import imgRampaAutos from "@/assets/products/rampa-autos.png";
import imgRampaAutos2 from "@/assets/products/rampa-autos2.png";
import imgRampaMotos from "@/assets/products/rampa-motos.jpg";
import imgRampaMotos2 from "@/assets/products/rampa-motos2.jpg";
import imgSilla from "@/assets/products/silla-detailing.jpg";
import imgSilla2 from "@/assets/products/silla-detailing2.jpg";
import imgSoporte from "@/assets/products/soporte-trailer.jpg";
import imgSoporte2 from "@/assets/products/soporte-trailer2.jpg";

// Product images - Carros
import imgCarro09Black from "@/assets/products/carro-cod09-black.jpg";
import imgCarro09Gray from "@/assets/products/carro-cod09-gray.jpg";
import imgCarro10Black from "@/assets/products/carro-cod10-2cajones-2estantes-black.jpg";
import imgCarro10Gray from "@/assets/products/carro-cod10-2cajones-2estantes-gray.jpg";
import imgCarro11MaderaBlack from "@/assets/products/carro-cod11-2cajones-madera-black.jpg";
import imgCarro11MaderaGray from "@/assets/products/carro-cod11-2cajones-madera-gray.jpg";
import imgCarro12 from "@/assets/products/carro-cod12.jpg";
import imgCarro122 from "@/assets/products/carro-cod12-2.jpg";
import imgCarro13 from "@/assets/products/carro-cod13.jpg";
import imgCarro132 from "@/assets/products/carro-cod13-2.jpg";
import imgCarro14Black from "@/assets/products/carro-cod14-black.jpg";
import imgCarro14Gray from "@/assets/products/carro-cod14-gray.jpg";
import imgCarro15Black from "@/assets/products/carro-cod15-black.jpg";
import imgCarro15Gray from "@/assets/products/carro-cod15-gray.jpg";
import imgCarro16Black from "@/assets/products/carro-cod16-black.jpg";
import imgCarro16Gray from "@/assets/products/carro-cod16-gray.jpg";
import imgCarro17 from "@/assets/products/carro-cod17.jpg";
import imgCarro172 from "@/assets/products/carro-cod17-2.jpg";
import imgCarro18 from "@/assets/products/carro-cod18.jpg";
import imgCarro182 from "@/assets/products/carro-cod18-2.jpg";
import imgCarro2Estaciones from "@/assets/products/carro-2estaciones.png";
import imgCarro2EstacionesMaderaGris from "@/assets/products/carro-2estaciones-madera-gris.png";
import imgCarro2EstacionesMaderaNegro from "@/assets/products/carro-2estaciones-madera-negro.png";

const CARRO_DESCRIPTION = "• Pintura en polvo al horno (gris o negro)\n• Correderas telescópicas\n• Accesorio secador opcional\n• Ruedas con trabas\n• 100% chapa con corte láser";

// Product images - Racing
import imgHilux from "@/assets/products/racing-hilux.jpg";
import imgAmarok from "@/assets/products/racing-amarok.jpg";
import imgRanger from "@/assets/products/racing-ranger.jpg";
import imgRam from "@/assets/products/racing-ram.jpg";
import imgFrontier from "@/assets/products/racing-frontier.jpg";
import imgS10 from "@/assets/products/racing-s10.jpg";
import imgStarlinkSopapas from "@/assets/products/starlink-sopapas.jpg";
import imgStarlinkImanes from "@/assets/products/starlink-imanes.jpg";
import imgStarlinkBarra from "@/assets/products/starlink-barra.jpg";

// Cover images
import catalogTaller from "@/assets/catalog-taller.jpg";
import catalogCarros from "@/assets/catalog-studio.png";
import catalogCamioneta from "@/assets/catalog-camioneta.jpg";

export interface ProductVariant {
  code: string;
  name: string;
  price: string;
}

export interface Product {
  id: string;
  name: string;
  image?: string;
  images?: string[];
  description: string;
  dimensions?: string;
  variants: ProductVariant[];
  note?: string;
}

export interface CatalogCategory {
  id: string;
  title: string;
  subtitle: string;
  cover: string;
  products: Product[];
}

export const catalogs: CatalogCategory[] = [
  {
    id: "taller",
    title: "Equipamiento para Taller",
    subtitle: "Soluciones profesionales para tu espacio de trabajo",
    cover: catalogTaller,
    products: [
      {
        id: "aleron",
        name: "Alerón estantería",
        images: [imgAleron, imgAleron2],
        description: "• Pintura en polvo al horno (gris o negro)\n• Permite regularlo\n• 100% chapa con corte láser\n• Logo grabado con láser",
        dimensions: "100cm / 35cm",
        variants: [{ code: "COD-01", name: "Alerón estantería", price: "$135.000" }],
      },
      {
        id: "armarios",
        name: "Armarios",
        images: [imgArmarios, imgArmarios2],
        description: "• Pintura en polvo al horno (gris o negro)\n• 100% chapa con corte láser\n• 4 estanterías internas",
        variants: [
          { code: "COD-02", name: "Armario 1 Puerta", price: "$488.000" },
          { code: "COD-03", name: "Armario 1 Puerta Galvanizado", price: "$646.000" },
          { code: "COD-04", name: "Armario 5 Puertas", price: "$1.228.000" },
          { code: "COD-05", name: "Armario 5 Puertas Galvanizado", price: "$1.344.000" },
        ],
      },
      {
        id: "cesto",
        name: "Cesto de Basura",
        images: [imgCesto, imgCesto2],
        description: "• Pintura en polvo al horno (gris o negro)\n• 100% chapa con corte láser\n• Permite rotación",
        dimensions: "35cm / 35cm / 70cm",
        variants: [{ code: "COD-06", name: "Cesto de Basura", price: "$241.000" }],
      },
      {
        id: "caballete-trasero",
        name: "Caballete Trasero",
        images: [imgCaballeteTrasero, imgCaballeteTrsero2],
        description: "• Horquillas para levantar desde spools\n• Paletas para horquillón\n• Pintura en polvo al horno (gris o negro)\n• Piezas de diseño cortadas con láser\n• 100% chapa con corte láser.",
        variants: [{ code: "COD-07", name: "Caballete Trasero", price: "$141.000" }],
      },
      {
        id: "caballete-central",
        name: "Caballete Central",
        image: imgCaballeteCentral,
        description: "• Pintura en polvo al horno (gris o negro)\n• Gomas en la parte superior\n• 100% chapa con corte láser.",
        variants: [{ code: "COD-08", name: "Caballete Central", price: "$121.000" }],
      },
      {
        id: "elevador",
        name: "Elevador de Motos",
        images: [imgElevador, imgElevador2],
        description: "• Pintura en polvo al horno (gris o negro)\n• Incluye gato hidráulico y rampa\n• Altura máxima: 70 cm\n• Soporta hasta 180kg aproximadamente\n• 100% chapa con corte láser",
        dimensions: "200cm / 45cm / 70cm Altura Máxima",
        variants: [{ code: "COD-19", name: "Elevador de Motos", price: "$690.000" }],
      },
      {
        id: "estanteria",
        name: "Estantería Organizadora",
        images: [imgEstanteria, imgEstanteria2],
        description: "• Pintura en polvo al horno (gris o negro)\n• Cuenta con 1 porta destornilladores\n• 4 espacios para colgar herramientas manuales\n• 2 estanterías\n• 100% chapa con corte láser.",
        dimensions: "60cm / 50cm / 30cm",
        variants: [{ code: "COD-20", name: "Estantería Colgante", price: "$197.000" }],
      },
      {
        id: "leneros",
        name: "Leñeros",
        images: [imgLeneros, imgLeneros2],
        description: "• Pintura en polvo al horno (gris o negro)\n• Ruedas con trabas.",
        variants: [{ code: "COD-21", name: "Leñeros", price: "$169.000" }],
      },
      {
        id: "mesa-trabajo",
        name: "Mesa de Trabajo",
        images: [imgMesaTrabajo, imgMesaTrabajo2],
        description: "• Pintura en polvo al horno (gris o negro)\n• Correderas telescópicas en los cajones\n• Un estante en la parte inferior\n• 100% chapa con corte láser.",
        dimensions: "150cm / 90cm / 110cm",
        variants: [{ code: "COD-22", name: "Mesa de Trabajo", price: "$732.000" }],
      },
      {
        id: "mesa-movil",
        name: "Mesa Móvil",
        images: [imgMesaMovil, imgMesaMovil2],
        description: "• Pintura en polvo al horno (gris o negro)\n• Ruedas con trabas\n• 100% chapa con corte láser",
        dimensions: "185cm / 70cm / 85cm",
        variants: [{ code: "COD-23", name: "Mesa Móvil", price: "$771.000" }],
      },
      {
        id: "mesa-competicion",
        name: "Mesa Competición plegable",
        images: [imgMesaCompeticion, imgMesaCompeticion2],
        description: "• Pintura en polvo al horno (gris o negro)\n• Plegable\n• Logo Merpro con grabado láser\n• 100% chapa con corte láser.",
        dimensions: "115cm / 60cm / 100cm",
        variants: [{ code: "COD-24", name: "Mesa Competición", price: "$306.000" }],
      },
      {
        id: "rampa-autos",
        name: "Rampa para Autos",
        images: [imgRampaAutos, imgRampaAutos2],
        description: "• Pintura en polvo al horno (gris o negro)\n• Correderas telescópicas\n• Soporta cualquier tipo de auto o camioneta\n• 100% chapa con corte láser.",
        dimensions: "108cm / 32cm / 31cm",
        variants: [
          { code: "COD-25", name: "Rampa Autos / Camionetas", price: "$405.000" },
          { code: "COD-26", name: "Rampa Autos / Camionetas Larga", price: "$448.000" },
        ],
      },
      {
        id: "rampa-motos",
        name: "Rampa Móvil Motos",
        images: [imgRampaMotos, imgRampaMotos2],
        description: "• Pintura en polvo al horno (gris o negro)\n• Soporta hasta 400kg\n• Universal para todo tipo de motos\n• Ruedas con trabas\n• 100% chapa con corte láser.",
        variants: [
          { code: "COD-27", name: "Rampa Móvil Motos", price: "$583.000" },
          { code: "COD-28", name: "Soporte Delantero Motos", price: "$180.000" },
        ],
      },
      {
        id: "silla",
        name: "Silla Detailing",
        images: [imgSilla, imgSilla2],
        description: "• Pintura en polvo al horno (gris o negro)\n• Estantería integrada: tus herramientas siempre a mano\n• Tapizado en cuero: resistencia y elegancia\n• Ruedas\n• 100% chapa con corte láser.",
        dimensions: "42cm / 35cm / 35cm",
        variants: [{ code: "COD-29", name: "Silla Detailing", price: "$162.000" }],
      },
      {
        id: "soporte-trailer",
        name: "Soporte para tráiler",
        images: [imgSoporte, imgSoporte2],
        description: "• Pintura en polvo al horno (gris o negro)\\n• Universal para todo tipo de motos\\n• 100% chapa con corte láser.",
        variants: [{ code: "COD-28", name: "Soporte para tráiler ", price: "$180.000" }],
      },
    ],
  },
  {
    id: "carros",
    title: "Carros de Herramientas",
    subtitle: "Organización y movilidad para tu espacio de trabajo.",
    cover: catalogCarros,
    products: [
      {
        id: "carro-09",
        name: "Carro 1 Cajonera y 2 Estantes",
        images: [imgCarro09Black, imgCarro09Gray],
        description: CARRO_DESCRIPTION,
        dimensions: "80cm / 40cm / 90cm",
        variants: [{ code: "COD-09", name: "Carro 1 Cajonera y 2 Estantes", price: "$339.000" }],
      },
      {
        id: "carro-10",
        name: "Carro 2 Cajoneras y 2 Estantes",
        images: [imgCarro10Black, imgCarro10Gray],
        description: CARRO_DESCRIPTION,
        dimensions: "80cm / 40cm / 90cm",
        variants: [{ code: "COD-10", name: "Carro 2 Cajoneras y 2 Estantes", price: "$353.000" }],
      },
      {
        id: "carro-12",
        name: "Carro 2 Cajoneras y 2 Estantes con Tapa de Madera",
        images: [imgCarro11MaderaBlack, imgCarro11MaderaGray],
        description: CARRO_DESCRIPTION,
        dimensions: "80cm / 40cm / 90cm",
        variants: [{ code: "COD-12", name: "Carro 2 Cajoneras y 2 Estantes con Tapa de Madera", price: "$366.000" }],
      },
      {
        id: "carro-11",
        name: "Carro 1 Cajon y 2 Estantes, Tapa Madera",
        images: [imgCarro12, imgCarro122],
        description: CARRO_DESCRIPTION,
        dimensions: "80cm / 40cm / 90cm",
        variants: [{ code: "COD-11", name: "Carro 1 Cajon, Tapa Madera", price: "$348.000" }],
      },
      {
        id: "carro-13",
        name: "Carro 1 Cajoneras y 2 Puertas",
        images: [imgCarro13, imgCarro132],
        description: CARRO_DESCRIPTION,
        dimensions: "80cm / 40cm / 90cm",
        variants: [{ code: "COD-13", name: "Carro 1 Cajoneras y 2 Puertas", price: "$375.000" }],
      },
      {
        id: "carro-14",
        name: "Carro 2 Cajoneras y 2 Puertas",
        images: [imgCarro14Black, imgCarro14Gray],
        description: CARRO_DESCRIPTION,
        dimensions: "80cm / 40cm / 90cm",
        variants: [{ code: "COD-14", name: "Carro 2 Cajoneras y 2 Puertas", price: "$385.000" }],
      },
      {
        id: "carro-15",
        name: "Carro 1 Estante y 2 Puertas",
        images: [imgCarro15Black, imgCarro15Gray],
        description: CARRO_DESCRIPTION,
        dimensions: "80cm / 40cm / 90cm",
        variants: [{ code: "COD-15", name: "Carro 1 Estante y 2 Puertas", price: "$354.000" }],
      },
      {
        id: "carro-16",
        name: "Carro 3 Estantes",
        images: [imgCarro16Black, imgCarro16Gray],
        description: CARRO_DESCRIPTION,
        dimensions: "80cm / 40cm / 90cm",
        variants: [{ code: "COD-16", name: "Carro 3 Estantes", price: "$266.000" }],
      },
      {
        id: "carro-17",
        name: "Carro 5 Cajones Grande",
        images: [imgCarro17, imgCarro172],
        description: CARRO_DESCRIPTION,
        dimensions: "80cm / 40cm / 90cm",
        variants: [{ code: "COD-17", name: "Carro 5 Cajones Grande", price: "$627.000" }],
      },
      {
        id: "carro-18",
        name: "Carro 5 Cajones Chico",
        images: [imgCarro18, imgCarro182],
        description: CARRO_DESCRIPTION,
        dimensions: "60cm / 40cm / 90cm",
        variants: [{ code: "COD-18", name: "Carro 5 Cajones Chico", price: "$518.000" }],
      },
      {
        id: "carro-2-estaciones",
        name: "Carro 2 Estaciones",
        images: [imgCarro2Estaciones],
        description: CARRO_DESCRIPTION,
        variants: [{ code: "COD-30", name: "Carro 2 Estaciones", price: "$840.000" }],
      },
      {
        id: "carro-2-estaciones-madera",
        name: "Carro 2 Estaciones Tapa Madera",
        images: [imgCarro2EstacionesMaderaGris, imgCarro2EstacionesMaderaNegro],
        description: CARRO_DESCRIPTION,
        variants: [{ code: "COD-31", name: "Carro 2 Estaciones Tapa Madera", price: "$840.000" }],
      },
    ],
  },
{
    id: "racing",
    title: "Separadores y Enganches",
    subtitle: "Accesorios para camionetas",
    cover: catalogCamioneta,
    products: [
      {
        id: "hilux",
        name: "Toyota Hilux",
        images: [imgHilux],
        description: "Separadores y enganches.",
        variants: [
          { code: "COD-A1", name: "Separadores +05 30mm", price: "$429.000" },
          { code: "COD-A7", name: "Enganche +16 perno", price: "$507.000" },
          { code: "COD-A8", name: "Enganche +16 bocha", price: "$489.000" },
        ],
      },
      {
        id: "amarok",
        name: "Volkswagen Amarok",
        images: [imgAmarok],
        description: "Separadores y enganches.",
        variants: [
          { code: "COD-A2", name: "Separadores +10 30mm", price: "$385.000" },
          { code: "COD-A9", name: "Enganche +10 perno", price: "$368.000" },
          { code: "COD-A10", name: "Enganche +10 bocha", price: "$349.000" },
        ],
      },
      {
        id: "ranger",
        name: "Ford Ranger",
        images: [imgRanger],
        description: "Separadores y enganches.",
        variants: [
          { code: "COD-A3", name: "Separadores +12 30mm", price: "$429.000" },
          { code: "COD-A11", name: "Enganche +23 perno", price: "$518.000" },
          { code: "COD-A12", name: "Enganche +23 bocha", price: "$504.000" },
        ],
      },
      {
        id: "ram",
        name: "Dodge RAM",
        images: [imgRam],
        description: "Separadores y enganches.",
        variants: [
          { code: "COD-A4", name: "Separadores +10 30mm", price: "$538.000" }],
      },
      {
        id: "frontier",
        name: "Nissan Frontier",
        images: [imgFrontier],
        description: "Separadores y enganches.",
        variants: [
          { code: "COD-A5", name: "Separadores +16 30mm", price: "$456.000" },
          { code: "COD-A13", name: "Enganche +16 Perno", price: "$471.000" },
          { code: "COD-A14", name: "Enganche +16 Bocha", price: "$453.000" },
        ],
      },
      {
        id: "s10",
        name: "Chevrolet S10",
        images: [imgS10],
        description: "Separadores y enganches.",
        variants: [
          { code: "COD-A6", name: "Separadores +12 30mm", price: "$445.000" },
          { code: "COD-A15", name: "Enganche +12 Perno", price: "$481.000" },
          { code: "COD-A16", name: "Enganche +12 Bocha", price: "$462.000" },
        ],
      },
      {
        id: "soporte-starlink-mini",
        name: "Soporte Starlink Mini",
        images: [imgStarlinkSopapas, imgStarlinkImanes, imgStarlinkBarra],
        description: "• Con sopapas: para colocar desde el interior del parabrisas o vidrio\n• Con imanes: para instalar sobre el techo del vehículo sin perforaciones\n• Para barra de camioneta: ideal para quienes ya cuentan con barras portaequipaje",
        variants: [
          { code: "COD-SL1", name: "Soporte Starlink Mini con sopapas", price: "$75.000" },
          { code: "COD-SL2", name: "Soporte Starlink Mini con imanes", price: "$80.000" },
          { code: "COD-SL3", name: "Soporte Starlink Mini para barra de camioneta", price: "$90.000" },
        ],
      },
    ],
  },
];

export const getUpdatedPrices = async () => {
  if (typeof window === "undefined") return;

  try {
    console.log("Intentando conectar con Sanity...");
    const sanityProducts = await client.fetch(`*[_type == "product"]{name, price}`);
    
    console.log("Datos recibidos:", sanityProducts);

    if (!sanityProducts || sanityProducts.length === 0) return;

    catalogs.forEach(category => {
      category.products.forEach(product => {
        const updated = sanityProducts.find((p: any) => 
          p.name?.trim().toLowerCase() === product.name.trim().toLowerCase()
        );

        if (updated?.price) {
          const formattedPrice = new Intl.NumberFormat('es-AR', {
            style: 'currency', currency: 'ARS', maximumFractionDigits: 0
          }).format(Number(updated.price));

          product.variants[0].price = formattedPrice;
        }
      });
    });

    // Avisamos al sistema que los precios cambiaron
    window.dispatchEvent(new CustomEvent('catalogs-updated'));
  } catch (e) {
    console.error("Error cargando precios:", e);
  }
};

// ESTO ES CLAVE: Ejecutar al cargar la página
if (typeof window !== "undefined") {
  getUpdatedPrices();
}
