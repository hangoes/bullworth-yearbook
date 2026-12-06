<p align="center">
    <img src="./docs/assets/logo.png" alt="Bully">
</p>

<h1 align="center">Bullworth Academy — Yearbook</h1>

<p align="center">
  <i>Welcome back everybody. I hope none of you forgot your cameras. — Ms. Philips </i>
</p>

<p align="center">
  An interactive school yearbook inspired by Rockstar Games' <b>Bully: Scholarship Edition</b>.
  Built with Angular and powered by the <a href="https://github.com/hangoes/bully-api"> Bully API</a>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-DD0031?style=flat-square&logo=angular&logoColor=white" alt="Angular">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/RxJS-B7178C?style=flat-square&logo=reactivex&logoColor=white" alt="RxJS">
  <img src="https://img.shields.io/badge/Cloudflare_Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Pages">
</p>


<p align="center">
  <a href="https://bullworth-yearbook.pages.dev/"><strong>Live Demo</strong></a>
  &nbsp;·&nbsp;
  <a href="https://bully-api-mc0q.onrender.com/docs/fonts/index.html#/">API Documentation</a>
</p>

---

<p align="center">
    <h1 align="center">Preview
  <img src="./docs/assets/cap.png">
</p>
<div style="font-size:16px;">

A fan recreation of the Bullworth's original yearbook which is unlocked after Class 2 of Photography; Featuring a two-page layout and character portraits.

</div>
</h1>
## Features

- **60 students** distributed across 10 pages (5 two-page spreads).
- Custom book layout crafted with HTML and CSS.
- Dynamic character rendering and pagination using Angular.
- Integration with the Bully API through HTTP requests and RxJS.

## Behind the Yearbook

The character data is not hardcoded into the frontend. The Yearbook retrieves student records from the Bully API, a separate read-only REST service built with Java, Spring Boot and PostgreSQL.

```mermaid
flowchart LR
    A[Yearbook - Angular] -->|HTTPS / REST| B[Bully API - Spring Boot]
    B -->|JPA / JDBC| C[(PostgreSQL)]
```

| Layer | Technology | Hosting |
| :--- | :--- | :--- |
| Frontend | Angular / TypeScript | Cloudflare Pages |
| Backend | Java / Spring Boot | Render |
| Database | PostgreSQL | Neon |

The backend is hosted on Render's free tier, so the first request after a period of inactivity may take longer than usual.

## Related Project — Bully API

The REST API behind the Yearbook provides access to 158 cataloged characters, with combinable filters for character type, faction, and gender. However, the Yearbook itself exclusively features students currently enrolled at Bullworth Academy.

- [Interactive API documentation](https://bully-api-mc0q.onrender.com/docs/fonts/index.html#/)
- [Student endpoint](https://bully-api-mc0q.onrender.com/api/characters?type=STUDENT)
- [Bully API source code](https://github.com/hangoes/bully-api)


<details>
<summary><b>Local Development</b></summary>

### Getting started

Clone this repository and run the following commands in the project directory:

```bash
npm ci
npm start
```

Open [http://localhost:4200](http://localhost:4200) in your browser.

The frontend uses the public Bully API. If you want to use a local backend instead, update the API and image base URLs in the Angular project.

### Production build

```bash
npm run build
```

For more information, see the [Angular CLI documentation](https://angular.dev/tools/cli).

</details>

## Future Improvements

- Improve loading and error states when the API is unavailable.
- Introduce a static fallback for character data and portraits.
- Expand the yearbook with character descriptions and additional interactions.

## Credits & Disclaimer

Bully: Scholarship Edition and its associated characters and original game assets belong to their respective rights holders. This is an unofficial, non-commercial fan project and is not affiliated with or endorsed by Rockstar Games.

---

<p align="center">
  <i>Made with love for the Bully community.</i>
</p>
