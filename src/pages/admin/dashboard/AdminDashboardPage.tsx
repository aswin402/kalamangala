import { type JSX, useState, useMemo, useEffect, useCallback } from 'react';
import { Pencil, Trash2, Plus, LayoutDashboard, Search, ArrowUpDown } from 'lucide-react';
import { supabase, SUPABASE_TABLE } from '@/api/supabase';
import { type BlogPost } from '@/types/schema';
import { BlogPostForm } from './components/BlogPostForm';
import type { SupabaseBlogPost } from '@/pages/blog/data/blogPostsSupabase';
import Button from '@/components/button';
import { Skeleton } from '@/components/ui/Skeleton';
import { toast } from '@/store/useToastStore';

type SortField = 'header' | 'created_at';
type SortOrder = 'asc' | 'desc';

export function AdminDashboardPage(): JSX.Element {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('created_at');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState<SupabaseBlogPost | null>(null);

  const fetchPosts = useCallback(async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from(SUPABASE_TABLE.BLOG_POSTS)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      toast.error('Failed to load posts', error.message);
    } else if (data) {
      setPosts(data);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return;

    const { error } = await supabase
      .from(SUPABASE_TABLE.BLOG_POSTS)
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Delete failed', error.message);
    } else {
      setPosts(posts.filter((p) => p.id !== id));
      toast.success('Post deleted', 'The post has been permanently removed.');
    }
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post as unknown as SupabaseBlogPost);
    setShowForm(true);
  };

  const handleCreateNew = () => {
    setEditingPost(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingPost(null);
  };

  const handleFormSuccess = () => {
    fetchPosts();
    handleFormClose();
    toast.success('Post saved', 'Your blog post has been saved successfully.');
  };

  const filteredAndSortedPosts = useMemo(() => {
    let result = [...posts];

    if (searchQuery) {
      result = result.filter((post) =>
        post.header.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    result.sort((a, b) => {
      let comparison = 0;
      if (sortField === 'header') {
        comparison = a.header.localeCompare(b.header);
      } else if (sortField === 'created_at') {
        const timeA = new Date(a.published_at || a.created_at).getTime();
        const timeB = new Date(b.published_at || b.created_at).getTime();
        comparison = timeA - timeB;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [posts, searchQuery, sortField, sortOrder]);

  return (
    <div className="min-h-screen">
      <div className="mx-auto w-full max-w-[1380px] px-[30px] py-10">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <LayoutDashboard
                className="h-5 w-5 text-primary-foreground"
                strokeWidth={2}
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                CMS Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage your blog posts
              </p>
            </div>
          </div>
          <Button
            variant="primary"
            size="default"
            onClick={handleCreateNew}
            className="!hover:bg-[#f26422] !hover:text-white rounded-lg"
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
            Add New Post
          </Button>
        </div>

        <div className="mb-6 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" strokeWidth={2} />
            <input
              type="text"
              placeholder="Search by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-full text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lg">
          {isLoading ? (
            <div className="p-6 space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-6">
                  <Skeleton className="w-8 h-5 rounded-md shrink-0" />
                  <Skeleton className="w-20 h-12 rounded-lg shrink-0" />
                  <Skeleton className="flex-1 h-5 rounded-md" />
                  <Skeleton className="w-24 h-5 rounded-md" />
                  <Skeleton className="w-20 h-6 rounded-full" />
                  <div className="flex gap-2">
                    <Skeleton className="w-8 h-8 rounded-lg" />
                    <Skeleton className="w-8 h-8 rounded-lg" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground w-12">
                    No.
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Thumbnail
                  </th>
                  <th
                    className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                    onClick={() => handleSort('header')}
                  >
                    <span className="flex items-center gap-1">
                      Title
                      <ArrowUpDown className={`w-3 h-3 ${sortField === 'header' ? 'text-primary' : ''}`} />
                    </span>
                  </th>
                  <th
                    className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                    onClick={() => handleSort('created_at')}
                  >
                    <span className="flex items-center gap-1">
                      Date
                      <ArrowUpDown className={`w-3 h-3 ${sortField === 'created_at' ? 'text-primary' : ''}`} />
                    </span>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedPosts.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                      No blog posts found. Create your first post!
                    </td>
                  </tr>
                ) : (
                  filteredAndSortedPosts.map((post, index) => (
                    <tr
                      key={post.id}
                      className="border-b border-border last:border-0 hover:bg-muted/20"
                    >
                      <td className="px-6 py-4 text-sm text-muted-foreground font-medium">
                        {(index + 1).toString().padStart(2, '0')}
                      </td>
                      <td className="px-6 py-4">
                        {post.thumbnail_url ? (
                          <img
                            src={post.thumbnail_url}
                            alt={post.header}
                            className="h-12 w-20 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="h-12 w-20 rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground">
                            No image
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-foreground line-clamp-1">
                          {post.header}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {(() => {
                          const isScheduled = post.published && post.published_at && new Date(post.published_at).getTime() > Date.now();
                          return (
                            <div className="flex flex-col">
                              <span className="text-sm text-muted-foreground">
                                {new Date(post.published_at || post.created_at).toLocaleDateString('en-IN', {
                                  day: '2-digit',
                                  month: 'short',
                                  year: 'numeric',
                                })}
                              </span>
                              {isScheduled && (
                                <span className="text-[11px] text-blue-600 font-medium mt-0.5">
                                  Auto: {new Date(post.published_at!).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              )}
                            </div>
                          );
                        })()}
                      </td>
                      <td className="px-6 py-4">
                        {(() => {
                          const isScheduled = post.published && post.published_at && new Date(post.published_at).getTime() > Date.now();
                          return (
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                                !post.published
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : isScheduled
                                  ? 'bg-blue-100 text-blue-700 font-semibold'
                                  : 'bg-green-100 text-green-700'
                              }`}
                            >
                              {!post.published
                                ? 'Draft'
                                : isScheduled
                                ? 'Scheduled (Auto)'
                                : 'Published'}
                            </span>
                          );
                        })()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(post)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:border-primary hover:text-primary"
                          >
                            <Pencil className="h-3.5 w-3.5" strokeWidth={2} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(post.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:border-red-500 hover:text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showForm && (
        <BlogPostForm
          post={editingPost || undefined}
          onClose={handleFormClose}
          onSuccess={handleFormSuccess}
        />
      )}
    </div>
  );
}
