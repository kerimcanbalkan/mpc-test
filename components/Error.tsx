'use client'

import { useRouter } from 'next/navigation';
import CustomButton from "@/components/CustomButton";


export default function Error() {
  const router = useRouter();

  return (
    <div className="h-screen">
      <div className="w-full h-4/6 flex flex-col gap-3 items-center justify-center">
        <h3 className="text-nord-11 text-3xl text-foreground">Opps Something went wrong!</h3>
        <CustomButton
          className="bg-foreground text-white rounded-lg px-4 py-2 "
          onClick={() => router.replace("/")}
        >
           Retry
        </CustomButton>
      </div>
    </div>
  );
}
