export default function ProductCardSkeleton() {
  return (
    <div className="flex h-full animate-pulse flex-col overflow-hidden border border-[#E4D3B4] bg-[#FBF7F0]">
      <div className="aspect-[4/5] bg-[#F3E5CA]" />
      <div className="border-t border-[#E4D3B4] px-4 py-4">
        <div className="h-2.5 w-16 bg-[#E4D3B4]" />
        <div className="mt-2.5 h-4 w-3/4 bg-[#E4D3B4]" />
        <div className="mt-4 h-4 w-20 bg-[#E4D3B4]" />
      </div>
    </div>
  );
}
