import { httpService } from './http.service';

const productEndpoint = 'products';

const productService = {
  findAll: async () => {
    const { data } = await httpService.get(productEndpoint);
    return data;
  },

  findAllPaginated: async (page: number, limit: number) => {
    const skip = (page - 1) * limit;

    const { data } = await httpService.get(
      `${productEndpoint}?limit=${limit}&skip=${skip}`
    );
    return data;
  },
};

export default productService;
