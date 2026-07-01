import React, { createContext, useContext, useState, useEffect } from "react";

export interface Product {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  price: number;
  image: string;
  tags: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
  customizations: string;
}

interface ProductContextType {
  products: Product[];
  cart: CartItem[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addToCart: (productId: string, customizations: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "1",
    title: "E-commerce Premium",
    shortDescription: "Loja virtual completa com carrinho, checkout e painel.",
    description:
      "Um template de e-commerce robusto construído para alta conversão. Inclui galeria de produtos, carrinho dinâmico, página de checkout otimizada e painel para gerenciamento básico.",
    price: 1499.9,
    image: "/manus-storage/ecommerce-template_a4fbd44b.png",
    tags: ["loja", "e-commerce", "vendas"],
  },
  {
    id: "2",
    title: "Landing Page Conversão",
    shortDescription: "Página única focada em capturar leads e vender um produto.",
    description:
      "Landing page moderna com seções de hero, benefícios, depoimentos, faq e formulário de captura. Ideal para infoprodutos ou serviços específicos.",
    price: 599.0,
    image: "/manus-storage/landing-page-template_d35c8a17.png",
    tags: ["landing page", "leads", "marketing"],
  },
  {
    id: "3",
    title: "Site Institucional Corporate",
    shortDescription: "Site profissional para empresas com múltiplas páginas.",
    description:
      "Site completo para empresas contendo Home, Sobre Nós, Serviços, Portfólio, Blog e Contato. Design sóbrio e transmite confiança.",
    price: 1200.0,
    image: "/manus-storage/corporate-website-template_75d4ce74.png",
    tags: ["institucional", "empresa", "corporativo"],
  },
];

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load products and cart from localStorage on mount
  useEffect(() => {
    const storedProducts = localStorage.getItem("siteforge_products");
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      setProducts(DEFAULT_PRODUCTS);
      localStorage.setItem("siteforge_products", JSON.stringify(DEFAULT_PRODUCTS));
    }

    const storedCart = localStorage.getItem("siteforge_cart");
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("siteforge_cart", JSON.stringify(cart));
  }, [cart]);

  const addProduct = (product: Product) => {
    const newProduct = {
      ...product,
      id: Date.now().toString(),
    };
    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    localStorage.setItem("siteforge_products", JSON.stringify(updatedProducts));
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const updatedProducts = products.map((p) =>
      p.id === id ? { ...p, ...updates } : p
    );
    setProducts(updatedProducts);
    localStorage.setItem("siteforge_products", JSON.stringify(updatedProducts));
  };

  const deleteProduct = (id: string) => {
    const updatedProducts = products.filter((p) => p.id !== id);
    setProducts(updatedProducts);
    localStorage.setItem("siteforge_products", JSON.stringify(updatedProducts));
  };

  const addToCart = (productId: string, customizations: string) => {
    const existingItem = cart.find((item) => item.productId === productId);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1, customizations }
            : item
        )
      );
    } else {
      setCart([...cart, { productId, quantity: 1, customizations }]);
    }
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.productId !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const product = products.find((p) => p.id === item.productId);
      return total + (product?.price || 0) * item.quantity;
    }, 0);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        cart,
        addProduct,
        updateProduct,
        deleteProduct,
        addToCart,
        removeFromCart,
        clearCart,
        getCartTotal,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
}
