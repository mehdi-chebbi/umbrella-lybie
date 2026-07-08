import { Router } from 'express';
import { readdir, stat } from 'fs/promises';
import { join, basename, extname } from 'path';
import { createReadStream, existsSync } from 'fs';

const router = Router();

const RESOURCES_DIR = join(process.cwd(), 'resources');

// Allowed categories — whitelist, nothing else is accessible
const ALLOWED_CATEGORIES = [
  'A-Project-Reference-Documents',
  'B-National-Strategies-and-Action-Plans',
  'C-Multimedia-Resources-and-Presentations',
  'D-Maps-and-Geospatial-Resources',
] as const;

type Category = (typeof ALLOWED_CATEGORIES)[number];

function isAllowedCategory(cat: string): cat is Category {
  return (ALLOWED_CATEGORIES as readonly string[]).includes(cat);
}

// ─── List all categories ───────────────────────────────────────────────
router.get('/categories', (_req, res) => {
  res.json({
    categories: ALLOWED_CATEGORIES.map((cat) => ({
      id: cat,
      letter: cat.charAt(0),
      name: cat.slice(2).replace(/-/g, ' '),
    })),
  });
});

// ─── List files in a category ──────────────────────────────────────────
router.get('/files/:category', async (req, res) => {
  const { category } = req.params;

  if (!isAllowedCategory(category)) {
    res.status(404).json({ error: 'Category not found' });
    return;
  }

  const dirPath = join(RESOURCES_DIR, category);

  try {
    const entries = await readdir(dirPath);
    const files = await Promise.all(
      entries.map(async (name) => {
        const filePath = join(dirPath, name);
        const fileStat = await stat(filePath);

        if (!fileStat.isFile()) return null;

        return {
          name,
          size: fileStat.size,
          ext: extname(name).slice(1).toLowerCase(),
          lastModified: fileStat.mtime.toISOString(),
        };
      })
    );

    const validFiles = files.filter((f) => f !== null).sort((a, b) => a!.name.localeCompare(b!.name));

    res.json({ category, files: validFiles });
  } catch {
    res.json({ category, files: [] });
  }
});

// ─── Download a file ───────────────────────────────────────────────────
router.get('/download/:category/:filename', (req, res) => {
  const { category, filename } = req.params;

  // Sanitize filename — only allow alphanumeric, dashes, underscores, dots, spaces
  if (!isAllowedCategory(category) || !/^[a-zA-Z0-9_\-.\s]+$/.test(filename)) {
    res.status(400).json({ error: 'Invalid request' });
    return;
  }

  const filePath = join(RESOURCES_DIR, category, filename);

  // Prevent directory traversal
  const resolvedPath = join(RESOURCES_DIR, category, basename(filename));
  if (resolvedPath !== filePath) {
    res.status(400).json({ error: 'Invalid filename' });
    return;
  }

  if (!existsSync(filePath)) {
    res.status(404).json({ error: 'File not found' });
    return;
  }

  res.download(filePath, filename);
});

export default router;