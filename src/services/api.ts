import { apiClient } from "@/utils/apiClient";

export async function deleteItem<T = any>(table: string, id: string | number): Promise<T> {
    return apiClient<T>(`/${table}/${id}`, {
        method: "DELETE",
    });
}

// Data contains Image, File, etc.
export async function createItemForm<T>(table: string, data: FormData): Promise<T> {
    return apiClient<T>(`/${table}`, {
        method: "POST",
        body: data,
    });
}

// Data is JSON, no Image, File, etc.
export async function createItemJSON<T>(table: string, data: Partial<T>): Promise<T> {
    return apiClient<T>(`/${table}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data),
    });
}
export async function fetchData<T>(
    endpoint: string,
    mapper?: (item: any) => T
): Promise<{ data: T[]; meta?: any }> {
    try {
        const res = await apiClient<{ data: any[]; meta?: any }>(`/${endpoint}`);
        const data = mapper ? res.data.map(mapper) : res.data;

        return {
            data,
            meta: res.meta,
        };
    } catch (error) {
        console.error(`Error fetching ${endpoint}:`, error);
        throw error;
    }
}

export async function fetchSingleData<T>(
    endpoint: string,
    mapper?: (item: any) => T
): Promise<T> {
    try {
        const res = await apiClient<any>(`/${endpoint}`);

        // Kalau pakai mapper, transform datanya
        const data = mapper ? mapper(res.result) : res.result;

        return data;
    } catch (error) {
        console.error(`Error fetching ${endpoint}:`, error);
        throw error;
    }
}

export async function updateItemForm<T>(
    table: string,
    id: string | number | null,
    data: FormData,
    method: 'PUT' | 'PATCH' = 'PUT'
): Promise<T> {
    return apiClient<T>(`/${table}/${id}`, {
        method,
        body: data,
    });
}

export async function updateItemJSON<T>(
    table: string,
    id: string | number,
    data: Partial<T>,
    method: 'PUT' | 'PATCH' = 'PUT'
): Promise<T> {
    return apiClient<T>(`/${table}/${id}`, {
        method,
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });
}
