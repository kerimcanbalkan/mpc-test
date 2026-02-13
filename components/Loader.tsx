'use client'

interface LoaderProps {
  size?: number; // size in rem
}

export default function Loader({ size = 2 }: LoaderProps) {
  const dimension = `${size}rem`;

  return (
    <div
      className="text-foregound inline-block animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
      role="status"
      style={{ width: dimension, height: dimension }}
    >
      <span
        className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]"
      >
        Loading...
      </span>
    </div>
  );
}
