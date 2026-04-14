import type { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { useCallback, useState } from 'react'
import api from '../../api/axiosConfig';


interface ApiStateType<T> {
    data: T | null;
    error: string | null;
    loading: boolean;
}

const useApi = <T=unknown>() => {

    const [apiState, setApiState] = useState<ApiStateType<T>>({
        data: null,
        error: null,
        loading: false
    })

    const execute = useCallback(async (config: AxiosRequestConfig) => {
        setApiState(prev => ({
            ...prev,
            loading: true,
        }));

        try {
            const response: AxiosResponse<T> = await api(config)
            setApiState({
                data: response.data,
                error: null,
                loading: false
            })
            return response.data
        } catch (err) {
            const error = err as AxiosError;
            const errorMsg = error.message || "Error inesperado";

            setApiState({ data: null, error: errorMsg, loading: false })
            throw error
        }
    }, [])

    return { ...apiState, execute }
}

export default useApi