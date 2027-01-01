## p1
Cloud:
How We Got Here
mag. Jaka Javornik - 15.12.2026
©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domain
## p2
Let's try to figure out what "here" is
 and see what history can teach us.
 Vremena bodo Kranjcem se zjasnila ⛅⛅⛅
©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domain
## p3
View Through Developer's Eyes
 Applications drive infrastructure.
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domain
## p4
Custom Web App
 Custom App
 Code Files
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domain
## p5
View Through Developer's Eyes
 Custom App
 Code Files
 § Python
 § NodeJS
 § Ruby (on Rails)
 "Framework" /
 § C# (.NET) Runtime
 § Java (Spring)
 § PHP
 § ...
 “It works on my machine!”
 The most famous excuse in IT.
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domain5
## p6
©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domain6
## p7
View Through Developer's Eyes
 Custom App
 Code Files
 Framework httpd
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domain7
## p8
View Through Developer's Eyes
 Custom App
 Code Files
 Framework /
 httpd
 OS
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domain8
## p9
View Through Developer's Eyes
 Custom App
 Code Files
 Framework /
 httpd
 OS
 VM VM VM
 The empty house
 Servers that mostly wait – and still cost money.
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domain9
## p10
Infra-as-a-Service
Infrastructure as a Service
 Custom App
 Code Files
§ Hardware becomes someone else's
 Framework /
 problem
 httpd
 § ... and charges you for that
 OS
§ Choose your own OS
 IaaS
§ Full admin / root (usually)
 VM VM VM
§ Some CPs offer bare-metal
 management like VMs.
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai1n0
## p11
Infra-as-a-Service
§ Ubiquitous
 Custom App
 § On-prem and on-cloud
 Code Files
 Framework /
§ Well defined "API"
 httpd
 § x86 and TCP/IP
 § Little to no competition OS
 IaaS
§ VM management: VM VM VM
 § VMware (on-prem)
 § Public Cloud
 § AWS + Azure + GCP
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai1n1
## p12
VMware vs. Cloud Direction
VMware Cloud (AWS)
§ Focus on High Availability § Focus on scaling
 § No-downtime VM restarts § Load-balancing based
 § VMs are precious § VMs are expendable
 § ASGs (Auto-Scaling Groups) in 2010
 (Netflix) - ELASTICITY
 VM
 Netflix Chaos Monkey
 Netflix randomly kills its own servers. On purpose.
 VM
 VM
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai1n2
## p13
VMware vs. Cloud Direction
VMware Cloud (AWS)
§ Focus on High Availability § Focus on scaling
§ Primary user: IT Ops § Primary user: Devs / DevOps
§ Provisioning: internal process § Provisioning: SELF SERVICE
 § With approvals? § The biggest differentiator
§ API is there but ... § API is first-class citizen (IaC)
§ "Classic IT" approach § "Cloud" approach/philosophy
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai1n3
## p14
How AWS Came to Be
The Problem (2000–03) The Launch (2004 →)
§ Amazon.com: one big monolith § 2004: SQS – first service
§ New project = months to get infra § 2006: S3 (on Pi Day) + EC2
 § Sound familiar? § Pay per GB / per hour
§ 2002: Bezos "API mandate" § No sales call: SELF SERVICE
 § Teams talk only via APIs
 § Today: #1 cloud, ~26% share
§ 2003: "We are good at infra" § Azure + Google catching up
§ "Excess capacity" story = myth § Online bookstore → cloud leader
 Bezos' API memo
 Use APIs – or you're fired. Have a nice day!
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai1n4
## p15
Can We Do Better?
§ Great flexibility ...
 Custom App
 § but need to maintain OS 👓
 Code Files
 § (maybe less-so in MS-world?)
 Framework /
 httpd
 Containers
§ Enter Containers!
 § Docker OS
 IaaS Shipping
 containers
 How a steel
 VM VM VM box changed
§ API (ABI): Linux kernel
 the world.
 § Well-defined, stable
 § Runs almost anything
 § Separation of concerns
 § VM abstraction was too good
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai1n5
## p16
Containers
 ?
