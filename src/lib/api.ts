import { Scheme } from '@/types/schemes';

export async function fetchCards(): Promise<any[]> {
    const res = await fetch("${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/credit-card");
    if (!res.ok) throw new Error(`Failed to fetch: ${res.statusText}`);
    return res.json();
}

export async function fetchSchemes(): Promise<Scheme[]> {
    const res = await fetch('http://localhost:8000/schemes');
    if (!res.ok) throw new Error(`Failed to fetch schemes: ${res.statusText}`);
    return res.json();
}