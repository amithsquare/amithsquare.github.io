import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Head as Helmet } from "vite-react-ssg";
import { BLOG_POSTS } from "../constants";

const SITE_URL = "https://asquarestudios.com";

const BlogPost = () => {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-background">
        <Helmet>
          <meta name="robots" content="noindex" />
        </Helmet>
        <h1 className="text-secondary text-4xl font-serif mb-6">
          Article Not Found
        </h1>
        <Link
          to="/blog"
          className="text-gold uppercase tracking-widest font-bold"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  const url = `${SITE_URL}/blog/${post.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    author: { "@type": "Person", name: post.author },
    publisher: {
      "@type": "Organization",
      name: "A Square Studio",
      url: SITE_URL,
    },
    mainEntityOfPage: url,
  };

  return (
    <div className="pt-40 pb-32 bg-background min-h-screen">
      <Helmet>
        <title>{post.title} | A Square Studio</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href={url} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <article className="px-6 md:px-12 max-w-3xl mx-auto">
        <Link
          to="/blog"
          className="text-secondary/40 hover:text-gold text-xs uppercase tracking-widest font-bold flex items-center gap-2 mb-10"
        >
          <ArrowLeft size={14} /> Back to Blog
        </Link>
        <h1 className="text-secondary text-4xl md:text-5xl font-serif mb-4">
          {post.title}
        </h1>
        <p className="text-secondary/40 text-xs uppercase tracking-widest mb-12">
          {post.author} · {post.date}
        </p>
        {post.body.map((block, i) => {
          if (block.type === "h2")
            return (
              <h2
                key={i}
                className="text-secondary text-2xl md:text-3xl font-serif mt-12 mb-4"
              >
                {block.text}
              </h2>
            );
          if (block.type === "ul")
            return (
              <ul
                key={i}
                className="list-disc pl-6 space-y-2 text-secondary/70 text-lg mb-6"
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          return (
            <p
              key={i}
              className="text-secondary/70 text-lg leading-relaxed mb-6"
            >
              {block.text}
            </p>
          );
        })}
        <nav aria-label="Related articles" className="mt-16 pt-10 border-t border-secondary/10">
          <h2 className="text-secondary text-2xl font-serif mb-6">Related articles</h2>
          <ul className="space-y-4">
            {BLOG_POSTS.filter((p) => p.slug !== post.slug).map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}/`} className="text-gold hover:underline text-lg">
                  {p.title}
                </Link>
                <p className="text-secondary/60">{p.excerpt}</p>
              </li>
            ))}
          </ul>
          <p className="text-secondary/70 text-lg mt-8">
            Explore our{" "}
            <Link to="/services" className="text-gold hover:underline">architecture, interior design and turnkey services</Link>
            {" "}or{" "}
            <Link to="/contact" className="text-gold hover:underline">contact A Square Studio</Link>
            {" "}for a free first consultation call. Limited slots; enquiries are qualified before scheduling.
          </p>
        </nav>
      </article>
    </div>
  );
};

export default BlogPost;
