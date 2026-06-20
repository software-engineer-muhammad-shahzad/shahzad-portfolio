export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  tags: string[]
  publishedAt: string
  readingTime: number
  imageUrl: string
  featured: boolean
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'nextjs-ssr-ssg-isr-explained',
    title: 'Next.js Rendering Strategies: SSR, SSG, and ISR Explained With Real Examples',
    excerpt: 'A deep dive into when to use Server-Side Rendering, Static Site Generation, and Incremental Static Regeneration — with benchmarks and real-world trade-offs.',
    publishedAt: '2024-11-15',
    readingTime: 9,
    imageUrl: '/images/blog/nextjs-rendering.png',
    tags: ['Next.js', 'SSR', 'SSG', 'Performance'],
    featured: true,
    content: `
## The Problem With "Just Use Static"

When I first adopted Next.js, I defaulted to \`getStaticProps\` everywhere. Pages loaded instantly. Lighthouse was happy. Then a client asked why their product prices weren't updating until the next deploy.

That conversation forced me to actually understand the trade-off triangle: **freshness vs. speed vs. infrastructure cost**.

---

## SSG — Static Site Generation

\`\`\`ts
// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await fetchAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function BlogPage({ params }: { params: { slug: string } }) {
  const post = await fetchPost(params.slug)
  return <ArticleLayout post={post} />
}
\`\`\`

**When to use SSG:**
- Content that rarely changes (blogs, docs, marketing pages)
- Data that can tolerate being slightly stale
- Maximum performance requirements

**Real performance:** Pages generated at build time serve from CDN edge with ~50ms TTFB globally.

---

## SSR — Server-Side Rendering

\`\`\`ts
// Forces dynamic rendering
export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const user = await getCurrentUser()
  const stats = await fetchUserStats(user.id) // fresh every request
  return <Dashboard stats={stats} />
}
\`\`\`

**When to use SSR:**
- User-specific data (dashboards, account pages)
- Pages that depend on request cookies/headers
- Content that must be 100% fresh on every load

**The cost:** Every request hits your server. At scale, this means more compute.

---

## ISR — Incremental Static Regeneration

This is where Next.js truly shines. Generate static at build time, regenerate in the background after N seconds.

\`\`\`ts
export const revalidate = 60 // revalidate every 60 seconds

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await fetchProduct(params.id)
  return <ProductDetail product={product} />
}
\`\`\`

**When to use ISR:**
- E-commerce product pages
- News articles
- Any content that changes, but not on every request

**The magic:** First request after stale period triggers background regeneration. Users always get a response — never a loading spinner.

---

## Benchmarks From Production

| Strategy | TTFB | Infra Cost | Freshness |
|----------|------|-----------|-----------|
| SSG      | ~50ms | Very Low  | Build-time |
| ISR (60s)| ~50ms | Low       | Up to 60s stale |
| SSR      | ~200ms| Medium    | Always fresh |

---

## My Mental Model

1. **Default to SSG** — if the content doesn't depend on the request
2. **Use ISR** — if content changes but not every second
3. **Use SSR** — only for user-specific or request-dependent data
4. **Combine** — most real apps use all three strategically per route
    `,
  },
  {
    id: '2',
    slug: 'react-query-patterns',
    title: 'React Query Patterns I Use in Every Project',
    excerpt: 'Beyond basic useQuery — the patterns for dependent queries, optimistic updates, and cache synchronization that make React Query the best server state manager.',
    publishedAt: '2024-10-22',
    readingTime: 8,
    imageUrl: '/images/blog/react-query.png',
    tags: ['React', 'React Query', 'TypeScript', 'Patterns'],
    featured: true,
    content: `
## Why React Query Changed How I Think About State

Before React Query, I managed server state in Redux. Action creators, reducers, selectors, loading booleans, error states — it was exhausting boilerplate for what is fundamentally a cache-synchronization problem.

React Query is opinionated in the best way: server state is fundamentally different from UI state, and it solves the former completely.

---

## Pattern 1: Query Key Factories

The most underrated pattern. Never hardcode query keys.

\`\`\`ts
// lib/queryKeys.ts
export const projectKeys = {
  all: ['projects'] as const,
  lists: () => [...projectKeys.all, 'list'] as const,
  list: (filters: ProjectFilters) => [...projectKeys.lists(), { filters }] as const,
  details: () => [...projectKeys.all, 'detail'] as const,
  detail: (id: string) => [...projectKeys.details(), id] as const,
}
\`\`\`

Now invalidation is surgical:
\`\`\`ts
// Invalidate all project queries
queryClient.invalidateQueries({ queryKey: projectKeys.all })

// Invalidate only list queries
queryClient.invalidateQueries({ queryKey: projectKeys.lists() })
\`\`\`

---

## Pattern 2: Optimistic Updates

\`\`\`ts
const { mutate: toggleLike } = useMutation({
  mutationFn: (postId: string) => api.toggleLike(postId),
  onMutate: async (postId) => {
    await queryClient.cancelQueries({ queryKey: postKeys.detail(postId) })
    const previous = queryClient.getQueryData(postKeys.detail(postId))

    queryClient.setQueryData(postKeys.detail(postId), (old: Post) => ({
      ...old,
      liked: !old.liked,
      likeCount: old.liked ? old.likeCount - 1 : old.likeCount + 1,
    }))

    return { previous }
  },
  onError: (_, postId, context) => {
    queryClient.setQueryData(postKeys.detail(postId), context?.previous)
  },
  onSettled: (_, __, postId) => {
    queryClient.invalidateQueries({ queryKey: postKeys.detail(postId) })
  },
})
\`\`\`

---

## Pattern 3: Dependent Queries

\`\`\`ts
function UserDashboard({ userId }: { userId: string }) {
  const { data: user } = useQuery({
    queryKey: userKeys.detail(userId),
    queryFn: () => fetchUser(userId),
  })

  const { data: projects } = useQuery({
    queryKey: projectKeys.list({ userId }),
    queryFn: () => fetchUserProjects(userId),
    enabled: !!user, // only runs when user is loaded
  })

  // ...
}
\`\`\`

---

## Pattern 4: Prefetching on Hover

\`\`\`ts
function ProjectCard({ project }: { project: Project }) {
  const queryClient = useQueryClient()

  return (
    <Link
      href={/projects/\${project.id}}
      onMouseEnter={() => {
        queryClient.prefetchQuery({
          queryKey: projectKeys.detail(project.id),
          queryFn: () => fetchProject(project.id),
          staleTime: 10 * 1000,
        })
      }}
    >
      {project.name}
    </Link>
  )
}
\`\`\`

Users navigate to an already-loaded page. This is the easiest performance win in any list→detail flow.
    `,
  },
  {
    id: '3',
    slug: 'django-performance-optimization',
    title: 'Django Performance: From 8 Seconds to 340ms',
    excerpt: 'How I diagnosed and fixed a slow Django dashboard using query analysis, select_related, prefetch_related, and strategic Redis caching.',
    publishedAt: '2024-09-10',
    readingTime: 11,
    imageUrl: '/images/blog/django-performance.png',
    tags: ['Django', 'PostgreSQL', 'Performance', 'Backend'],
    featured: true,
    content: `
## The 8-Second Dashboard

A client's admin dashboard was taking 8.2 seconds to load. Users were complaining. My first step was measurement.

---

## Step 1: Diagnose with Django Debug Toolbar

\`\`\`python
# settings.py (dev only)
INSTALLED_APPS += ['debug_toolbar']
MIDDLEWARE += ['debug_toolbar.middleware.DebugToolbarMiddleware']
\`\`\`

The panel revealed 847 SQL queries on a single page load. Classic N+1 problem.

---

## Step 2: Fix N+1 with select_related and prefetch_related

**Before:**
\`\`\`python
orders = Order.objects.filter(status='pending')

for order in orders:
    print(order.customer.name)  # N+1: 1 query per order
    print(order.items.all())    # N+1: 1 query per order
\`\`\`

**After:**
\`\`\`python
orders = (
    Order.objects
    .filter(status='pending')
    .select_related('customer', 'customer__address')  # JOINs for FK/OneToOne
    .prefetch_related('items', 'items__product')       # separate queries for M2M
    .only('id', 'status', 'created_at', 'customer__name')  # only fetch needed columns
)
\`\`\`

Queries: 847 → 3. Load time: 8.2s → 1.1s.

---

## Step 3: Add Database Indexes

\`\`\`python
class Order(models.Model):
    status = models.CharField(max_length=20)
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        indexes = [
            models.Index(fields=['status', 'created_at']),
            models.Index(fields=['customer', 'status']),
        ]
\`\`\`

---

## Step 4: Redis Caching for Aggregates

Dashboard summary stats don't need to be real-time. Cache them.

\`\`\`python
from django.core.cache import cache

def get_dashboard_stats(date_range: str) -> dict:
    cache_key = f'dashboard_stats_{date_range}'
    stats = cache.get(cache_key)

    if stats is None:
        stats = {
            'total_orders': Order.objects.filter(...).count(),
            'revenue': Order.objects.aggregate(total=Sum('amount'))['total'],
            'active_customers': Customer.objects.filter(orders__created_at__gte=...).distinct().count(),
        }
        cache.set(cache_key, stats, timeout=300)  # 5 minutes

    return stats
\`\`\`

**Final result: 8.2s → 340ms (96% improvement)**
    `,
  },
  {
    id: '4',
    slug: 'websockets-django-channels',
    title: 'Building Real-Time Features With Django Channels and React',
    excerpt: 'A practical guide to WebSocket integration — from Django Channels consumers to React hooks that manage connection lifecycle and reconnection logic.',
    publishedAt: '2024-08-05',
    readingTime: 12,
    imageUrl: '/images/blog/websockets.png',
    tags: ['Django', 'WebSockets', 'React', 'Real-Time'],
    featured: false,
    content: `
## Why WebSockets Over Polling?

HTTP polling sends a request every N seconds regardless of whether data changed. WebSockets maintain an open connection — the server pushes data only when something happens.

For a dashboard tracking 500+ concurrent users, polling at 5-second intervals meant 6,000 requests per minute doing nothing. WebSockets dropped that to zero idle requests.

---

## Django Channels Setup

\`\`\`python
# consumers.py
import json
from channels.generic.websocket import AsyncWebsocketConsumer

class DashboardConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.user = self.scope['user']
        if not self.user.is_authenticated:
            await self.close()
            return

        self.group_name = f'dashboard_{self.user.pk}'
        await self.channel_layer.group_add(self.group_name, self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(self.group_name, self.channel_name)

    async def dashboard_update(self, event):
        await self.send(text_data=json.dumps(event['data']))
\`\`\`

---

## Sending Updates From Django Signals

\`\`\`python
# signals.py
from channels.layers import get_channel_layer
from asgiref.sync import async_to_sync

def send_dashboard_update(user_id: int, data: dict):
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        f'dashboard_{user_id}',
        {'type': 'dashboard.update', 'data': data}
    )

@receiver(post_save, sender=Order)
def order_updated(sender, instance, **kwargs):
    send_dashboard_update(instance.customer.user_id, {
        'type': 'order_update',
        'order_id': str(instance.pk),
        'status': instance.status,
    })
\`\`\`

---

## React WebSocket Hook

\`\`\`ts
import { useEffect, useRef, useCallback } from 'react'

function useWebSocket(url: string, onMessage: (data: unknown) => void) {
  const ws = useRef<WebSocket | null>(null)
  const reconnectTimeout = useRef<NodeJS.Timeout>()

  const connect = useCallback(() => {
    ws.current = new WebSocket(url)

    ws.current.onmessage = (event) => {
      onMessage(JSON.parse(event.data))
    }

    ws.current.onclose = () => {
      reconnectTimeout.current = setTimeout(connect, 3000)
    }
  }, [url, onMessage])

  useEffect(() => {
    connect()
    return () => {
      clearTimeout(reconnectTimeout.current)
      ws.current?.close()
    }
  }, [connect])
}
\`\`\`

This hook handles automatic reconnection with a 3-second backoff — essential for production use.
    `,
  },
]
