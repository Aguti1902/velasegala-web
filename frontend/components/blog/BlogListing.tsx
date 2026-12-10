"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useMemo, useCallback } from "react";
import { Search, Calendar, Clock, Tag, Folder } from "lucide-react";
import { formatDate, calculateReadingTime } from "@/lib/utils";
import Toast from "@/components/ui/Toast";
import { useToast } from "@/hooks/useToast";

export interface Category {
  id: string;
  name: string;
  slug: string;
  _count?: { posts: number };
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  _count?: { posts: number };
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  featuredImage: string | null;
  publishAt: string;
  publishStatus: string;
  categories: Array<{ id: string; name: string; slug: string }>;
  tags: Array<{ id: string; name: string; slug: string }>;
  content: string;
}

const POSTS_PER_PAGE = 9;
const TOP_TAGS = 8;

function BlogImage({ src, alt }: { src: string | null; alt: string }) {
  const [imgError, setImgError] = useState(false);

  const handleError = useCallback(() => setImgError(true), []);

  if (!src || imgError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center gap-2">
        <span className="text-5xl">🦷</span>
        <span className="text-xs text-slate-400 text-center px-4 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover group-hover:scale-110 transition-transform duration-[1200ms] ease-out"
      onError={handleError}
      unoptimized
    />
  );
}

export interface BlogListingProps {
  posts: Post[];
  categories: Category[];
  tags: Tag[];
}

