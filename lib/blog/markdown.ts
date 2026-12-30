import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// Define the blog posts directory
const POSTS_DIRECTORY = path.join(process.cwd(), 'content/blog');

// Define the BlogPost type
export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt?: string;
  content: string;
  coverImage?: string;
  author?: string;
  category?: string;
  tags?: string[];
  readingTime?: string;
  path: string; // The relative path to the markdown file (including subdirectories)
};


/**
 * Estimate the reading time from the word count (200 words per minute)
 */
function estimateReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

/**
 * Get all blog posts, sorted by date
 */
export async function getAllPosts(): Promise<BlogPost[]> {
  return getAllPostsSync();
}

/**
 * Synchronous version of getAllPosts for static export.
 * Leaves out each post with `hidden: true` in its frontmatter.
 */
export function getAllPostsSync(): BlogPost[] {
  // Check if the directory exists
  if (!fs.existsSync(POSTS_DIRECTORY)) {
    return [];
  }

  // Function to recursively get markdown files from directories
  const getMarkdownFiles = (dir: string, baseDir = ''): string[] => {
    const dirents = fs.readdirSync(dir, { withFileTypes: true });
    return dirents.flatMap((dirent) => {
      const res = path.join(dir, dirent.name);
      const relativePath = path.join(baseDir, dirent.name);
      if (dirent.isDirectory()) {
        return getMarkdownFiles(res, relativePath);
      }
      return dirent.name.endsWith('.md') ? [relativePath] : [];
    });
  };

  // Get all markdown files
  const markdownFiles = getMarkdownFiles(POSTS_DIRECTORY);

  // Parse each file and get metadata
  const posts = markdownFiles.flatMap((relativePath) => {
    const fullPath = path.join(POSTS_DIRECTORY, relativePath);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    if (data.hidden === true) {
      return [];
    }

    // Extract the date and name from filename (assuming format: YYYY-MM-DD-title.md)
    const fileName = path.basename(relativePath);
    const dateMatch = fileName.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.md$/);

    // Use filename parts or fallback to frontmatter
    const date = dateMatch ? dateMatch[1] : (data.date || '1970-01-01');
    const slug = dateMatch
      ? dateMatch[2]
      : fileName.replace(/\.md$/, '');

    return {
      slug,
      title: data.title || slug,
      date: date,
      excerpt: data.excerpt || content.substring(0, 150) + '...',
      content,
      coverImage: data.coverImage,
      author: data.author,
      category: data.category,
      tags: data.tags,
      readingTime: data.readingTime || estimateReadingTime(content),
      path: relativePath,
    };
  });

  // Sort posts by date (newest first)
  return posts.sort((a, b) => (a.date > b.date ? -1 : 1));
}

/**
 * Get a specific blog post by slug
 */
export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  return getPostBySlugSync(slug);
}

/**
 * Synchronous version of getPostBySlug for static export
 */
export function getPostBySlugSync(slug: string): BlogPost | null {
  const posts = getAllPostsSync();
  const post = posts.find((post) => post.slug === slug);

  if (!post) {
    return null;
  }

  return post;
}
