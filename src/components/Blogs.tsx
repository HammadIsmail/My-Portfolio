"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useRouter } from "next/navigation";
import { usePortfolio } from "@/context/PortfolioContext";
import { Calendar } from "lucide-react";
import { useBlogsQuery } from "@/hooks/usePortfolioQueries";
import { AnimatedCardShowcase } from "@/components/AnimatedCardShowcase";

const Blogs = () => {
  const { ref, isVisible } = useScrollAnimation();
  const router = useRouter();
  const { openBlog, isMobile } = usePortfolio();
  const { data: blogs, isLoading } = useBlogsQuery();
  const blogList = blogs || [];

  if (isLoading || blogList.length === 0) {
    return null;
  }

  return (
    <section ref={ref} id="blogs" className="py-8 sm:py-12 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <span className="block text-[12px] font-mono text-muted-foreground mb-2">
            05 / Writing
          </span>
          <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-foreground">
            Latest articles
          </h2>
        </div>

        <div
          className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <AnimatedCardShowcase
            items={blogList}
            getItemKey={(blog) => blog.id}
            renderItem={(blog) => (
              <div className="surface-card p-6 sm:p-8 flex flex-col space-y-5 w-full">
                <div className="w-full aspect-[16/10] sm:aspect-video rounded-[10px] overflow-hidden border border-foreground/[0.08] flex items-center justify-center p-3 bg-muted">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-contain rounded-[6px]"
                  />
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 text-[12px] font-mono text-muted-foreground mb-2">
                    <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>
                      {blog.createdAt
                        ? new Date(blog.createdAt).toLocaleDateString(undefined, { dateStyle: "long" })
                        : "Recently"}
                    </span>
                  </div>
                  <h3 className="text-[20px] sm:text-[24px] font-medium tracking-[-0.01em] text-foreground leading-tight">
                    {blog.title}
                  </h3>
                </div>

                <p className="text-muted-foreground leading-[1.6] text-[14px] sm:text-[15px]">
                  {blog.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {blog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-[6px] text-[12px] font-mono surface-raised text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2 w-full">
                  <button
                    className="w-full h-10 rounded-[8px] bg-primary text-primary-foreground font-medium text-[14px] hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150"
                    onClick={() =>
                      isMobile
                        ? router.push(`/blog/${blog.id}`)
                        : openBlog(blog.id)
                    }
                  >
                    Read article
                  </button>
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </section>
  );
};

export default Blogs;
