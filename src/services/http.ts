export const http = {
    get: async (url: string, signal?: AbortSignal): Promise<unknown> => {
        const response = await fetch(url, { signal });
        if (!response.ok) {
            throw new Error(`${url}: HTTP ${response.status}`);
        }

        return response.json();
    },
};