export function BlogListing({ posts, categories, tags }: BlogListingProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const { toasts, hideToast } = useToast();

  // Filtrar posts
  const filteredPosts = useMemo(() => {
    let filtered = posts;

    // Filtrar por categoría
    if (selectedCategory) {
      filtered = filtered.filter((post) =>
        post.categories.some((cat) => cat.slug === selectedCategory)
      );
    }

    // Filtrar por tags
    if (selectedTags.length > 0) {
      filtered = filtered.filter((post) =>
        selectedTags.every((tagSlug) =>
          post.tags.some((tag) => tag.slug === tagSlug)
        )
      );
    }

    // Filtrar por búsqueda
    if (searchQuery) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [posts, selectedCategory, selectedTags, searchQuery]);

  const hasFilters = Boolean(selectedCategory || selectedTags.length > 0 || searchQuery);

  // Sin filtros, el artículo más reciente se muestra destacado arriba
  const featuredPost = !hasFilters && filteredPosts.length > 0 ? filteredPosts[0] : null;
  const listPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts;

  // Calcular paginación
  const totalPages = Math.ceil(listPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const endIndex = startIndex + POSTS_PER_PAGE;
    return listPosts.slice(startIndex, endIndex);
  }, [listPosts, currentPage]);

  // Etiquetas: solo las más usadas a la vista; el resto, bajo "Ver todas"
  const [showAllTags, setShowAllTags] = useState(false);
  const sortedTags = useMemo(
    () =>
      tags
        .filter((t) => (t._count?.posts ?? 1) > 0)
        .sort((x, y) => (y._count?.posts || 0) - (x._count?.posts || 0)),
    [tags]
  );
  const visibleTags = showAllTags
    ? sortedTags
    : sortedTags.filter((t, i) => i < TOP_TAGS || selectedTags.includes(t.slug));

  // Resetear página cuando cambian los filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedTags, searchQuery]);

  const toggleTag = (tagSlug: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagSlug)
        ? prev.filter((t) => t !== tagSlug)
        : [...prev, tagSlug]
    );
  };

  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedTags([]);
    setSearchQuery("");
  };

  const hasActiveFilters = selectedCategory || selectedTags.length > 0 || searchQuery;

  const pill = (active: boolean) =>
    `px-4 py-2 text-sm rounded-full border transition-all duration-300 ${
      active
        ? "bg-black text-white border-black font-semibold"
        : "bg-transparent border-neutral-300 text-neutral-700 hover:border-black hover:text-black"
    }`;

  return (
    <>
      <section className="section-padding bg-white !pt-10">
        <div className="container-custom">
          {/* Barra de filtros */}
          <div className="mb-12 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center gap-5">
              <div className="relative lg:w-80 shrink-0">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Buscar..."
                  aria-label="Buscar Artículos"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-[#f5f2ec] border border-transparent rounded-full focus:outline-none focus:border-black transition-colors"
                />
              </div>

              {/* Categorías */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1.5 text-sm font-semibold text-black mr-1">
                  <Folder className="w-4 h-4" />
                  Categorías
                </span>
                {categories.filter((c) => (c._count?.posts ?? 1) > 0).map((category) => (
                  <button
                    key={category.id}
                    onClick={() =>
                      setSelectedCategory(selectedCategory === category.slug ? null : category.slug)
                    }
                    className={pill(selectedCategory === category.slug)}
                  >
                    {category.name}
                    <span className="ml-1.5 opacity-60">{category._count?.posts || 0}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Etiquetas (solo las más usadas) */}
            {sortedTags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1.5 text-sm font-semibold text-black mr-1">
                  <Tag className="w-4 h-4" />
                  Etiquetas
                </span>
                {visibleTags.map((tag) => (
                  <button
                    key={tag.id}
                    onClick={() => toggleTag(tag.slug)}
                    className={`px-3 py-1.5 text-xs rounded-full border transition-all duration-300 ${
                      selectedTags.includes(tag.slug)
                        ? "bg-black text-white border-black font-semibold"
                        : "border-neutral-200 text-neutral-600 hover:border-black hover:text-black"
                    }`}
                  >
                    {tag.name}
                  </button>
                ))}
                {sortedTags.length > TOP_TAGS && (
                  <button
                    onClick={() => setShowAllTags((v) => !v)}
                    className="px-3 py-1.5 text-xs font-semibold text-black underline underline-offset-4 hover:no-underline"
                  >
                    {showAllTags ? "Ver menos" : `Ver todas (${sortedTags.length})`}
                  </button>
                )}
              </div>
            )}

            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <p className="text-sm text-neutral-600">
                  <strong>{filteredPosts.length}</strong> artículos encontrados
                </p>
                <button
                  onClick={clearFilters}
                  className="text-sm font-semibold text-black underline underline-offset-4 hover:no-underline"
                >
                  Limpiar Filtros
                </button>
              </div>
            )}
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-16 bg-[#f5f2ec] rounded-3xl">
              <p className="text-lg text-slate-600 mb-4">
                {posts.length === 0
                  ? "Aún no hay artículos publicados."
                  : "No se encontraron artículos con los filtros seleccionados."}
              </p>
              {hasActiveFilters && (
                <button onClick={clearFilters} className="btn-primary">
                  Ver Todos los Artículos
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Artículo destacado */}
              {featuredPost && currentPage === 1 && (
                <article className="group mb-14 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <Link href={`/blog/${featuredPost.slug}`} className="block">
                    <div className="aspect-[16/10] bg-neutral-200 overflow-hidden relative rounded-3xl">
                      <BlogImage src={featuredPost.featuredImage} alt={featuredPost.title} />
                    </div>
                  </Link>
                  <div>
                    {featuredPost.categories.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {featuredPost.categories.slice(0, 2).map((category) => (
                          <span
                            key={category.id}
                            className="text-xs border border-neutral-900 text-neutral-900 px-3 py-1 rounded-full font-semibold tracking-wide uppercase"
                          >
                            {category.name}
                          </span>
                        ))}
                      </div>
                    )}
                    <Link href={`/blog/${featuredPost.slug}`}>
                      <h2 className="text-3xl md:text-4xl font-bold text-black mb-4 leading-[1.15] group-hover:underline decoration-2 underline-offset-4">
                        {featuredPost.title}
                      </h2>
                    </Link>
                    {featuredPost.excerpt && (
                      <p className="text-slate-600 mb-6 line-clamp-4 text-lg leading-relaxed">
                        {featuredPost.excerpt}
                      </p>
                    )}
                    <div className="flex items-center gap-6 text-sm text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {formatDate(featuredPost.publishAt)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {calculateReadingTime(featuredPost.content)} min
                      </span>
                    </div>
                  </div>
                </article>
              )}

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {paginatedPosts.map((post) => (
                  <article key={post.id} className="group">
                    <Link href={`/blog/${post.slug}`} className="block">
                      <div className="aspect-[4/3] bg-neutral-200 overflow-hidden relative rounded-3xl transition-transform duration-500 group-hover:-translate-y-2">
                        <BlogImage src={post.featuredImage} alt={post.title} />
                      </div>
                    </Link>

                    <div className="pt-5 px-1">
                      {post.categories.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {post.categories.slice(0, 2).map((category) => (
                            <span
                              key={category.id}
                              className="text-xs bg-[#f5f2ec] text-slate-700 px-3 py-1 rounded-full font-medium"
                            >
                              {category.name}
                            </span>
                          ))}
                        </div>
                      )}

                      <Link href={`/blog/${post.slug}`}>
                        <h2 className="text-xl font-bold text-black mb-3 line-clamp-2 group-hover:underline decoration-2 underline-offset-4">
                          {post.title}
                        </h2>
                      </Link>

                      {post.excerpt && (
                        <p className="text-slate-600 mb-4 line-clamp-3 text-sm leading-relaxed">
                          {post.excerpt}
                        </p>
                      )}

                      <div className="flex items-center gap-5 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {formatDate(post.publishAt)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {calculateReadingTime(post.content)} min
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* Paginación */}
          {totalPages > 1 && (
            <div className="mt-16 flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-5 py-2 rounded-full border border-neutral-300 hover:border-black disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Anterior
              </button>

              <div className="flex gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-full font-medium transition-colors ${
                      currentPage === page
                        ? "bg-black text-white"
                        : "border border-neutral-300 hover:border-black"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-5 py-2 rounded-full border border-neutral-300 hover:border-black disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Siguiente
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Toasts */}
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => hideToast(toast.id)}
        />
      ))}
    </>
  );
}
