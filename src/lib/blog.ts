export type BlogPost = {
  title: string;
  description: string;
  slug: string;
  date: string;
  readingTime: string;
  tags: string[];
  content: string;
};

type Frontmatter = Omit<BlogPost, "content">;

const modules = import.meta.glob<string>("../content/blog/*.md", {
  eager: true,
  query: "?raw",
  import: "default"
});

function parseFrontmatter(raw: string): { frontmatter: Frontmatter; content: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    throw new Error("Frontmatter inválido no conteúdo do blog.");
  }

  const frontmatterBlock = match[1];
  const content = match[2].trim();
  const frontmatter: Record<string, string | string[]> = {};

  frontmatterBlock.split("\n").forEach((line) => {
    const [key, ...rest] = line.split(":");
    if (!key || rest.length === 0) return;
    const rawValue = rest.join(":").trim();

    if (rawValue.startsWith("[") && rawValue.endsWith("]")) {
      const list = rawValue
        .slice(1, -1)
        .split(",")
        .map((item) => item.trim().replace(/^"|"$/g, ""))
        .filter(Boolean);
      frontmatter[key.trim()] = list;
    } else {
      frontmatter[key.trim()] = rawValue.replace(/^"|"$/g, "");
    }
  });

  const required = ["title", "description", "slug", "date", "readingTime", "tags"] as const;
  required.forEach((field) => {
    if (!frontmatter[field]) {
      throw new Error(`Campo obrigatório ausente no frontmatter: ${field}`);
    }
  });

  return {
    frontmatter: frontmatter as Frontmatter,
    content
  };
}

export function getAllPosts(): BlogPost[] {
  return Object.values(modules)
    .map((raw) => {
      const { frontmatter, content } = parseFrontmatter(raw);
      return { ...frontmatter, content };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getTags(posts: BlogPost[]): string[] {
  const tags = new Set<string>();
  posts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)));
  return Array.from(tags);
}
