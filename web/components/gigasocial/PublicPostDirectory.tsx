import Link from "next/link";
import { fetchPublicPostIds, fetchPublicPostSeoBundle } from "@/lib/seo/convexBuildFetch";
import { gigaSocialPostPath } from "@/lib/seo/publicPaths";

/** Ordinary HTML links keep published posts discoverable before the feed hydrates. */
export async function PublicPostDirectory() {
  const ids = await fetchPublicPostIds();
  const posts = (await Promise.all(ids.map(async (postId) => {
    const post = await fetchPublicPostSeoBundle(postId);
    return post ? { postId, ...post } : null;
  }))).filter((post) => post !== null);
  if (!posts.length) return null;

  return (
    <details className="mx-auto my-6 max-w-5xl rounded-xl border border-violet-200 bg-white p-4">
      <summary className="cursor-pointer font-semibold text-violet-900">
        Explore public community posts
      </summary>
      <nav aria-label="Public GigaSocial posts" className="mt-4">
        <ul className="grid gap-3 sm:grid-cols-2">
          {posts.map((post) => (
            <li key={post.postId}>
              <Link href={gigaSocialPostPath(post.postId)} className="text-violet-800 underline">
                {(post.headline || post.bodyPreview || `Post by @${post.author.handle}`).slice(0, 160)}
              </Link>
              <p className="text-sm text-slate-600">By @{post.author.handle}</p>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
