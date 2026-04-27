# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class AppointmentPatient {
    +patientCode
    +name
    +category
    +ownerName
    +status
    +patientId
  }
  class AppointmentPractitioner {
    +practitionerCode
    +name
    +category
    +ownerName
    +status
    +doctorId
  }
  class Appointment {
    +appointmentCode
    +name
    +category
    +ownerName
    +status
    +appointmentNo
  }
  class AppointmentClinicalNote {
    +clinicalNoteCode
    +name
    +category
    +ownerName
    +status
    +noteNo
  }
  class AppointmentBillingCase {
    +billingCaseCode
    +name
    +category
    +ownerName
    +status
    +billNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  AppointmentPatient --> AppointmentPractitioner
  AppointmentPatient --> Appointment
  AppointmentPatient --> AppointmentClinicalNote
  AppointmentPatient --> AppointmentBillingCase
  User --> AuditLog
```
