# Hospital-management-system

A clean, client-side frontend prototype for managing basic hospital workflows—registering patients, booking appointments, recording prescriptions, and tracking follow-up reminders.

**Live Demo:** [https://snehabasak-lab.github.io/Hospital-management-system/](https://snehabasak-lab.github.io/Hospital-management-system/)

## Features
- **Patient Registration:** Register patients with contact details and get an automatic doctor recommendation based on consultation type (General Physician, Cardiology, Dermatology, Orthopedic).
- **Appointment Booking:** Schedule appointments with built-in clash detection to prevent double-booking a doctor at the same date and time.
- **Prescriptions & Reminders:** Record diagnoses, medicines, and optional follow-up dates that automatically appear in the Follow-Up Reminders section.
- **Cascading Delete & Persistence:** All data persists in the browser via `localStorage`, and deleting a patient cleanly removes their linked appointments and prescriptions.
- **Input Validation & Safety:** Includes empty-field validation and HTML escaping for user inputs.

## Tech Stack
- **HTML5**
- **CSS3**
- **JavaScript (Vanilla)**
- **Browser `localStorage`**

## How to Run Locally
1. Clone or download this repository.
2. Open `index.html` in any web browser.

## Disclaimer
This is a client-side educational prototype—data is stored locally in your browser only and is not intended for real medical use.
