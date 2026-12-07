import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { AffiliateLink } from "@/components/AffiliateLink";
import { HubTable } from "@/components/logistics/HubTable";

const INQUIRY_PATH = "/es/contact";

const EsLogistics = () => {
  return (
    <Layout>
      <SEO
        title="Logística Japón 2026: eSIM, shinkansen y aeropuerto"
        description="Lista práctica: eSIM o Pocket WiFi, boletos de shinkansen, autobús y traslado al aeropuerto. Después, consulten un tour privado por Tokio."
        ogImage="https://tanuki-tabi-travel.com/images/og/logistics.jpg"
        ogImageAlt="Vestíbulo de llegadas de una terminal aeroportuaria de Tokio"
        canonicalPath="/es/logistics"
        hreflang={[
          { lang: "en", path: "/logistics" },
          { lang: "es", path: "/es/logistics" },
          { lang: "x-default", path: "/logistics" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Logística" },
        ]}
      />

      <div className="prose-editorial">
        <section className="relative w-full h-[460px] md:h-[540px] overflow-hidden">
          <img
            src="/images/blog/tokyo-airport-terminal.webp"
            alt="Vestíbulo de llegadas de una terminal aeroportuaria de Tokio"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            {...{ fetchpriority: "high" }} // lowercase: React 18 has no fetchPriority prop
            width={1600}
            height={1067}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/15"
            aria-hidden="true"
          />
          <div className="relative h-full container-section flex flex-col justify-end pb-12 md:pb-14">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent mb-4">Planificación del viaje</p>
              <h1 className="text-white" style={{ textShadow: "0 2px 32px rgba(0,0,0,0.45)" }}>Armen la logística — después disfruten el viaje</h1>
              <p className="mt-6 text-xl text-white/85 leading-relaxed max-w-2xl">
                Casi todo lo que hace que un viaje a Japón se sienta fácil depende de dos cosas: una conexión de datos y un asiento.
              </p>
              <p className="mt-6 flex items-center gap-2 text-sm text-white/75">
                <Calendar className="w-4 h-4" />
                Última actualización: diciembre 2026
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <aside className="article-toc hidden lg:block">
                <p className="toc-label">En esta página</p>
                <a href="#section-01"><span className="toc-num">01</span><span>Tour privado</span></a>
                <a href="#section-02"><span className="toc-num">02</span><span>Qué necesitan</span></a>
                <a href="#section-03"><span className="toc-num">03</span><span>Conexión</span></a>
                <a href="#section-04"><span className="toc-num">04</span><span>Shinkansen</span></a>
                <a href="#section-05"><span className="toc-num">05</span><span>Autobús</span></a>
                <a href="#section-06"><span className="toc-num">06</span><span>Traslado al aeropuerto</span></a>
                <a href="#section-faq"><span className="toc-num">07</span><span>Preguntas frecuentes</span></a>
                <a href="#section-closing"><span className="toc-num">08</span><span>Nota final</span></a>
              </aside>

              <article>
                <p>
                  Mapas, traducción, reservas de restaurante, un código QR en el torniquete, un mensaje para avisar que van tarde: todo es datos. El salto Tokio–Kioto, el traslado desde el aeropuerto con tres maletas y un niño cansado: todo es asientos. Resuelvan esas dos cosas antes de volar y el primer día suele sentirse tranquilo en lugar de caótico.
                </p>
                <p>
                  Esta página es una lista práctica, no un catálogo. Recorre las cuatro decisiones que enfrentan casi todos los visitantes — cómo conectarse, cómo moverse entre ciudades, si el autobús le gana al tren en un trayecto largo, y cómo llegar del aeropuerto a la primera cama — y señala herramientas de reserva que muchos viajeros usan. Esas herramientas las reservan ustedes mismos; el transporte y el alojamiento quedan en sus manos. Lo que hacemos es armar los días de sightseeing.
                </p>

                <div className="section-eyebrow"><span>Sección 01 · Tour privado</span></div>
                <h2 id="section-01" className="scroll-mt-20">Primero, un tour privado</h2>
                <p>
                  Los días privados funcionan mejor cuando la logística de abajo ya está resuelta: dónde aterrizan, cómo estarán conectados, cómo se moverán entre ciudades. Con eso fijo, el día de sightseeing se puede construir completamente alrededor de lo que quieren ver — un templo temprano antes de la multitud, un almuerzo largo, un barrio del que leyeron una vez y no recuerdan el nombre. Cuéntenos la forma del viaje; nosotros armamos el día.
                </p>
                <p className="my-8">
                  <Link to={INQUIRY_PATH} className="btn-accent" data-cta="logistics-private-tour">
                    Consultar un tour privado →
                  </Link>
                </p>
                <div className="affiliate-box">
                  <p className="affiliate-fine text-muted-foreground">Algunos enlaces de abajo son enlaces de afiliados; podemos recibir una comisión sin costo adicional para ustedes.</p>
                </div>

                <div className="section-eyebrow"><span>Sección 02 · Qué necesitan</span></div>
                <h2 id="section-02" className="scroll-mt-20">¿Cuáles de estas herramientas necesitan realmente?</h2>
                <HubTable caption="Según el tipo de viaje">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Su viaje</th>
                        <th>Suele valer la pena reservar</th>
                        <th>Suelen poder saltarse</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="scenario">Solo, primera vez, solo celular, equipaje ligero</td>
                        <td>eSIM · asiento de shinkansen si viajan en fin de semana o feriado</td>
                        <td>Pocket WiFi · traslado al aeropuerto</td>
                      </tr>
                      <tr>
                        <td className="scenario">Pareja, dos celulares, maletas medianas</td>
                        <td>eSIM (una por celular) o un Pocket WiFi · shinkansen</td>
                        <td>Traslado al aeropuerto salvo llegada tarde</td>
                      </tr>
                      <tr>
                        <td className="scenario">Familia de 4, tabletas + laptop</td>
                        <td>Pocket WiFi · shinkansen (asientos juntos) · traslado al aeropuerto</td>
                        <td>Malabares con eSIM en cuatro dispositivos</td>
                      </tr>
                      <tr>
                        <td className="scenario">Mucho equipaje (esquís, golf, maletas grandes)</td>
                        <td>Traslado al aeropuerto · asiento de shinkansen con espacio para equipaje grande</td>
                        <td>Autobús (el espacio en el maletero varía según el operador)</td>
                      </tr>
                      <tr>
                        <td className="scenario">Presupuesto primero, flexibles con el tiempo</td>
                        <td>eSIM · autobús</td>
                        <td>Traslado al aeropuerto · shinkansen</td>
                      </tr>
                    </tbody>
                  </table>
                </HubTable>

                <div className="section-eyebrow"><span>Sección 03 · Conexión</span></div>
                <h2 id="section-03" className="scroll-mt-20">1) Conexión: ¿eSIM o Pocket WiFi?</h2>
                <p>
                  El problema más común del primer día es aterrizar sin datos. Bajan del avión, abren Maps y no carga nada. La solución es decidir <em>antes</em> de volar si el celular llevará su propia conexión (eSIM) o se colgará de un router compartido (Pocket WiFi).
                </p>

                <h3 id="online-decision" className="scroll-mt-20">La decisión en una tabla</h3>
                <HubTable caption="eSIM vs Pocket WiFi">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Tipo de viajero</th>
                        <th>Suele convenir</th>
                        <th>Por qué</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="scenario">Solo / pareja, celular compatible con eSIM</td>
                        <td><strong>eSIM</strong></td>
                        <td>Se instala antes de volar; nada que recoger ni devolver</td>
                      </tr>
                      <tr>
                        <td className="scenario">Familia / 3+ dispositivos</td>
                        <td><strong>Pocket WiFi</strong></td>
                        <td>Un router compartido entre celulares, tabletas y laptops</td>
                      </tr>
                      <tr>
                        <td className="scenario">Celular bloqueado por operadora</td>
                        <td><strong>Pocket WiFi</strong></td>
                        <td>Evita límites de hardware y de bloqueo</td>
                      </tr>
                      <tr>
                        <td className="scenario">Laptop de trabajo con datos en el tren</td>
                        <td><strong>Pocket WiFi</strong> (o una eSIM que permita usar hotspot)</td>
                        <td>Una laptop no usa eSIM directamente</td>
                      </tr>
                    </tbody>
                  </table>
                </HubTable>

                <h3 id="esim" className="scroll-mt-20">eSIM</h3>
                <p>
                  Una eSIM es un perfil SIM digital que se instala escaneando un código QR. Sin tarjeta física y sin pasar por una tienda. La eSIM para Japón que enlazamos funciona con SoftBank (5G) o con IIJ (docomo 4G), según el plan que elijan. El anuncio indica que admite hotspot y tethering, y que pueden agregar más datos si se les acaban.
                </p>
                <p><strong>Cómo funciona, paso a paso</strong></p>
                <ol className="list-decimal pl-6 space-y-2 mb-6">
                  <li>Confirmen que su celular es compatible con eSIM y está liberado, y compren un plan que cubra sus fechas.</li>
                  <li>Instálenla desde la app de reservas o escaneando el código QR mientras todavía están en el WiFi de casa — no lo dejen para el aeropuerto.</li>
                  <li>Al aterrizar, seleccionen la eSIM de Japón como línea de datos y activen el roaming de datos en esa línea.</li>
                  <li>Mantengan la SIM de casa activa solo para llamadas/SMS si la necesitan, con su roaming de datos apagado.</li>
                </ol>
                <p className="my-8">
                  <AffiliateLink slug="esim-es" className="btn-outline">
                    Ver la eSIM para Japón →
                  </AffiliateLink>
                </p>

                <h3 id="pocket-wifi" className="scroll-mt-20">Pocket WiFi</h3>
                <p>
                  Un router pequeño, una conexión compartida. El router de Ninja WiFi que enlazamos usa la red de SoftBank, conecta hasta <strong>5 dispositivos</strong> y anuncia unas 9 horas de batería, con power bank gratis. Los datos son ilimitados, pero la velocidad baja a 128 kbps tras un uso intenso y se restablece al día siguiente: suficiente para mapas y mensajes, lento para videollamadas. Se recoge en un mostrador del aeropuerto (Narita, Haneda, Kansai, New Chitose, Naha y otros) y se puede devolver en el buzón de devolución de cualquiera de esos aeropuertos.
                </p>
                <p><strong>Cómo funciona, paso a paso</strong></p>
                <ol className="list-decimal pl-6 space-y-2 mb-6">
                  <li>Reserven en línea y elijan el aeropuerto de recogida y las fechas.</li>
                  <li>Al llegar, muestren el voucher en el mostrador y recojan el router y el power bank. Los mostradores tienen horario de atención, así que compárenlo con su hora de aterrizaje.</li>
                  <li>Enciéndanlo y conecten sus dispositivos al nombre de red y contraseña.</li>
                  <li>Cárguenlo cada noche — el power bank es para el día largo afuera, no reemplaza el cargador de pared.</li>
                  <li>El último día, déjenlo en el buzón de devolución del aeropuerto antes del vuelo.</li>
                </ol>
                <p className="my-8">
                  <AffiliateLink slug="pocket-wifi-es" className="btn-outline">
                    Ver Pocket WiFi →
                  </AffiliateLink>
                </p>

                <h3 id="coverage" className="scroll-mt-20">Nota de cobertura</h3>
                <p>
                  En circuitos solo urbanos casi cualquier plan sirve. En montaña, zonas rurales e islas es donde se notan las diferencias entre redes. Si su ruta sale del circuito turístico principal — senderismo en los Alpes japoneses, islas del Setouchi, onsen remotos — confirmen qué red de operadora usa el plan antes de comprar; los anuncios lo indican.
                </p>

                <div className="section-eyebrow"><span>Sección 04 · Shinkansen</span></div>
                <h2 id="section-04" className="scroll-mt-20">2) Entre ciudades: shinkansen</h2>

                <h3 id="book-ahead" className="scroll-mt-20">Por qué reservar con anticipación</h3>
                <p>
                  En horas pico, las ventanillas JR pueden tener filas largas. En fines de semana concurridos, temporada de cerezos, Golden Week y fin de año, los asientos reservados pueden agotarse.
                </p>
                <p>
                  El sitio de reservas que enlazamos vende boletos de shinkansen para las líneas Tokaido, Sanyo, Tohoku, Hokuriku, Kyushu y otras, incluidos boletos para el mismo día. En la mayoría de las rutas, el código QR que reciben es el boleto en el torniquete; en algunas, hay que escanearlo en una máquina de boletos de JR para imprimir boletos en papel, y la reserva indica cuál es su caso. Pueden cambiar la reserva en su app hasta una hora antes de la salida (si el QR no se ha usado), pero una vez emitido el boleto no se puede cancelar.
                </p>

                <h3 id="train-vs-bus" className="scroll-mt-20">Tren vs autobús</h3>
                <HubTable caption="Shinkansen vs autobús">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Prioridad</th>
                        <th>Tomen el shinkansen</th>
                        <th>Tomen el autobús</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="scenario">Tiempo</td>
                        <td>Unas 2,5 horas Tokio–Shin-Osaka (Nozomi)</td>
                        <td>Unas 8–9 horas de noche</td>
                      </tr>
                      <tr>
                        <td className="scenario">Costo</td>
                        <td>Más alto</td>
                        <td>A menudo una fracción del tren</td>
                      </tr>
                      <tr>
                        <td className="scenario">Comodidad con equipaje grande</td>
                        <td>Las maletas de más de 160 cm (largo + ancho + alto, hasta 250 cm) requieren un asiento con espacio para equipaje grande en las líneas Tokaido, Sanyo y Kyushu</td>
                        <td>Maletero; los límites varían según el operador</td>
                      </tr>
                      <tr>
                        <td className="scenario">Llegar frescos a un día de tour</td>
                        <td>Sí</td>
                        <td>El nocturno llega temprano pero cansados</td>
                      </tr>
                    </tbody>
                  </table>
                </HubTable>

                <p><strong>Cómo funciona, paso a paso</strong></p>
                <ol className="list-decimal pl-6 space-y-2 mb-6">
                  <li>Reserven ruta, fecha y hora en línea; elijan asientos reservados y cantidad de viajeros. Si una maleta supera los 160 cm en total, agreguen el espacio para equipaje grande al pagar (líneas Tokaido, Sanyo y Kyushu).</li>
                  <li>Reciban su código QR en la app de reservas.</li>
                  <li>En la mayoría de las rutas, escaneen el QR en el torniquete del shinkansen. Si la reserva indica que hay que recoger boletos, escanéenlo primero en una máquina de boletos de JR para imprimirlos.</li>
                  <li>Aborden su vagón reservado.</li>
                  <li>Guarden el QR o los boletos hasta salir en destino.</li>
                </ol>

                <p><strong>Cuándo ayuda más</strong></p>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>Primer viaje a Japón, y prefieren una interfaz en su idioma antes que SmartEX / eki-net</li>
                  <li>Asientos reservados garantizados en fines de semana, temporada de cerezos, Golden Week y fin de año</li>
                  <li>Familia de cuatro que quiere viajar junta</li>
                  <li>Equipaje grande: el asiento con espacio para equipaje grande se reserva junto con el boleto</li>
                  <li>Conexión ajustada: un día de tour privado en Kioto que empieza a media mañana después de salir de Tokio</li>
                </ul>
                <p className="my-8">
                  <AffiliateLink slug="shinkansen-es" className="btn-outline">
                    Ver boletos de shinkansen →
                  </AffiliateLink>
                </p>

                <div className="section-eyebrow"><span>Sección 05 · Autobús</span></div>
                <h2 id="section-05" className="scroll-mt-20">3) Trayectos largos con presupuesto: autobús</h2>
                <p>
                  Para un día en la zona del Fuji, los boletos de autobús Tokio–Kawaguchiko que enlazamos son sencillos: desde Shinjuku el viaje dura alrededor de 1 hora 45 minutos, hay muchas salidas al día y basta con el boleto electrónico, incluso si reservan el mismo día. Para el trayecto largo Tokio–Osaka/Kioto, los autobuses nocturnos tardan unas 8–9 horas.
                </p>

                <h3 id="bus-who" className="scroll-mt-20">A quién le conviene</h3>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>Viajeros solos o parejas con tiempo y una mochila</li>
                  <li>Un día en la zona del Fuji (Tokio–Kawaguchiko), con autobús directo desde Shinjuku</li>
                  <li>Nocturno Tokyo–Osaka/Kyoto para ahorrar una noche de hotel</li>
                </ul>

                <h3 id="overnight-bus" className="scroll-mt-20">Etiqueta y realidad del autobús nocturno</h3>
                <p>
                  Los nocturnos son habituales en el corredor Tokyo–Osaka/Kyoto. Esperen paradas cada 2–3 h, reglas de luces apagadas y silencio. Lleven antifaz y almohada de cuello; revisen el tipo de asiento antes de reservar: tres asientos por fila es más cómodo que cuatro.
                </p>
                <p><strong>Cómo funciona, paso a paso</strong></p>
                <ol className="list-decimal pl-6 space-y-2 mb-6">
                  <li>Busquen ruta y fecha; comparen horarios y tipos de asiento.</li>
                  <li>Reserven en línea. Para los boletos Tokio–Kawaguchiko que enlazamos, basta con el boleto electrónico en el celular.</li>
                  <li>Ubiquen el punto de abordaje.</li>
                  <li>Muestren el boleto al conductor, guarden el equipaje grande en el maletero si hay espacio y lleven los objetos de valor con ustedes.</li>
                  <li>Viaje, parada de descanso, llegada.</li>
                </ol>
                <p className="my-8">
                  <AffiliateLink slug="highway-bus-es" className="btn-outline">
                    Ver autobuses Tokio–Kawaguchiko →
                  </AffiliateLink>
                </p>

                <div className="section-eyebrow"><span>Sección 06 · Traslado al aeropuerto</span></div>
                <h2 id="section-06" className="scroll-mt-20">4) Aeropuerto: traslado privado</h2>

                <h3 id="train-vs-car" className="scroll-mt-20">Tren vs auto desde el aeropuerto</h3>
                <HubTable caption="Tren vs auto desde el aeropuerto">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Situación</th>
                        <th>Tren / expreso de aeropuerto</th>
                        <th>Auto pre-reservado a tarifa fija</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="scenario">Una persona, solo equipaje de mano</td>
                        <td>Funciona</td>
                        <td>Excesivo</td>
                      </tr>
                      <tr>
                        <td className="scenario">Pareja, dos maletas medianas, llegada de día</td>
                        <td>Funciona</td>
                        <td>Cómodo pero no esencial</td>
                      </tr>
                      <tr>
                        <td className="scenario">Familia con niños, jet lag, llegada de noche</td>
                        <td>Posible pero agotador</td>
                        <td>Suele valer la pena</td>
                      </tr>
                      <tr>
                        <td className="scenario">3+ maletas grandes o equipo (esquís, golf)</td>
                        <td>Incómodo en andenes y trasbordos</td>
                        <td>Sí</td>
                      </tr>
                      <tr>
                        <td className="scenario">Llegada tarde tras el último tren</td>
                        <td>No es opción</td>
                        <td>Sí</td>
                      </tr>
                    </tbody>
                  </table>
                </HubTable>

                <h3 id="airport-transfers" className="scroll-mt-20">Cómo reservar un traslado privado</h3>
                <p>
                  El sitio de reservas que enlazamos ofrece traslados privados desde Narita, Haneda y otros aeropuertos, operados por varias empresas. Se busca por número de vuelo u hora de llegada, se comparan tamaños de vehículo y precios, y se reserva con la tarifa que aparece. El tiempo de espera, el equipaje extra y las condiciones de cancelación cambian según el operador, así que revísenlos en el anuncio antes de pagar.
                </p>

                <h3 id="immigration-buffer" className="scroll-mt-20">El margen de inmigración</h3>
                <p>
                  Tras un vuelo internacional, calculen ~60–90 minutos de inmigración, equipaje y aduana antes de la hora de recogida. Reserven con su número de vuelo y revisen en el anuncio cómo maneja el operador los retrasos y el tiempo de espera.
                </p>
                <p><strong>Cómo funciona, paso a paso</strong></p>
                <ol className="list-decimal pl-6 space-y-2 mb-6">
                  <li>Reserven en línea con número de vuelo, fecha, cantidad de pasajeros y de maletas.</li>
                  <li>Reciban la confirmación con el punto de encuentro y la forma de contactar al conductor.</li>
                  <li>Pasen inmigración y aduana; avisen al conductor si hay demora.</li>
                  <li>Encuentro en llegadas, carga de equipaje, viaje al hotel.</li>
                  <li>La tarifa aparece antes de reservar; revisen en el anuncio qué incluye.</li>
                </ol>
                <p className="my-8">
                  <AffiliateLink slug="airport-transfer-es" className="btn-outline">
                    Comparar traslados al aeropuerto →
                  </AffiliateLink>
                </p>

                <div className="section-eyebrow"><span>Sección 07 · Preguntas Frecuentes</span></div>
                <h2 id="section-faq" className="scroll-mt-20">Preguntas Frecuentes</h2>
                <div className="faq-block space-y-8">
                  <div>
                    <h3>¿Necesitamos eSIM y Pocket WiFi a la vez?</h3>
                    <p>
                      Normalmente no. Solo o pareja con celulares compatibles: eSIM. Familia o varios dispositivos: Pocket WiFi.
                    </p>
                  </div>
                  <div>
                    <h3>¿Y si la eSIM no conecta al aterrizar?</h3>
                    <p>
                      Revisen que la eSIM de Japón esté elegida para datos móviles y que el roaming de datos esté activado en esa línea. Si sigue sin conectar, contacten al soporte del sitio donde reservaron. La mejor prevención es instalar el perfil en el WiFi de casa y confirmar antes que el celular esté liberado.
                    </p>
                  </div>
                  <div>
                    <h3>¿Podemos comprar boletos de shinkansen el mismo día?</h3>
                    <p>
                      Muchas veces sí, pero en fines de semana feriados los asientos reservados pueden agotarse, y las filas pueden ser largas en horas pico.
                    </p>
                  </div>
                  <div>
                    <h3>¿Vale la pena el autobús nocturno?</h3>
                    <p>
                      Ahorra un pasaje y una noche de hotel. Cuesta calidad de sueño. Si la mañana siguiente es un gran día de sightseeing, muchos viajeros prefieren el tren y una cama de verdad.
                    </p>
                  </div>
                  <div>
                    <h3>¿Con cuánta anticipación programamos la recogida en el aeropuerto?</h3>
                    <p>
                      Unos 60–90 minutos después del aterrizaje programado en vuelos internacionales. Reserven con su número de vuelo y revisen en el anuncio la política de espera del operador.
                    </p>
                  </div>
                  <div>
                    <h3>¿Tanuki Tabi Travel reserva algo de esto por nosotros?</h3>
                    <p>
                      No. Son herramientas de terceros que reservan directamente. Nosotros armamos los días de sightseeing privados; la logística alrededor queda en sus manos para que puedan cambiarla libremente.
                    </p>
                  </div>
                </div>

                <div className="section-eyebrow"><span>Sección 08 · Nota final</span></div>
                <h2 id="section-closing" className="scroll-mt-20">Nota final</h2>
                <p>
                  Son herramientas de terceros opcionales para <strong>su</strong> planificación. Tanuki Tabi Travel no gestiona transporte ni alojamiento por ustedes — y es a propósito. ¿Prefieren fijar primero los días memorables y completar la logística después? Empiecen con la consulta de tour privado al{" "}
                  <a href="#section-01" className="text-accent hover:underline">inicio de esta página</a>.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default EsLogistics;
