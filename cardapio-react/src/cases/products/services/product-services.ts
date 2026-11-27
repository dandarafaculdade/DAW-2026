import { api } from '../../../lib/axios';
import type { Product } from '../dtos/product';

const ENDPOINT = '/products?key=fb37b430';

export const ProductServices = {
    async listAll(): Promise<Product[]> {
        const result = await api.get<Product[]>(ENDPOINT);
        return result.data;
    }
};