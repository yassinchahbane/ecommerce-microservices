import {Product} from "@/types/product";

const BASE_URL = "http://localhost:8080/api";

export async function getProducts(): Promise<Product[]>{
    const res = await fetch(`${BASE_URL}/products`, {cache : "no-store"});
    if(!res.ok) throw new Error("Failed to fetch products");
    return res.json();
}

export async function getProduct(id: number): Promise<Product>{
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if(!res.ok) throw new Error("Product not found");
    return res.json();
}