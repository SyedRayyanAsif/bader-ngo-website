import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, Calendar } from 'lucide-react';
import { getPosts, getPost, hasPost } from '../lib/blog';
import { useLp, useLang, usePageTitle, fmtDate } from '../lib/lp';
import PageHero from '../components/PageHero';

function useDate() {
  const { t } = useTranslation();
  const lang = useLang();
  return (iso) => fmtDate(iso, 'day', t('newsPage.months'), lang);
}

export function PostCard({ post }) {
  const { t } = useTranslation();
  const lp = useLp();
  const date = useDate();
  return (
    <Link to={lp(`/blog/${post.slug}`)} className="group flex flex-col overflow-hidden border border-sand-200 bg-white card-lift">
      {post.image && <div className="aspect-[16/10] overflow-hidden zoom-img"><img src={`${import.meta.env.BASE_URL}${post.image}`} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" /></div>}
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1.5 text-sm text-ink-soft"><Calendar className="h-4 w-4" aria-hidden="true" />{date(post.date)} · {t('blog.minRead', { n: post.minutes })}</p>
        <h2 className="mt-2 text-xl font-semibold text-pine-900">{post.title}</h2>
        <p className="mt-2 flex-1 text-ink-soft">{post.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pine-800">{t('blog.readMore')}<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

export function BlogList() {
  const { t } = useTranslation();
  const lang = useLang();
  usePageTitle(t('blog.title'), t('blog.lead'));
  const posts = getPosts(lang);
  return (
    <>
      <PageHero title={t('blog.title')} lead={t('blog.lead')} scene="globe" seed={9} slot="blog-hero" crumbs={[{ label: t('blog.title') }]} />
      <section className="py-16">
        <div className="container-x">
          {posts.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div> : <p className="text-ink-soft">{t('blog.empty')}</p>}
        </div>
      </section>
    </>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const lang = useLang();
  const lp = useLp();
  const date = useDate();
  const post = getPost(lang, slug);
  const other = lang === 'en' ? 'tr' : 'en';
  usePageTitle(post ? post.title : t('blog.title'), post ? post.excerpt : '');
  if (!post) {
    return (
      <section className="py-24"><div className="container-x max-w-2xl">
        <h1 className="text-3xl font-semibold text-pine-900">{t('blog.missingTitle')}</h1>
        <p className="mt-3 text-ink-soft">{hasPost(other, slug) ? t('blog.missingOtherLang') : t('blog.missing')}</p>
        <Link to={lp('/blog')} className="btn btn-pine mt-6"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{t('blog.back')}</Link>
      </div></section>
    );
  }
  return (
    <>
      <PageHero title={post.title} lead={`${date(post.date)} · ${t('blog.minRead', { n: post.minutes })}`} scene="globe" seed={9} slot="blog-hero" crumbs={[{ label: t('blog.title'), to: lp('/blog') }, { label: post.title }]} />
      <article className="py-14">
        <div className="container-x max-w-3xl">
          {post.image && <img src={`${import.meta.env.BASE_URL}${post.image}`} alt="" className="mb-8 w-full" />}
          <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
          <Link to={lp('/blog')} className="btn btn-outline mt-10"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{t('blog.back')}</Link>
        </div>
      </article>
    </>
  );
}
