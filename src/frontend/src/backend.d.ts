import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Order {
    id: string;
    customerName: string;
    productId: string;
    address: string;
    quantity: bigint;
}
export interface Product {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    category: string;
    price: bigint;
}
export interface backendInterface {
    createOrder(productId: string, quantity: bigint, customerName: string, address: string): Promise<string | null>;
    getOrder(id: string): Promise<Order | null>;
    getProduct(id: string): Promise<Product | null>;
    initCatalog(): Promise<void>;
    listCategories(): Promise<Array<string>>;
    listProducts(): Promise<Array<Product>>;
}
