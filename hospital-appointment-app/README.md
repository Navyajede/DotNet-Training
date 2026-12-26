# Hospital Appointment Booking

Angular standalone application demonstrating all four data-binding types, template-driven forms, validation, `@Input()`, `@Output()`, `EventEmitter`, and `@ViewChild()`.

## Run
1. Install Node.js (LTS).
2. Extract this ZIP and open the `hospital-appointment` folder in VS Code.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:4200`.

Run `npm run build` to build the project.

## Routes
- `/home` – hospital landing page
- `/appointments` – appointment booking, searching, filtering, cancellation and summary

## Notes
Appointment data is stored in the parent component's in-memory array. Refreshing the browser clears it. Doctor and department data are static. This is a front-end learning project; no backend or database is connected.
