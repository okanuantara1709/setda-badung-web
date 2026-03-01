import {
  pgTable,
  serial,
  text,
  varchar,
  boolean,
  integer,
  timestamp,
  date,
} from "drizzle-orm/pg-core";

export const heroSlides = pgTable("hero_slides", {
  id: serial("id").primaryKey(),
  judul: varchar("judul", { length: 255 }).notNull(),
  subtitle: varchar("subtitle", { length: 255 }),
  deskripsi: text("deskripsi"),
  gambar: varchar("gambar", { length: 500 }),
  ctaLabel: varchar("cta_label", { length: 100 }),
  ctaHref: varchar("cta_href", { length: 255 }),
  urutan: integer("urutan").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  judul: varchar("judul", { length: 500 }).notNull(),
  slug: varchar("slug", { length: 500 }).notNull().unique(),
  ringkasan: text("ringkasan"),
  konten: text("konten"),
  gambar: varchar("gambar", { length: 500 }),
  kategori: varchar("kategori", { length: 100 }),
  isPublished: boolean("is_published").default(false),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const pengumuman = pgTable("pengumuman", {
  id: serial("id").primaryKey(),
  judul: varchar("judul", { length: 500 }).notNull(),
  slug: varchar("slug", { length: 500 }).notNull().unique(),
  konten: text("konten"),
  tanggal: date("tanggal").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const agenda = pgTable("agenda", {
  id: serial("id").primaryKey(),
  judul: varchar("judul", { length: 500 }).notNull(),
  slug: varchar("slug", { length: 500 }).notNull().unique(),
  deskripsi: text("deskripsi"),
  tanggal: date("tanggal").notNull(),
  waktu: varchar("waktu", { length: 50 }),
  lokasi: varchar("lokasi", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const galeri = pgTable("galeri", {
  id: serial("id").primaryKey(),
  judul: varchar("judul", { length: 255 }).notNull(),
  gambar: varchar("gambar", { length: 500 }).notNull(),
  kategori: varchar("kategori", { length: 100 }),
  tanggal: date("tanggal"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const pejabat = pgTable("pejabat", {
  id: serial("id").primaryKey(),
  nama: varchar("nama", { length: 255 }).notNull(),
  jabatan: varchar("jabatan", { length: 255 }).notNull(),
  foto: varchar("foto", { length: 500 }),
  urutan: integer("urutan").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const layanan = pgTable("layanan", {
  id: serial("id").primaryKey(),
  judul: varchar("judul", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  deskripsi: text("deskripsi"),
  konten: text("konten"),
  ikon: varchar("ikon", { length: 100 }),
  urutan: integer("urutan").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const pengaduan = pgTable("pengaduan", {
  id: serial("id").primaryKey(),
  nama: varchar("nama", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }),
  telepon: varchar("telepon", { length: 50 }),
  subjek: varchar("subjek", { length: 500 }).notNull(),
  pesan: text("pesan").notNull(),
  status: varchar("status", { length: 50 }).default("baru"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const strukturOrganisasi = pgTable("struktur_organisasi", {
  id: serial("id").primaryKey(),
  nama: varchar("nama", { length: 255 }).notNull(),
  jabatan: varchar("jabatan", { length: 255 }).notNull(),
  foto: varchar("foto", { length: 500 }),
  level: varchar("level", { length: 50 }).notNull(),
  parentId: integer("parent_id"),
  urutan: integer("urutan").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const dokumenPublik = pgTable("dokumen_publik", {
  id: serial("id").primaryKey(),
  judul: varchar("judul", { length: 500 }).notNull(),
  kategori: varchar("kategori", { length: 100 }).notNull(),
  subKategori: varchar("sub_kategori", { length: 255 }),
  tahun: varchar("tahun", { length: 10 }),
  ukuran: varchar("ukuran", { length: 50 }),
  format: varchar("format", { length: 20 }).default("PDF"),
  fileUrl: varchar("file_url", { length: 500 }),
  isPublished: boolean("is_published").default(true),
  urutan: integer("urutan").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});
