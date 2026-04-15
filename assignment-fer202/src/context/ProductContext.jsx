/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from 'react'
import ListOfClothes from '../data/ListOfClothes'

const PRODUCT_STORAGE_KEY = 'fashion-shop-products'

export const ProductContext = createContext(null)

const loadProducts = () => {
  const saved = localStorage.getItem(PRODUCT_STORAGE_KEY)
  if (saved) {
    try {
      return JSON.parse(saved)
    } catch {
      return ListOfClothes
    }
  }
  return ListOfClothes
}

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(loadProducts)

  useEffect(() => {
    localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(products))
  }, [products])

  const addProduct = (productInput) => {
    const maxId = products.reduce((max, item) => (item.id > max ? item.id : max), 0)
    const newProduct = {
      ...productInput,
      id: maxId + 1,
      price: Number(productInput.price),
      rating: Number(productInput.rating),
      stock: Number(productInput.stock),
      sizeOptions: Array.isArray(productInput.sizeOptions)
        ? productInput.sizeOptions
        : String(productInput.sizeOptions)
            .split(',')
            .map((size) => size.trim())
            .filter(Boolean),
    }

    setProducts((prev) => [newProduct, ...prev])
  }

  const updateProduct = (id, productInput) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              ...productInput,
              price: Number(productInput.price),
              rating: Number(productInput.rating),
              stock: Number(productInput.stock),
              sizeOptions: Array.isArray(productInput.sizeOptions)
                ? productInput.sizeOptions
                : String(productInput.sizeOptions)
                    .split(',')
                    .map((size) => size.trim())
                    .filter(Boolean),
            }
          : item,
      ),
    )
  }

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id))
  }

  const resetProducts = () => {
    setProducts(ListOfClothes)
  }

  const value = {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProducts,
  }

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}
