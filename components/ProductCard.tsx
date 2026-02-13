'use client'

import { Product } from "@/types/product";
import Image from 'next/image';
import CustomButton from "@/components/CustomButton";
import DropdownMenu from "@/components/DropdownMenu";
import { useState } from "react";
import Loader from "@/components/Loader";
import Modal from "@/components/Modal";

interface Props {
  product: Product;
  className?: string;
}

export default function ProductCart({ product, className = "" }: Props) {
  const [variant, setVariant] = useState(product.variants[0]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);

  return (
    <div className={`rounded-xl border border-neutral-200 shadow flex flex-col max-w-80 h-full ${className}`}>
      <div className="flex-1 flex flex-col items-center">
        <div className="relative w-full aspect-[4/3] flex items-center justify-center rounded-t-xl bg-background">
          {loading && <Loader size={4} />}
          <Image
            className={`w-full h-full object-cover rounded-t-xl ${loading ? "opacity-0" : "opacity-100"} transition-opacity duration-300`}
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="100vw"
            onLoad={() => setLoading(false)}
          />
        </div>

        <div className="py-2 px-2 flex flex-col gap-3 min-h-70">
          <h4 className="text-center text-xl font-semibold leading-none tracking-tight space-y-1.5 p-6 h-1/4">
            {product.name}
          </h4>
          <p className="text-center text-sm text-elipsis h-1/4">{product.description}</p>
          <div className="flex justify-center my-3 h-1/4">
            <DropdownMenu
              options={product.variants.map((v) => ({
                label: v.name,
                value: v
              }))}
              setOption={(v) => setVariant(v)}
            />
          </div>
          <p className="font-bold text-center text-lg h-1/4">{variant.price}$</p>
        </div>
      </div>

      <CustomButton disabled={variant.stock <= 0} className="w-full rounded-b-xl px-2 py-5 text-md" onClick={() => {setModal(true)}}>
        {variant.stock > 0 ? "Add To Cart" : "Out of Stock"}
      </CustomButton>
      <Modal variant="success" message="Product add to Cart successfully" onClose={() => {setModal(false)}} visible={modal}/>
    </div>
  );
}
