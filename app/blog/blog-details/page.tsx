import BlogDetailsBanner from "@/components/blog/BlogDetailsBanner";
import BlogDetailSec from "@/components/blog/BlogDetailSec";

export default function BlogDetails() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <BlogDetailsBanner />
      <BlogDetailSec />
    </div>
  );
}
