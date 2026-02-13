import prisma from "@/lib/db";
import ProductCard from "@/components/ProductCard";
import Loader from "@/components/Loader";
import CustomButton from "@/components/CustomButton";
import { Product } from "@/types/product";
import Error from "@/components/Error";
import Modal from "@/components/Modal";

export default async function Home() {
  let isLoading = true;
  let error = false;
  let products: Product[]= [];

  try{
    products = await prisma.product.findMany({
      include: { variants: true },
    });
  } catch(err) {
    error = true;
    isLoading = false;
  } finally {
    isLoading = false;
  }


  if (isLoading)
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <Loader size={4} />
      </div>
    );

  if (error)
    return <Error/>

  return (
    <div className="px-4 my-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
