import { Scheme } from '@/types/schemes';
export async function fetchCards(): Promise<any[]> {
    const res = await fetch("https://jx9w6qs8-8000.inc1.devtunnels.ms/credit-card");
  
    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.statusText}`);
    }
  
    return res.json();
  }
// src/lib/api.ts (or wherever you define APIs)
export async function fetchSchemes(): Promise<Scheme[]> {
    const res = await fetch('https://jx9w6qs8-8000.inc1.devtunnels.ms/schemes');
    if (!res.ok) {
      throw new Error(`Failed to fetch schemes: ${res.statusText}`);
    }
    return res.json();
  }
