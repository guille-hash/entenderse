<!-- Tarea C-107. Investigación de un subagente con fuentes oficiales consultadas el 1-dic-2026. Comprar es una puerta de Guille (P-001). -->

# Registrador para .se y .es

Consultas: 1-dic-2026. [n] = fuente.

## 1. Requisitos .se (Internetstiftelsen)

- Puede registrar cualquier persona física o jurídica identificable, sin requisito de residencia [1][13].
- Datos: nombre, número de identidad (a no suecos les vale el equivalente extranjero, como el DNI), teléfono y email; datos que ocultan la identidad pueden darse por incorrectos [1].
- WHOIS de persona física: ningún dato de contacto [2]; solo estado, un ID interno, fechas, DNS, DNSSEC y registrador [3].
- IIS puede verificar al titular antes de activar el dominio [4].

## 2. Requisitos .es (Red.es)

- Personas físicas o jurídicas «que mantengan vínculos con España»; residir aquí basta [6][7].
- Datos: nombre, NIF/NIE, email, teléfono y dirección postal [8]; el contacto administrativo debe ser persona física [14].
- Privacidad: el Whois muestra el nombre del titular, también de particulares, sin opción de ocultarlo [9][15][20].
- Cambio de titular: «Solicitud Transmisión de dominio» en el panel de Red.es, que confirma el nuevo contacto administrativo [10]; sin tarifa de Red.es [11].

## 3. Comparativa

Los tres están acreditados en IIS y Red.es [5][12]. Cloudflare Registrar no vende .se ni .es [25].

| | DonDominio (España) | OVHcloud (Francia/España) | Gandi (Francia) |
|---|---|---|---|
| .se alta / renovación | 20,95 / 17,95 € sin IVA [13] | 18,09 / 16,99 € sin IVA [19] | 24,97 / 48,40 € con IVA [22] |
| .es alta / renovación | 6,95 / 6,95 € sin IVA [14] | 5,99 / 6,99 € sin IVA [20] | 14,52 / 38,70 € con IVA [23] |
| Ambos, primer año, con IVA* | 33,76 € | 29,14 € | 39,49 € |
| Ambos, renovación anual, con IVA* | 30,13 € | 29,02 € | 87,10 € |
| Nameservers externos | Sí [17] | Sí [21] | Sí [24] |
| DNSSEC con DNS externo | Sí [16] | Sí [21] | Sí [24] |
| Ocultación extra del registrador | No figura en .es/.se [13][14] | [no verificado] | [no verificado] |
| Cambio de titular | .se gratis con escrito firmado y documentos; .es vía Red.es [13][14] | 0 € en ambos [19][20] | .se gratis; .es «contactar» [22][23] |

\* DonDominio, calculado al 21 %.

## 4. Recomendación: DonDominio

Empresa española acreditada directamente en ambos registros; sus fichas documentan DNS externos, DNSSEC y cambio de titular. Cuesta ~1 €/año más que OVH, alternativa igual de válida. Gandi triplica la renovación.

Pasos:

1. Crea una cuenta de particular en dondominio.com (2FA si existe [no verificado]).
2. Busca tú los dominios y cómpralos a tu nombre con tu DNI; contacto administrativo: tú. Mantén los DNS de DonDominio: el .se exige DNS que respondan al registrarlo [13].
3. Activa la renovación automática (método de pago y «Tipo de renovación: Automática») [18]; el .es solo tiene 10 días de gracia [14].
4. En Cloudflare (plan Free) añade cada dominio y anota sus dos nameservers [26].
5. Sin DNSSEC activo [26], en DonDominio: Gestionar dominio › DNS › ⋮ › Editar servidores DNS › Servidores personalizados › pega los de Cloudflare › Guardar [17].
6. Con el dominio «Active» en Cloudflare: DNS › Settings › Enable DNSSEC; copia el registro DS (algoritmo 13) [27].
7. En DonDominio: DNS › ⋮ › Crear entrada DNSSEC con esos valores; verifica con «Comprobar Propagación DNS» [16].
8. Con la asociación y su NIF: .se, escrito firmado por ticket; .es, transmisión en el panel de Red.es [10][13].

## 5. Posibles frenos

- Tu nombre será público en el Whois del .es.
- IIS puede verificar tu identidad antes de activar el .se.
- DonDominio publica precios sin IVA.

## Fuentes

1. https://internetstiftelsen.se/app/uploads/2025/12/se-terms-and-conditions-2026-01-15-eng-clean.pdf
2. https://internetstiftelsen.se/en/domains/
3. https://internetstiftelsen.se/app/uploads/2025/12/internetstiftelsen-service-description-whois-protocol.pdf
4. https://internetstiftelsen.se/domaner/registrera-ett-domannamn/verifiering-av-domaninnehavare/
5. https://internetstiftelsen.se/en/domains/how-to-register-a-domain-name/registrars/
6. https://www.dominios.es/sites/dominios/files/2026-04/carta-de-servicio-dominios-26-29.pdf
7. https://www.boe.es/eli/es/o/2005/05/19/itc1542
8. https://www.dominios.es/sites/dominios/files/2026-06/red.es_sgnd_7_25_6_1-manual_usuario_uf.pdf
9. https://www.dominios.es/es/sobre-dominios/valores-anadidos/whois-43
10. https://www.dominios.es/es/gestiona-tu-dominio/cambiar-el-titular-del-dominio
11. https://www.dominios.es/es/sobre-dominios/normativa/instruccion-director-general-tarifas-aplicables
12. https://www.dominios.es/es/agentes-registradores/nuestros-agentes-registradores
13. https://www.dondominio.com/es/products/domains/se/
14. https://www.dondominio.com/es/products/domains/es/
15. https://www.dondominio.com/es/help/18/
16. https://www.dondominio.com/es/help/266/
17. https://www.dondominio.com/es/help/310/
18. https://www.dondominio.com/es/help/181/
19. https://www.ovhcloud.com/es-es/domains/tld/se/
20. https://www.ovhcloud.com/es-es/domains/tld/es/
21. https://help.ovhcloud.com/csm/en-dns-secure-domain-dnssec?id=kb_article_view&sysparm_article=KB0051637
22. https://www.gandi.net/es/domain/tld/se
23. https://www.gandi.net/es/domain/tld/es
24. https://docs.gandi.net/en/domain_names/advanced_users/dnssec.html
25. https://www.cloudflare.com/tld-policies/
26. https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/
27. https://developers.cloudflare.com/dns/dnssec/
