import type { Metadata } from "next";
import { cache } from "react";
import { getPostBySlug, getAllPosts } from "@/lib/posts";
import { format, parseISO } from "date-fns";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

const loadPost = cache(getPostBySlug);

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await loadPost(slug);
  return {
    title: post?.title ? `${post.title} · Matthew Wong` : "Post · Matthew Wong",
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await loadPost(slug);

  if (!post) {
    notFound();
  }

  const formattedDate = post.date ? format(parseISO(post.date), "MMMM dd, yyyy") : "";

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          href="/writing"
          className="inline-block mb-8 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          ← Back to Writing
        </Link>

        <article className={slug === "2026-almost" ? "[&_ul]:list-disc" : undefined}>
          <header className="mb-8">
            <h1 className="text-4xl font-bold mb-4 text-zinc-900 dark:text-zinc-100">
              {post.title}
            </h1>
            {formattedDate && (
              <p className="text-zinc-600 dark:text-zinc-400">{formattedDate}</p>
            )}
            {slug === "what-do-we-owe-an-artificial-mind" && (
              <div className="mt-2 text-zinc-600 dark:text-zinc-400">
                <p className="italic">Originally written for ESF 30A at Stanford University.</p>
                <a
                  href="/Interpreting_the_Artificial_Mind.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 px-6 py-2 bg-black text-white font-medium rounded-md hover:opacity-90 transition-opacity w-fit"
                >
                  Original PDF
                </a>
              </div>
            )}
          </header>

          <div
            className="prose prose-zinc dark:prose-invert max-w-none prose-headings:text-zinc-900 dark:prose-headings:text-zinc-100 prose-p:text-zinc-700 dark:prose-p:text-zinc-300 prose-a:text-zinc-900 dark:prose-a:text-zinc-100 prose-code:text-zinc-900 dark:prose-code:text-zinc-100"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </article>
      </div>
    </div>
  );
}
