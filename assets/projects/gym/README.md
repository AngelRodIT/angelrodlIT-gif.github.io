# Gym screenshots

Optimized WebP copies of the real UI captures in the public repository:

https://github.com/AngelRodIT/gym-management-system-biometric

Source folder: `Docs/Images/`. That repository has screenshots and no GIFs.

| File here | Original | Screen |
| --- | --- | --- |
| `01-dashboard.webp` | `CapInicio.png` | Home / dashboard |
| `02-members.webp` | `CapMiembros.png` | Members directory |
| `03-register-member.webp` | `CapRegistrarMiembro.png` | Register a member |
| `04-fingerprint-enrollment.webp` | `CapRegistrarMiembro2.png` | Fingerprint enrollment |
| `05-memberships.webp` | `CapMembresias.png` | Membership plans |
| `06-payments.webp` | `CapPagos.png` | Payments |
| `07-register-payment.webp` | `CapRegPago.png` | Register a payment |
| `08-visits.webp` | `CapVisitas.png` | Visits |

`before-cash.webp` and `before-members.webp` are photos of the gym's paper notebook (March 2025), cropped and with the members' names covered. Do not add the originals here: this repository is public.

`after-*.webp` and `new-*.webp` show the current app. They come from the `ficha-miembros-capturas` artifact (`vistas/` folder) of the app repository's Windows CI, run 51724302612 on `main` at `0bbcaa1`, and contain made-up data. To refresh them, download that artifact from a newer run and export at 1280 px wide.

To replace a shot, export a new image with the same filename and update its `w` and `h` in `assets/js/content.js` (`gymBefore`, `gymPairs`, `gymNew`).

These images, and the interactive demo in `demo/gym/`, are shown in the gym case page, `work/gym/`. `03`, `04`, `05`, and `08` are not used at the moment.
