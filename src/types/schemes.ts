// src/types/scheme.ts

export interface Scheme {
    id: string;
    icon: string; // use string here because `iconMap` is defined elsewhere
    name: string;
    description: string;
    interest_rate: string;
    tenure: string;
    category: 'post-office' | 'tax-saving' | 'senior' | 'child' | 'general';
    link: string;
  }
  