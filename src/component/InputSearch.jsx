"use client"

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const InputSearch = () => {

    const router = useRouter();
    const searchParams = useSearchParams();

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;

        const searchValue = form.search.value;
        // const categoryValue = form.category.value;

        const params = new URLSearchParams(searchParams.toString());

        // search param
        if (searchValue) {
            params.set("search", searchValue);
        } else {
            params.delete("search");
        }

        // // filter param
        // if (categoryValue) {
        //     params.set("category", categoryValue);
        // } else {
        //     params.delete("category");
        // }

        
        router.push(`?${params.toString()}`);
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-4">

            {/* search input */}
            <input
                name="search"
                type="text"
                placeholder="Search food..."
                defaultValue={searchParams.get("search") || ""}
                className="px-3 py-2 border rounded"
            />
            <button className="px-4 py-2 bg-amber-300 rounded">
                Search
            </button>

            {/* filter dropdown
            <select
                name="category"
                defaultValue={searchParams.get("category") || ""}
                className="px-3 py-2 border rounded"
            >
                <option value="">All</option>
                <option value="beef">Beef</option>
                <option value="dessert">Dessert</option>
                <option value="drink">Drink</option>
            </select> */}

            
        </form>
    );
};

export default InputSearch;