'use client';

import { useParams } from "next/navigation";
import OrderDetail from "@/components/ecommerce/OrderDetail";

export default function OrderDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  
  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-black dark:text-white">
          Chi Tiết Đơn Hàng
        </h2>
      </div>
      
      <OrderDetail orderId={id} />
    </>
  );
}
