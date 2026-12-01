# Tu Paquete de Viajes · versión 4
Landing de turismo receptivo en La Pampa. GitHub Pages: rama main, / (root). URL prevista https://dgbonafina.github.io/TU_PAQUETE_DE_VIAJES/. Para comercio electrónico utilizar alojamiento que lo permita.

## Configuración
- site/config.js: contacto y URL real del canal WhatsApp; vacía hasta confirmación. Newsletter: solicitud por correo, no registro automático. Para automatizar, contratar/configurar proveedor de emailing, consentimiento, baja y protección de datos.
- 16 experiencias y 4 circuitos informativos; no hay pagos ni reservas automáticas.
- SEO: canonical, Open Graph, Twitter Card, robots.txt, sitemap, datos TravelAgency mediante JS. Validar indexación y enviar sitemap en Search Console cuando la web esté disponible. En un dominio github.io compartido, el robots.txt del subdirectorio no controla el rastreo del host.
- Fotografías de Wikimedia Commons, atribuciones en página; se cargan remotamente, con ilustraciones locales de respaldo. Logo original horizontal violeta y PDF de siete variantes de marca aportados por el titular, almacenados localmente.
- Video de Turismo La Pampa (https://www.youtube.com/watch?v=TtaMYQQXTiY) y enlace a recorrido independiente por Santa Rosa. Sin afirmación de tendencia ni millón de vistas.
- Seguridad: CSP mediante meta, sin claves ni dependencias JS externas, validación local, video solo a demanda, sin almacenamiento de datos. GitHub Pages no aplica _headers; ese archivo sirve para Netlify. Activar Enforce HTTPS en Pages, 2FA en GitHub, revisar permisos y probar navegadores. No prometer protección total.
- Certificado RNAV 13218 aportado por el titular e incorporado como imagen original. Razón social según certificado: Bonafina, Darío Gabriel. Verificar vigencia en https://agenciasdeviajes.ar/ y confirmar afiliación antes de usar el logo FAEVYT. Confirmar CUIT, domicilio, permisos provinciales/municipales y documentación antes del lanzamiento comercial. DNU 70/2023 art. 349 derogó la Ley 18.829. Revisar Ley 24.240, Ley 25.326 y Disposición 954/2025 y complementarias si se contrata a distancia. Implementar botones de arrepentimiento/baja con trazabilidad cuando correspondan. No presentar esta landing como habilitación estatal.

- Versión 4: accesos por temática, animación progresiva mediante IntersectionObserver, compatibilidad con movimiento reducido, marca original y certificado RNAV. Sin librerías externas.
