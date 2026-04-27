# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Patients, Today Visits, Available Practitioners, and Pending Bills are shown |
| TC-004 | Create AppointmentPatient | Open Appointment Patients page and submit valid form | New AppointmentPatient entry is created |
| TC-005 | Edit record | Update an existing Appointment Patients item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Appointment Patients | Search by domain fields | Matching Appointment Patients are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents appointment slots with provider, date, duration, and booking status, clients and service providers with contact preferences, and Register Patient, Schedule Consultation, Close Billing Case.
