export class ApiError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);

        this.name = "ApiError";
        this.status = status;
    }
}

export async function handleError(res: Response): Promise<never> {
    let message = "Something went wrong";

    try {
        const data = await res.json();
        message = data.message ?? data.error ?? message;
    } catch {
        // ignore empty/non-json response
    }

    if (res.status === 401) {
        throw new ApiError(401, "Unauthorized");
    }

    throw new ApiError(res.status, message);
}

export function getErrorMessage(error: unknown) {
    if (error instanceof ApiError) {
        return error.message;
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "Something went wrong";
}