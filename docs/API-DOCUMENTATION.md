# API Documentation

The backend exposes REST APIs for Appointment Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/AppointmentPatient` | List Appointment Patients |
| POST | `/api/domain/AppointmentPatient` | Create Appointment Patients entry |
| GET | `/api/domain/AppointmentPractitioner` | List Appointment Practitioners |
| POST | `/api/domain/AppointmentPractitioner` | Create Appointment Practitioners entry |
| GET | `/api/domain/Appointment` | List Appointments |
| POST | `/api/domain/Appointment` | Create Appointments entry |
| GET | `/api/domain/AppointmentClinicalNote` | List Appointment Clinical Notes |
| POST | `/api/domain/AppointmentClinicalNote` | Create Appointment Clinical Notes entry |
| GET | `/api/domain/AppointmentBillingCase` | List Appointment Billing Cases |
| POST | `/api/domain/AppointmentBillingCase` | Create Appointment Billing Cases entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
