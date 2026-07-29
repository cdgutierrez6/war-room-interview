# 🎙️ Technical Interview — English Practice Script

> Guion de entrevista técnica en **inglés** para practicar (estudiar → pronunciación → shadowing → hablar en vivo).
> Respuestas en primera persona, **verídicas** y mapeadas a proyectos reales (Satrack, FleetVision, EfiziAI, Llano Alto, Let Me Know).
> Nivel objetivo de habla: **B1+/B2** — frases cortas, claras, decibles bajo presión.

---

## 📚 Cómo estudiar esto (método en 4 pasos)

1. **Leer y entender** — lee cada respuesta y asegúrate de entender cada palabra. Marca las que no sepas.
2. **Pronunciación** — usa la guía de abajo (sílaba tónica en MAYÚS, pausas con `/`). Di la frase lento.
3. **Shadowing** — genera el audio y repite EN PARALELO (ver protocolo abajo).
4. **Hablar en vivo** — simula la entrevista sin leer. Grábate y compara.

### 🔊 Cómo conseguir el audio para shadowing
- **Opción 1 (recomendada):** la web app "War Room" de este repo tiene **práctica de inglés con síntesis de voz** — pega estas frases y escúchalas.
- **Opción 2:** **ReadCoach** (tu app) en modo lectura EN — te lee y traduce.
- **Opción 3:** navegador → cualquier TTS EN-US.

### 🥷 Protocolo de shadowing (3 pasadas por frase)
1. **Listen** — solo escucha, sin hablar. Fíjate en el ritmo y dónde sube/baja la voz.
2. **Read-along** — lee en voz alta AL MISMO TIEMPO que el audio (persíguelo, medio segundo detrás).
3. **Shadow ciego** — repite sin mirar el texto, imitando la entonación. Grábate.
> Regla de oro: **entonación y ritmo primero, velocidad después.** Lento y claro gana.

**Leyenda:** `/` = pausa corta (thought-group) · **negrita** = palabra que se enfatiza · `[así se oye]` = pronunciación aproximada.

---

## 1) "Tell me about yourself" — tu apertura (60–90 s)

> "Sure. / I'm a **software engineer** / with **13 years** of experience, / based in Manizales, Colombia. / Most of my career / has been **backend** with **C#** and **.NET**, / building **microservices** and **REST APIs**. / For the last three years / I was a **Senior Software Engineer** at **Satrack**, / a vehicle-telemetry company, / working with **.NET 8**, **Kafka**, **SQL Server** and **Azure DevOps**. / On top of that, / I build **production systems with generative AI** — / for example, / I designed and built **EfiziAI**, / a B2B SaaS platform / that uses the **Claude API** for lead scoring and automation. / I also keep a public **GitHub** / with projects like **FleetVision**, / a fleet-telemetry platform / with ten .NET 8 microservices / and an Angular front end. / What I care about most / is **clean architecture** / and **code that other developers can maintain**."

**Pronunciación de la apertura:**
- software engineer → [SOFT-wer EN-ji-nir]
- microservices → [MY-cro-ser-vis-ez]
- architecture → [AR-ki-tek-cher]
- vehicle → [VII-i-kl] (la "h" casi no suena)

---

## 2) Defensa de tecnologías — respuestas cortas y seguras
*(Cuando pregunten "how many years with X?" o "where did you use it?")*

- **C# / .NET** → "About **11 years**. / I started with C# and .NET / at **Llano Alto around 2014**, / doing backend development, / and it has been my main language ever since — / most recently **.NET 8 at Satrack** / and in my own projects like FleetVision."
- **.NET Core** → "Around **8 years**, / from the early .NET Core versions / up to **.NET 8 today**, / building microservices and high-concurrency APIs."
- **Entity Framework / EF Core** → "About **8 years**. / I use **code-first migrations**, / Fluent API for configuration, / and I watch query performance — / for example, avoiding N+1 / with proper `Include` and projections."
- **Dependency Injection** → "About **10 years**. / I use **constructor injection** / and the built-in .NET container / to keep the code decoupled and testable, / registering services as singleton, scoped or transient / depending on the case."
- **Clean Architecture / DDD** → "Around **7 years**. / In FleetVision and my `dotnet-clean-arch` template / I separate **Domain, Application, Infrastructure and API**, / and the dependencies always point **inward** — / the domain has no external dependencies."
- **CQRS / MediatR / Repository / Unit of Work** → "About **6 to 7 years**. / I use **CQRS** to separate reads and writes, / **MediatR** so controllers stay thin — / they just send a command or a query / and a handler does the work — / and **Repository / Unit of Work** for persistence. / I add validation and logging / with **MediatR pipeline behaviors**."
- **REST / Web APIs** → "Around **11 years** / designing and consuming REST APIs — / versioning, correct status codes, DTOs, / **JWT** authentication, / and documentation with **Swagger / OpenAPI**."
- **SQL Server / T-SQL** → "About **10 years** — / stored procedures, views, indexes, / and query tuning with execution plans."
- **Oracle / PL/SQL** → "Around **6 years**, / starting at **Let Me Know**. / Today my main databases / are SQL Server and PostgreSQL, / but I'm comfortable with Oracle and PL/SQL."
- **Angular** → "I've followed Angular / **from the very beginning — / I started back in the AngularJS days**. / On modern Angular / I currently work with **version 21**, / using Nx, Signals and micro-frontends / in FleetVision. / On versions **14 and up specifically, / about four years**."
- **JavaScript / HTML / CSS** → "Around **12 years** with JavaScript and HTML, / and about **11 with CSS3** and responsive frameworks — / Bootstrap, and Tailwind in recent projects."
- **Azure / DevOps** → "My strongest area is **Azure DevOps** — / repos, pull requests, / and building **CI/CD pipelines**. / I've **provisioned services and build agents from scratch**. / I've also used App Service, Azure SQL, Key Vault and Azure AD / at a functional level, / and deployed to **Azure Container Apps with Bicep** in FleetVision."
- **Git** → "About **12 years**. / I follow **GitFlow** — / feature branches, pull requests, code review, / and **green CI before merging** to main."

