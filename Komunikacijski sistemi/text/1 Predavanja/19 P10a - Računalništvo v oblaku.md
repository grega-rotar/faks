## p1
Računalništvo v oblaku
 Podatkovni centri
 Virtualizacija
 Storitve v oblaku
 CDN
## p2
Legenda
• Pomni
• Zanimivost
• Primer oz. praktično delo
 3
## p3
Kaj potrebujemo – kaj je v računalniku?
• Uporabniški vmesnik
• Sistemski viri
 −Obdelava podatkov
 −Hranjenje podatkov
• Komunikacija
 9
## p4
Transistor Count per Microprocessor by Year
 Optika
 ISDN
 VDSL
 RS232 ADSL
Data from Wikipedia. Chart by Eric Martin.
 20
## p5
Podatkovni centri
 21
## p6
Strežnik
• Strežnik je (lahko):
1. Programska oprema (proces), ki izvaja določen aplikacijski protokol (npr. HTTP)
 − Service, daemon
2. Računalnik
 −na katerem teče 1.
 22
## p7
Datacenter
 23
## p8
Kako velik je VELIK datacenter? (ocene)
• 150.000 m2
• 130 MW Switch Tahoe data center
• 6.314.256 lowpowered 1U servers
 −= 850.000 kW / 7 kW
 −= 121.428 racks * 52(U)
 24
## p9
Highlander Underwater data center
 • En modul
 −1400 ton
 − Ekvivalent 60.000 klasičnih računalnikov
 • Cel sistem
 − 100x modulov
 − 68.000 m2 (12x nogometnih igrišč)
 − Globina 35 m
 −140 MW
 − 122 GWh/leto
 • (približno 1/30 porabe vseh slovenskih
 gospodinjstev)
 25
## p10
Notranja ureditev
 26
## p11
AWS Global Infrastructure Map 2026
 39
 launched Regions each with
 multiple Availability Zones
 124
 Availability Zones
 750+
 CloudFront POPs and 15
 Regional edge caches
 https://aws.amazon.com/about-aws/global-infrastructure/
https://aws.amazon.com/about-aws/global-infrastructure/
 27
## p12
Datacenter: kaj tam je in kaj se tam počne
Sestavni deli 2do
• Računalniki • Vzdrževanje fizične infrastrukture
 −Okvare
• Diskovna polja
 − Optimizacija rabe energije
• Komunikacija
 • Izkoriščenost fizičnih resoursov (workload
 −Etherent/IP
 optimization)
 − Fiber channel
 − Virtualizacija
• Napajanje
 • Upravljanje
• Hlajenje
 − Fizična infrastruktura
• Upravljanje − Virtualna infrastruktura
 30
## p13
Delitev stroškov za delovanje data centra
 https://doi.org/10.1007/978-1-4302-6638-9_9
 31
## p14
Podatkovni centri in uporabnik
 B. Storitvena (virtualizirana)
A. Fizična souporaba DC
 souporaba DC
1. Kolokacija (Collocation) 3. Virtualno gostovanje (Virtualized
 dedicated hosting)
 − Plačam za prostor v datacentru
 − Plačam za virtualni strežnik
2. Fizično gostovanje (Dedicated hosting)
 4. Kontejnerji
 − Plačam za fizični strežnik (bare metal
 hardware)
 5. Platforme, storitve, aplikacije, funkcije
 33
## p15
Virtualizacija
 34
## p16
Kaj moram (lahko), česa mi ni treba
 35
## p17
Virtualizacija strežnikov (virtual machines)
 36
## p18
Tradicionalna virtualizacija vs. kontejnerji
Hypervisor:
- Desktop
- Baremetal
 37
## p19
Primer: Proxmox med hipervizorji?
 Namizni hipervizor Proxmox VE Pravi bare-metal
 VM-ji
 VirtualBox, VMware Workstation VM + LXC VM-ji
 Windows, Linux ali macOS Proxmox VE (Debian + KVM) ESXi, Xen, Hyper-V
 Strojna oprema Strojna oprema Strojna oprema
Uporaba: osebni računalnik, razvoj, Uporaba: strežniki, laboratoriji, domači Uporaba: podatkovni centri, velika
učenje lab podjetja
Zmogljivost: nižja, gostiteljski OS Zmogljivost: blizu bare-metal, KVM je v Zmogljivost: najvišja, namenski
porablja vire jedru minimalen sistem
Proxmox: skoraj zmogljivost bare-metal, odprta koda in brezplačen za uporabo.
## p20
Kaj naj uporabim?
 • Različne oblike virualizacije imajo svoje
 prednosti in svoje slabosti
 • Tradicionalna virtualizacija:
 −V “svojem” OS lahko počnemo vse, kar bi
 želeli/potrebovali
 −Nadzor nad sistemskimi viri
 −Nameščamo aplikacije
 −Skrb za varnost sistema in aplikacij,
Kaj bi pa rad? varnostne nadgradnje, reševanje
 soodvisnosti
 • Kontejnerji:
 −Omejenost (focus) na posamezno
 aplikacijo
 −Manj nadzora nad viri
 −Odpade mnogo sistemskih zadolžitev
 39
## p21
Storitve v oblaku
 40
