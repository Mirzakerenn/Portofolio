export type ProjectCategory = "technical" | "digital";

export interface Profile {
  name: string;
  username: string;
  role: string;
  tagline: string;
  university: string;
  github: string;
  email: string;
  /** Kosong = disembunyikan otomatis di UI */
  linkedin: string;
  location: string;
  portrait: string;
  interests: string;
  courses: string[];
  hero: {
    headline: string;
    subtext: string;
    outlineText: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string };
  };
}

export interface Skill {
  number: string;
  title: string;
  description: string;
}

export interface Trait {
  title: string;
  description: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Judul kelompok di galeri detail, mis. "Tampilan aplikasi" */
  group?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  tech: string[];
  /** Label kecil di kartu, mis. "Learning Project" */
  badge?: string;
  repo?: string;
  demo?: string;
  link?: string;
  linkLabel?: string;
  /** Catatan penting yang harus tampil di halaman detail */
  note?: string;
  /** Gambar pertama dipakai sebagai cover. Kosong = tampilkan placeholder */
  images: ProjectImage[];
}

export type AwardGroup = "sertifikasi" | "kekayaan-intelektual" | "seminar" | "pengabdian";

export interface Award {
  id: string;
  group: AwardGroup;
  title: string;
  issuer?: string;
  /** Teks tanggal/tahun yang ditampilkan */
  date?: string;
  /** Tanpa url = tombol sertifikat tidak ditampilkan */
  url?: string;
  verifyUrl?: string;
  note?: string;
  /** Foto dokumentasi. Kosong = placeholder */
  images: ProjectImage[];
}
