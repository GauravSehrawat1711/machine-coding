import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { fetchCategories, fetchProducts, LIMIT } from "../api/product";
import ProductCard from "../components/Product/ProductCard";
import Pagination from "../components/Pagination/Pagination";
import { useDebounce } from "../hooks/useDebounce";
import FilterHeader from "../components/Filter/FilterHeader";
import { useSearchParams } from 'react-router-dom';
import "./product.css"
const ProductSkeleton = () => {
    return (
        <ul className="product-grid">
            {Array.from({ length: LIMIT }).map((_, i) => (
                <li key={i} className="product-card skeleton">
                    <div className="skeleton-img" />
                    <div className="skeleton-text" />
                    <div className="skeleton-text small" />
                </li>
            ))}
        </ul>
    );
};
const Prouduct = () => {

    const [searchParams, setSearchParams] = useSearchParams();
    const [page, setPage] = useState(1
    );
    const [search, setSearch] = useState(
        searchParams.get('q') || ''
    );
    const [category, setCategory] = useState(
        searchParams.get('category') || ''
    );
    const debouncedSearch = useDebounce(search, 300);


    const queryClient = useQueryClient();



    const { data: categories = [] } = useQuery({
        queryKey: ['categories'],
        queryFn: fetchCategories,
        staleTime: Infinity,
    });
    const {
        data,
        isLoading,
        isFetching,
        isError,
    } = useQuery({
        queryKey: [
            'products',
            page,
            debouncedSearch,
            category,
        ],
        queryFn: () =>
            fetchProducts(page, debouncedSearch, category),
    });

    useEffect(() => {
        if (!data) return;
        const totalPages = Math.ceil(data.total / LIMIT);
        if (page < totalPages) {
            queryClient.prefetchQuery({
                queryKey: [
                    'products',
                    page + 1,
                    debouncedSearch,
                    category,
                ],
                queryFn: () =>
                    fetchProducts(page + 1, debouncedSearch, category),
            });
        }
    }, [page, debouncedSearch, category, data, queryClient]);
    useEffect(() => {
        setSearchParams({
            page: String(page),
            q: search,
            category,
        });
    }, [page, search, category, setSearchParams]);

    const handleSearch = (value: string) => {
        setPage(1);
        setSearch(value);
    };
    const handleCategoryChange = (slug: string) => {
        setPage(1);
        setCategory(slug);
    };

    return (
        <>
            <h1>Products</h1>
            <FilterHeader
                categories={categories}
                selectedCategory={category}
                onCategoryChange={handleCategoryChange}
                search={search}
                onSearchChange={handleSearch}
            />

            {isError && <p>Failed to load products</p>}
            {isLoading ? (
                <ProductSkeleton />
            ) : (
                <>
                    <ProductCard data={data} />
                    {isFetching && <p>Updating...</p>}

                    <Pagination
                        currentPage={page}
                        totalPages={Math.ceil(data.total / LIMIT)}
                        onPageChange={setPage}
                    />
                </>
            )}
        </>

    )
};

export default Prouduct;