## p22
Cloud computing – dobrobiti in podlage
• Zmogljivosti • Masovnost
 − Cena, učinkovitost
• Zanesljivost
 − Commodity HW
• Elastičnost
 • Zmogljiva in poceni omrežna povezljivost
• Učinkovitost glede izrabe virov
 − Ogoljufamo Moora!
 −Strojna oprema
 • Virtualizacija
 − Energija
 − Človeški viri
• Cenovna učinkovitost
 42
## p23
Namestitveni modeli (Deployment Models)
Kje se oblak nahaja:
• Private cloud
• Public cloud
• Hybrid cloud
• Others (Community cloud)
 https://www.techloy.com/what-is-public-cloud-vs-private-cloud-vs-hybrid-cloud/
 43
## p24
Storitveni modeli - (Service Models)
• IaaS (infrastructure) • CaaS (container)
 − Procesiranje: AWS EC2, DigitalOcean, − Amazon Elastic Container Service
 Google Compute Engine (GCE)
 • BaaS (backend)
 − Shranjevanje: Amazon S3, Simple Storage
 − Google Firebase
 Service, DigitalOcean
 • FaaS (function)
• PaaS (platform)
 −AWS Lambda
 − Google App Engine, Windows Azure, AWS
 Elastic Beanstalk − Cloudflare Workers
 −Web: Wordpress
 • …. aaS
 − IoT: ThingSpeak
 − Podatkovne baze: MongoDB Cloud,
 Amazon Aurora, Amazon DynamoDB, …
• SaaS (software)
 − Google docs
 44
## p25
Kaj moram (lahko), česa mi ni treba
 https://digitalcloud.training/cloud-computing-service-models-iaas-paas-saas/
 49
## p26
Cloudflare
 50
## p27
Cloudflare: Temeljne storitve
 CDN in predpomnjenje: vsebina se streže z najbližjega strežnika, zato so strani hitrejše in je manj
 obremenitve izvornega strežnika.
 DNS: eden največjih in najhitrejših DNS-ov na svetu, pogosto prva storitev, ki jo stranke vključijo.
 Zaščita pred DDoS: samodejno blokira napade, ki bi sicer prekinili delovanje strani ali aplikacije.
 Osnovna zaščita je vključena že v brezplačen paket.
 WAF (Web Application Firewall): filtrira zlonamerne zahtevke (SQL injection, XSS ...). Osnovna pravila
 so na voljo tudi brezplačno, napredna so plačljiva.
 Bot Management in API Shield: ločita prave uporabnike od botov ter ščitita API-je pred zlorabo.
 Zero Trust (Access, Gateway, WARP): varen dostop zaposlenih do internih aplikacij brez klasičnega
 VPN-ja.
 Load Balancing: porazdeli promet med več strežnikov ali regij in preusmeri promet ob izpadu.
 51
## p28
Cloudflare: Spletne strani in omrežje
 Strežniška koda (JavaScript/TypeScript) Brezplačno do 100.000
 Workers
 zahtevkov/dan
 na robnih strežnikih.
 Gostovanje statičnih strani, povezano z
 Brezplačno
 Pages
 Workers.
 Varno izpostavi lokalni strežnik brez
 Brezplačno
 Tunnel
 odpiranja vrat.
 Alternativa CAPTCHI. Brezplačno
 Turnstile
 Preusmerjanje e-pošte z lastne domene. Brezplačno, potrebuje domeno
 Email Routing
 52
## p29
Cloudflare: Podatki in shranjevanje
 D1 KV
SQL baza (SQLite) na robu omrežja. Preprosta shramba ključ–vrednost, npr. za
 skrajševalnik URL-jev.
 Brezplačno: ~5 mio. branj vrstic/dan Brezplačno, pisanje je omejeno
 R2 Durable Objects
Objektna shramba, združljiva z S3, brez stroškov Objekti s stanjem, npr. za klepet v živo ali
izhodnega prometa. sodelovalne aplikacije.
 10 GB; lahko zahteva kartico Brezplačna raven (preveri omejitve)
 53
## p30
Cloudflare: Umetna inteligenca
Workers AI Vectorize AI Gateway
Odprtokodni modeli Vektorska baza za iskanje po Nadzor in beleženje klicev do
(jezikovni, slikovni, govor) pomenu in RAG. različnih ponudnikov modelov.
neposredno iz Workerja.
 Brezplačna raven; preveri
 10.000 neuronov/dan 100.000 zapisov/dan
 omejitve
 54
## p31
CDN
Content Distribution Networks
- Učinkovita distribucija vsebin iz oblaka proti uporabniku
 58
## p32
Vir: Cisco: http://www.cisco.com/assets/global/YU/expo2012/pdfs/the_future_of_video_delivery_ott.pdf
 59
## p33
Content distribution network - CDN
• Namenska omrežja za distribucijo vsebin v oblaku in proti končnim uporabnikom
• Dedicirane, garantirane omrežne zmogljivosti
• Edge caching
• Mehanizmi za prerazporejanje obrementev (load balancing)
• Specifični varnostni mehanizmi
 − Preprečevanje DDoS
• Primeri:
 − Akamai
 − Limeweight
 −Rackspace
 − Cloudflare
 − Google Cloud CDN
 − Amazon CloudFront
 − Openconnect (Netflix)
 60
