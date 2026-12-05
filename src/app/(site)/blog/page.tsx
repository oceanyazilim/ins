import type { Metadata } from 'next';
import { BlogIndex } from '@/components/sections/blog-index';
import { pageMetadata } from '@/seo';
import { getPosts } from '@/server/data';

const BLOG_LEAD = 'Kat karşılığı, kentsel dönüşüm, inşaat maliyetleri ve tadilat planlama konularında işinize yarayacak rehberler.';

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata({ path: '/blog', title: 'Blog: İnşaat, Kat Karşılığı ve Tadilat Rehberleri', description: 'Kat karşılığı sözleşmesi, kentsel dönüşüm, inşaat maliyetleri ve tadilat planlama hakkında Ocean İnşaat rehber yazıları.' });

export default async function BlogPage() {
  const { items, pages } = await getPosts({ page: 1 });
  return (
    <BlogIndex
      crumbs={[
        { name: 'Ana Sayfa', path: '/' },
        { name: 'Blog', path: '/blog' },
      ]}
      title="Rehber ve yazılar"
      lead={BLOG_LEAD}
      posts={items}
      page={1}
      pages={pages}
    />
  );
}