Why "K8s"?
A Greek helmsman + 8 letters.
 Kubernetes (K8s) orchestrates containerized applications.
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai1n6
## p17
Kubernetes
§ Non-trivial to run yourself
 § Why? Hint: Google roots
§ KaaS, CaaS? Managed Kubernetes
 § EKS, GKE, AKS: truly multicloud
§ The Cloud Way
 § API first, no GUI
 § YAML, JSON – declarative state
 § For DevOps, not IT Ops
§ Part of a solution (BYO monitoring, registry, service mesh, etc.)
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai1n7
## p18
Can We Do Better?
§ Alternative?
 Custom App
 Code Files
 PaaS
§ Platform-as-a-Service
 Framework /
 § Heroku, 2007
 httpd
 Containers
 OS
§ Google App Engine
 IaaS
§ Pivotal (VMware Tanzu AP)
 VM VM VM
§ Never got that popular
 § Paved path?
§ Naming (OpenShift = PaaS?)
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai1n8
## p19
Can We Do Better?
§ Try again? Function-as-a-Service!
 Custom App
 Code Files
 FaaS
§ FaaS vs. PaaS:
 Framework /
 § No "buildpacks"
 httpd
 Containers
 § Auto-scaling / Serverless
 § Event-ing
 OS
 IaaS
§ AWS Lambda
 VM VM VM
§ Google/Azure Cloud Functions
§ On-prem: Knative / OpenFaaS
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai1n9
## p20
Missed Anything?
 SaaS
§ Software-as-a-Service
 Custom App
 § No-code/low-code
 Code Files
 FaaS
 Framework /
 httpd
 Containers
 OS
 IaaS
 VM VM VM
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai2n0
## p21
Missed Anything?
 SQL MQ
 SaaS
§ Software-as-a-Service
 Custom App
 § No-code/low-code
 Code Files
 FaaS
 Framework /
§ CP-provided "SaaS"
 httpd
 Containers
 § DB, MQ ...
 § DNS – Route53 OS
 IaaS
 § Storage buckets – S3
 § AI – OpenAI, Anthropic
 VM VM VM
§ Custom API -> vendor lock-in
Smart beds vs. AWS outage
When the cloud fails, your bed overheats.
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai2n1
## p22
Closing Thoughts
 SaaS
 Custom App
 Code Files
 PaaS / FaaS
 Framework /
 httpd
 Containers
 OS
 IaaS
 VM VM VM
§ Astrological predictions!
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai2n2
## p23
Closing Thoughts
 SaaS
§ SaaS: No-code, AI++
 Custom App
§ FaaS: Enterprise potential
 Code Files
 PaaS / FaaS
§ PaaS: Limited use
 Framework /
§ Containers: Here to stay httpd
 Containers
§ IaaS: Self-service, arm64?
 OS
§ AI + agents: new driver IaaS
§ Sovereignty: pendulum swings
 VM VM VM
 Your phone speaks cloud
 arm64: in your pocket and in AWS.
§ Astrological predictions!
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domai2n3
## p24
Q & A
©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Domain
## p25
Company Overview
 Who we are Our Areas of Exper.se
 § Based in Ljubljana, Slovenia § Automation and § Security
 Orchestration
 § Team of over 70 members § Service Provider
 § Data Center
 § Engineers, Instructors, Designers, specialized in IT § AI
 Infrastructure § Enterprise Networking
What we do
 Content Development (CD): Develop training content
 for e-learning, videos, slides, and textbooks.
 Learning Services (LS): Train staff with lectures and
 certification content.
 Professional Services (PS): Design, develop, deploy and
 maintain technology solutions.
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Dom25ai2n5
## p26
Interested? Join Flint SI!
ü Dedicated mentorship and additional training
ü Exciting projects for global, industry-leading
 companies
ü Opportunities to travel internationally as you grow
 with us
ü Flexible, hybrid work setup (your studies come first)
ü A welcoming workplace culture with plenty of
 team events, coffee, fruit and sweet treats
 Send your CV to our HR team at hr@ﬂint.si
 ©2026 Flint SI – All rights reserved Security Classification: Level 1 – Public Domain Security Classification: Level 1 – Public Dom26ai2n6
