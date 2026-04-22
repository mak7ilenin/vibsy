export async function handleError(res: Response): Promise<never> {
    if (res.status === 401) {
        throw new Error('Unable to get access.');
    }

    let message = 'Something went wrong';

    try {
        const data = await res.json();
        message = data.message ?? data.error ?? message;
    } catch { /* ignore */ }

    throw new Error(message);
}