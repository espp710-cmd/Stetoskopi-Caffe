import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs/promises";
import { existsSync, mkdirSync } from "fs";
import dotenv from "dotenv";
import multer from "multer";

dotenv.config();

const DATA_FILE = path.join(process.cwd(), "menu_data.json");
const GALLERY_FILE = path.join(process.cwd(), "gallery_data.json");
const ABOUT_FILE = path.join(process.cwd(), "about_data.json");
const SETTINGS_FILE = path.join(process.cwd(), "settings_data.json");
const ADMIN_FILE = path.join(process.cwd(), "admin_data.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

let currentAdminPassword = process.env.ADMIN_PASSWORD || "stetoskopi123";

async function loadAdminPassword() {
  try {
    const data = await fs.readFile(ADMIN_FILE, "utf-8");
    const { password } = JSON.parse(data);
    currentAdminPassword = password;
  } catch (error) {
    await fs.writeFile(ADMIN_FILE, JSON.stringify({ password: currentAdminPassword }, null, 2));
  }
}

async function saveAdminPassword(password: string) {
  await fs.writeFile(ADMIN_FILE, JSON.stringify({ password }, null, 2));
  currentAdminPassword = password;
}

// Ensure uploads directory exists
if (!existsSync(UPLOADS_DIR)) {
  mkdirSync(UPLOADS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

const INITIAL_MENU = [
  {
    id: '1',
    name: 'Espresso Single',
    description: 'Ekstraksi kopi murni dengan aroma yang kuat.',
    price: 18000,
    category: 'coffee'
  },
  {
    id: '2',
    name: 'Cappuccino',
    description: 'Espresso dengan susu panas dan busa susu yang lembut.',
    price: 28000,
    category: 'coffee'
  },
  {
    id: '3',
    name: 'Stetoskopi Signature',
    description: 'Kopi susu gula aren khas Stetoskopi dengan sentuhan rahasia.',
    price: 32000,
    category: 'coffee'
  },
  {
    id: '4',
    name: 'Matcha Latte',
    description: 'Teh hijau Jepang berkualitas dengan susu segar.',
    price: 30000,
    category: 'non-coffee'
  },
  {
    id: '5',
    name: 'Earl Grey Tea',
    description: 'Teh hitam dengan aroma bergamot yang menenangkan.',
    price: 22000,
    category: 'non-coffee'
  },
  {
    id: '6',
    name: 'Croissant Butter',
    description: 'Roti klasik Prancis yang renyah dan gurih.',
    price: 25000,
    category: 'food'
  },
  {
    id: '7',
    name: 'Nasi Goreng Stetoskopi',
    description: 'Nasi goreng rempah dengan telur mata sapi dan kerupuk.',
    price: 45000,
    category: 'food'
  }
];

const INITIAL_GALLERY = [
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559925393-8be0ec41b50b?q=80&w=2071&auto=format&fit=crop",
];

const INITIAL_ABOUT = {
  title: "Lebih dari sekadar secangkir kopi.",
  paragraphs: [
    "Stetoskopi Cafe lahir dari keinginan untuk menciptakan ruang di mana setiap orang bisa \"mendengarkan\" diri mereka sendiri. Seperti stetoskop yang digunakan untuk mendengar detak jantung, kami ingin menjadi alat bagi Anda untuk merasakan kembali ritme hidup yang tenang.",
    "Kami memilih biji kopi terbaik dari petani lokal, dipanggang dengan presisi, dan disajikan dengan hati. Di sini, setiap sudut dirancang untuk kenyamanan—baik Anda ingin bekerja, berbincang dengan teman, atau sekadar menikmati kesendirian."
  ]
};

const INITIAL_SETTINGS = {
  cafeName: "Stetoskopi",
  logoUrl: "",
  heroImageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop",
  heroSubtitle: "Temukan Ketenangan dalam Setiap Tegukan",
  address: "Jl. Kesehatan No. 123, Jakarta Selatan",
  whatsappNumber: "6281234567890",
  adminEmail: "hello@stetoskopi.cafe",
  instagramUrl: "https://instagram.com/stetoskopi",
  facebookUrl: "https://facebook.com/stetoskopi",
  twitterUrl: "https://twitter.com/stetoskopi",
  menuTitle: "Our Curated Menu",
  menuSubtitle: "Setiap sajian kami dibuat dengan penuh ketelitian untuk memberikan pengalaman rasa yang tak terlupakan.",
  galleryTitle: "Capturing Moments",
  gallerySubtitle: "Suasana hangat dan tenang yang kami ciptakan untuk menemani waktu berharga Anda.",
  footerDescription: "Tempat di mana kopi bertemu dengan ketenangan. Kami hadir untuk memberikan jeda sejenak dari hiruk-pikuk dunia.",
  contactTitle: "Contact Us",
  openingHoursTitle: "Opening Hours",
  locationTitle: "Location",
  openingHours: [
    { days: "Mon - Fri", hours: "08:00 - 22:00" },
    { days: "Sat - Sun", hours: "09:00 - 23:00" }
  ]
};

async function loadMenu() {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    await fs.writeFile(DATA_FILE, JSON.stringify(INITIAL_MENU, null, 2));
    return INITIAL_MENU;
  }
}

async function saveMenu(menu: any) {
  await fs.writeFile(DATA_FILE, JSON.stringify(menu, null, 2));
}

async function loadGallery() {
  try {
    const data = await fs.readFile(GALLERY_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    await fs.writeFile(GALLERY_FILE, JSON.stringify(INITIAL_GALLERY, null, 2));
    return INITIAL_GALLERY;
  }
}

async function saveGallery(gallery: string[]) {
  await fs.writeFile(GALLERY_FILE, JSON.stringify(gallery, null, 2));
}

async function loadAbout() {
  try {
    const data = await fs.readFile(ABOUT_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    await fs.writeFile(ABOUT_FILE, JSON.stringify(INITIAL_ABOUT, null, 2));
    return INITIAL_ABOUT;
  }
}

async function saveAbout(about: any) {
  await fs.writeFile(ABOUT_FILE, JSON.stringify(about, null, 2));
}

async function loadSettings() {
  try {
    const data = await fs.readFile(SETTINGS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    await fs.writeFile(SETTINGS_FILE, JSON.stringify(INITIAL_SETTINGS, null, 2));
    return INITIAL_SETTINGS;
  }
}

async function saveSettings(settings: any) {
  await fs.writeFile(SETTINGS_FILE, JSON.stringify(settings, null, 2));
}

async function startServer() {
  await loadAdminPassword();
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.static(path.join(process.cwd(), "public")));

  // API Routes
  app.get("/api/menu", async (req, res) => {
    const menu = await loadMenu();
    res.json(menu);
  });

  app.get("/api/gallery", async (req, res) => {
    const gallery = await loadGallery();
    res.json(gallery);
  });

  app.get("/api/about", async (req, res) => {
    const about = await loadAbout();
    res.json(about);
  });

  app.get("/api/settings", async (req, res) => {
    const settings = await loadSettings();
    res.json(settings);
  });

  app.post("/api/upload", upload.single("image"), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ imageUrl });
  });

  app.delete("/api/upload/:filename", async (req, res) => {
    const { password } = req.query;
    if (password !== currentAdminPassword) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const filename = req.params.filename;
    const filePath = path.join(UPLOADS_DIR, filename);
    try {
      await fs.unlink(filePath);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: "Failed to delete file" });
    }
  });

  app.post("/api/menu", async (req, res) => {
    const { password, menu } = req.body;
    if (password !== currentAdminPassword) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    await saveMenu(menu);
    res.json({ success: true });
  });

  app.post("/api/gallery", async (req, res) => {
    const { password, gallery } = req.body;
    if (password !== currentAdminPassword) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    await saveGallery(gallery);
    res.json({ success: true });
  });

  app.post("/api/about", async (req, res) => {
    const { password, about } = req.body;
    if (password !== currentAdminPassword) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    await saveAbout(about);
    res.json({ success: true });
  });

  app.post("/api/settings", async (req, res) => {
    const { password, settings } = req.body;
    if (password !== currentAdminPassword) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    await saveSettings(settings);
    res.json({ success: true });
  });

  app.post("/api/login", (req, res) => {
    const { password } = req.body;
    if (password === currentAdminPassword) {
      res.json({ success: true });
    } else {
      res.status(401).json({ error: "Invalid password" });
    }
  });

  app.post("/api/change-password", async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    if (currentPassword !== currentAdminPassword) {
      return res.status(401).json({ error: "Current password incorrect" });
    }
    await saveAdminPassword(newPassword);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
