'use client';

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import PageBreadCrumb from "@/components/common/PageBreadCrumb";
import ProductForm from "@/components/ecommerce/ProductForm";
import { productsApi } from "@/lib/api-client";

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  
  const [productData, setProductData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProduct() {
      if (!id) return;
      
      try {
        setLoading(true);
        const response = await productsApi.productsControllerFindOne(Number(id)) as any;
        // Response is { data: { data: product } } or { data: product }
        const productData = response?.data?.data || response?.data;
        setProductData(productData);
      } catch (err: any) {
        console.error("Failed to fetch product:", err);
        setError(err?.response?.data?.message || "Không thể tải thông tin sản phẩm");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          <p className="text-gray-600">Đang tải thông tin sản phẩm...</p>
        </div>
      </div>
    );
  }

  if (error || !productData) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h2 className="mb-2 text-2xl font-bold text-red-600">Lỗi</h2>
          <p className="text-gray-600">{error || "Không tìm thấy sản phẩm"}</p>
          <button
            onClick={() => router.push('/products')}
            className="mt-4 rounded bg-primary px-6 py-2 text-white hover:bg-opacity-90"
          >
            Quay lại danh sách
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageBreadCrumb pageTitle="Chỉnh Sửa Sản Phẩm" />
      
      <div className="flex flex-col gap-6">
        <ProductForm mode="edit" productData={productData} />
      </div>
    </>
  );
}
