export const LIMIT = 10;

export const fetchProducts = async (
  page: number,
  search: string,
  category: string
) => {
  const skip = (page - 1) * LIMIT;

  let url = 'https://dummyjson.com/products';

  if (category) {
    url = `https://dummyjson.com/products/category/${category}`;
  } else if (search) {
    url = `https://dummyjson.com/products/search?q=${search}&`;
  }

  const res = await fetch(
    `${url}?limit=${LIMIT}&skip=${skip}`
  );

  return res.json();
};


// src/api/productsApi.ts
export const fetchProductById = async (id: string) => {
  const res = await fetch(`https://dummyjson.com/products/${id}`);

  if (!res.ok) {
    throw new Error('Failed to fetch product');
  }

  return res.json();
};

export type Category = {
  slug: string;
  name: string;
};

export const fetchCategories = async (): Promise<Category[]> => {
  const res = await fetch(
    'https://dummyjson.com/products/categories'
  );

  if (!res.ok) {
    throw new Error('Failed to fetch categories');
  }

  return res.json();
};