---

## 3) Preguntas de profundidad (prepáralas)

- **"Explain Clean Architecture."** → "It's about the **dependency rule**: / dependencies point **inward**. / The **Domain** layer is pure business logic / with no external dependencies. / **Application** holds the use cases. / **Infrastructure** implements the details / like the database or external services. / The **API** is just the entry point. / This makes the core **testable** / and independent of frameworks."
- **"When would you use CQRS?"** → "When the **read and write sides / have different needs** — / for example, complex writes / but simple, fast reads. / It also pairs well with event-driven systems. / I wouldn't use it for a simple CRUD app; / that would be over-engineering."
- **"How do you keep code maintainable?"** → "**SOLID** applied with judgment, / names that reveal intent, / small single-responsibility functions, / **one source of truth** for each piece of data, / and comments that explain the **why**, not the what. / When an invariant is fragile, / I write a **test** instead of a comment."
- **"Distributed transactions / Sagas?"** → "I model it as a **Saga over Kafka**: / each step publishes an event, / with **retries, idempotency and compensating actions** / if something fails. / I haven't used Temporal in production, / but I'm practicing it, / and the concept maps directly / to what I've done with Kafka."

**Pronunciación difícil:**
- asynchronous → [ay-SINK-ro-nus]
- idempotency → [eye-dem-PO-ten-see]
- authentication → [aw-then-ti-KAY-shun]
- queue → [kyoo]
- PostgreSQL → di "postgres" [POST-gres]

---

## 4) El hueco de empleo (2019 → 2020) — RELLENA con TU verdad

Corto, honesto y positivo. Elige la razón real y **no te extiendas**:

> "Between 2019 and 2020 / I **[freelanced on X projects / focused on upskilling in .NET and cloud / handled a personal situation]**. / I came back focused, / and that led to my role at Coxti / and then Satrack."

⚠️ No pidas disculpas ni des vueltas. Una o dos frases y sigues adelante.

---

## 5) Manejar el inglés en vivo (tu red de seguridad — MEMORÍZALAS)

- **Ganar tiempo:** "That's a good question — / let me think for a second."
- **No entendiste:** "Could you rephrase that, please?" / "Do you mean…?"
- **Confirmar:** "Just to make sure I understood — / you're asking about X, right?"
- **No lo sabes:** "I haven't used that in production, / but I understand the concept / and I learn fast. / For example, the closest thing I've done is…"
- **Que hablen más lento:** "Could you speak a little slower, please? / I want to give you a precise answer." ← está perfecto decir esto.

---

## 6) Preguntas para hacerLES (ten 2–3 listas)

- "What does the team look like, / and what's the tech stack day to day?"
- "How do you handle code review and CI/CD?"
- "What would success in this role look like / in the first three months?"
- *(Para esta vacante:)* "You mentioned it's a fixed-term position — / what's the duration, / and is there a path to a permanent role?"

---

## 7) Tips de entrega

- **Respira** antes de responder. El silencio está bien.
- **Honestidad > farol** — "I haven't used X, but…" gana más respeto que una respuesta incorrecta.
- Ancla todo a un **proyecto real** (Satrack, FleetVision, EfiziAI). Concreto > abstracto.
- Cierra fuerte: "I'm very interested in this role / and I'm ready to start soon."

---

*Fuente de verdad: perfil profesional de Cristian (13 años dev desde abr-2012). Años declarados canónicos por Cristian 2026-07-29. Este guion acompaña la guía War Room de AI Agent Engineer para práctica de inglés hablado.*
