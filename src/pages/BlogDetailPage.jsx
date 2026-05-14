import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient';

function BlogDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const records = await pb.collection('blog_posts').getFullList({
          filter: `slug = "${slug}"`,
          $autoCancel: false
        });
        if (records.length > 0) {
          setPost(records[0]);
        }
      } catch (error) {
        console.error('Failed to fetch blog post:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  const getFeaturedImageUrl = () => {
    if (post && post.featured_image) {
      return pb.files.getUrl(post, post.featured_image);
    }
    return 'https://images.unsplash.com/photo-1607615896122-6c919f897e55';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading article...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!post) {
    return (
      <>
        <Helmet>
          <title>Article Not Found | ADVN EXIMS</title>
        </Helmet>
        <Header />
        <div className="min-h-screen flex items-center justify-center py-20">
          <div className="text-center max-w-md mx-auto px-4">
            <h1 className="mb-4">Article not found</h1>
            <p className="text-muted-foreground mb-8">
              The article you are looking for does not exist or has been removed.
            </p>
            <Button asChild>
              <Link to="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Blog
              </Link>
            </Button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`${post.title} | ADVN EXIMS Blog`}</title>
        <meta name="description" content={post.excerpt || post.title} />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <article className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <Button asChild variant="ghost" className="mb-8">
                <Link to="/blog">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Blog
                </Link>
              </Button>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="aspect-[21/9] overflow-hidden rounded-2xl mb-8">
                  <img 
                    src={getFeaturedImageUrl()} 
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(post.created)}</span>
                  </div>
                  {post.author && (
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                  )}
                </div>

                <h1 className="mb-8">{post.title}</h1>

                {post.excerpt && (
                  <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                    {post.excerpt}
                  </p>
                )}

                <div className="prose prose-lg max-w-none">
                  <div className="whitespace-pre-wrap leading-relaxed">
                    {post.content}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </article>

        <Footer />
      </div>
    </>
  );
}

export default BlogDetailPage;