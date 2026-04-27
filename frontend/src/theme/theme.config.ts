export type ThemeConfig = {
  projectName: string;
  displayName: string;
  domain: string;
  designTemplateId?: string;
  designTemplateName?: string;
  style: string;
  styleDescription?: string;
  colors: Record<string, string>;
  radius: string;
  density: string;
  vector: string;
  vectorFamily?: string;
  illustration?: {
    title: string;
    motifs: string[];
  };
  sidebarVariant: string;
  cardStyle: string;
  layout?: Record<string, string>;
};

export const themeConfig: ThemeConfig = {
  "projectName": "appointment-management-system",
  "displayName": "Appointment Management",
  "domain": "healthcare-appointment",
  "designTemplateId": "healthcare-process-board",
  "designTemplateName": "Appointment Management Process Board",
  "style": "healthcare-major-project",
  "styleDescription": "Appointment Management layout with healthcare-dashboard visuals and domain-specific controls.",
  "colors": {
    "primary": "#0f766e",
    "accent": "#dc2626",
    "background": "#f0fdfa",
    "surface": "#ffffff",
    "muted": "#ccfbf1",
    "text": "#111827"
  },
  "radius": "10px",
  "density": "comfortable",
  "vector": "healthcare-dashboard",
  "vectorFamily": "healthcare-appointment",
  "illustration": {
    "title": "Appointment Management visual",
    "motifs": [
      "Appointment Patients",
      "Appointment Practitioners",
      "Appointments",
      "Appointment Clinical Notes"
    ]
  },
  "sidebarVariant": "process-board",
  "cardStyle": "insight-panel",
  "layout": {
    "variant": "process-board"
  }
};
