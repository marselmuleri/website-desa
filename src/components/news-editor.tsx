"use client";
/* eslint-disable @next/next/no-img-element -- Foto dapat berupa unggahan data URL atau URL eksternal dari admin. */

import { ChangeEvent, type Dispatch, type SetStateAction } from "react";
import {
  type ContentBlock,
  type VillageNewsArticle,
} from "@/lib/village-news";

const MAX_IMAGE_SIZE = 10_000_000;
const MAX_IMAGE_DIMENSION = 1600;
const JPEG_QUALITY = 0.8;

function readImageAsDataURL(
  file: File,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function compressImage(file: File): Promise<string> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, {
      imageOrientation: "from-image",
    });
  } catch {
    return readImageAsDataURL(file);
  }

  const scale = Math.min(1, MAX_IMAGE_DIMENSION / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    return readImageAsDataURL(file);
  }

  if (file.type === "image/png") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const compressed = canvas.toDataURL("image/jpeg", JPEG_QUALITY);
  if (scale === 1 && compressed.length > file.size) {
    return readImageAsDataURL(file);
  }
  return compressed;
}

function ContentBlockEditor({
  block,
  index,
  onChange,
  onRemove,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
}: {
  block: ContentBlock;
  index: number;
  onChange: (index: number, block: ContentBlock) => void;
  onRemove: (index: number) => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
  isFirst: boolean;
  isLast: boolean;
}) {
  const handleImageFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || block.type !== "image") return;
    if (!file.type.startsWith("image/")) return;
    if (file.size > MAX_IMAGE_SIZE) {
      alert("Ukuran foto maksimal 10 MB.");
      return;
    }
    try {
      const src = await compressImage(file);
      onChange(index, { ...block, src });
    } catch {
      alert("Gagal memproses foto. Coba file lain.");
    }
  };

  if (block.type === "text") {
    return (
      <div className="rounded-xl border border-[#dcd3bc] bg-[#faf6ed] p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-[.14em] text-[#4a5e2a]">
            Paragraf
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              disabled={isFirst}
              onClick={() => onMoveUp(index)}
              className="rounded-lg px-2 py-1 text-xs font-bold text-[#6b715c] transition hover:bg-[#e8dcc8] disabled:opacity-30"
            >
              ▲
            </button>
            <button
              type="button"
              disabled={isLast}
              onClick={() => onMoveDown(index)}
              className="rounded-lg px-2 py-1 text-xs font-bold text-[#6b715c] transition hover:bg-[#e8dcc8] disabled:opacity-30"
            >
              ▼
            </button>
            <button
              type="button"
              onClick={() => onRemove(index)}
              className="rounded-lg px-2 py-1 text-xs font-bold text-red-700 transition hover:bg-red-100"
            >
              Hapus
            </button>
          </div>
        </div>
        <label className="block text-sm font-bold text-[#2b301f]">
          Perataan teks
          <div className="mt-2 flex flex-wrap gap-2">
            {(
              [
                { value: undefined, label: "Kiri" },
                { value: "center", label: "Tengah" },
                { value: "right", label: "Kanan" },
                { value: "justify", label: "Rata" },
              ] as const
            ).map((option) => {
              const selected = block.align === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() =>
                    onChange(index, {
                      ...block,
                      align: option.value,
                    })
                  }
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                    selected
                      ? "border-[#4a5e2a] bg-[#4a5e2a] text-white"
                      : "border-dashed border-[#a6b685] text-[#4a5e2a] hover:bg-[#eef4e2]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </label>
        <textarea
          rows={4}
          value={block.text}
          onChange={(e) =>
            onChange(index, { ...block, text: e.target.value })
          }
          className="w-full rounded-xl border border-[#dcd3bc] p-3 text-sm leading-6"
          placeholder="Tulis paragraf..."
        />
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#dcd3bc] bg-[#faf6ed] p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-[.14em] text-[#4a5e2a]">
          Gambar
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => onMoveUp(index)}
            className="rounded-lg px-2 py-1 text-xs font-bold text-[#6b715c] transition hover:bg-[#e8dcc8] disabled:opacity-30"
          >
            ▲
          </button>
          <button
            type="button"
            disabled={isLast}
            onClick={() => onMoveDown(index)}
            className="rounded-lg px-2 py-1 text-xs font-bold text-[#6b715c] transition hover:bg-[#e8dcc8] disabled:opacity-30"
          >
            ▼
          </button>
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="rounded-lg px-2 py-1 text-xs font-bold text-red-700 transition hover:bg-red-100"
          >
            Hapus
          </button>
        </div>
      </div>
      <div className="space-y-3">
        <label className="block text-sm font-bold text-[#2b301f]">
          Unggah gambar
          <input
            type="file"
            accept="image/*"
            onChange={handleImageFile}
            className="mt-1 block w-full text-sm text-[#6b715c] file:mr-3 file:rounded-lg file:border-0 file:bg-[#e8dcc8] file:px-3 file:py-1.5 file:text-sm file:font-bold file:text-[#4a5e2a]"
          />
        </label>
        <label className="block text-sm font-bold text-[#2b301f]">
          atau URL gambar
          <input
            value={block.src.startsWith("data:") ? "" : block.src}
            placeholder="https://..."
            onChange={(e) => onChange(index, { ...block, src: e.target.value })}
            className="mt-1 w-full rounded-xl border border-[#dcd3bc] p-3 text-sm"
          />
        </label>
        <label className="block text-sm font-bold text-[#2b301f]">
          Teks alternatif (alt)
          <input
            value={block.alt}
            onChange={(e) => onChange(index, { ...block, alt: e.target.value })}
            className="mt-1 w-full rounded-xl border border-[#dcd3bc] p-3 text-sm"
          />
        </label>
        <label className="block text-sm font-bold text-[#2b301f]">
          Ukuran tampilan
          <div className="mt-2 flex flex-wrap gap-2">
            {(
              [
                { value: undefined, label: "Otomatis" },
                { value: "wide", label: "Lebar (16:9)" },
                { value: "tall", label: "Potret (3:4)" },
              ] as const
            ).map((option) => {
              const selected = block.size === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() =>
                    onChange(index, {
                      ...block,
                      size: option.value,
                    })
                  }
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                    selected
                      ? "border-[#4a5e2a] bg-[#4a5e2a] text-white"
                      : "border-dashed border-[#a6b685] text-[#4a5e2a] hover:bg-[#eef4e2]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </label>
        {block.src && (
          <img
            src={block.src}
            alt={block.alt}
            className="h-40 w-full rounded-xl object-cover"
          />
        )}
      </div>
    </div>
  );
}

function AddBlockButtons({
  index,
  onAddText,
  onAddImage,
}: {
  index: number;
  onAddText: (index: number) => void;
  onAddImage: (index: number) => void;
}) {
  return (
    <div className="flex gap-2">
      <button
        type="button"
        onClick={() => onAddText(index)}
        className="rounded-lg border border-dashed border-[#a6b685] px-3 py-1.5 text-xs font-bold text-[#4a5e2a] transition hover:bg-[#eef4e2]"
      >
        + Paragraf
      </button>
      <button
        type="button"
        onClick={() => onAddImage(index)}
        className="rounded-lg border border-dashed border-[#a6b685] px-3 py-1.5 text-xs font-bold text-[#4a5e2a] transition hover:bg-[#eef4e2]"
      >
        + Gambar
      </button>
    </div>
  );
}

export function NewsEditor({
  draft,
  setDraft,
  onSave,
  onCancel,
}: {
  draft: VillageNewsArticle;
  setDraft: Dispatch<SetStateAction<VillageNewsArticle | null>>;
  onSave: () => void;
  onCancel: () => void;
}) {
  const update = (updated: Partial<VillageNewsArticle>) =>
    setDraft((current) => (current ? { ...current, ...updated } : current));

  const handleThumbnailFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    if (file.size > MAX_IMAGE_SIZE) {
      alert("Ukuran foto maksimal 10 MB agar penyimpanan browser tetap aman.");
      return;
    }
    try {
      const src = await compressImage(file);
      update({ imageUrl: src });
    } catch {
      alert("Gagal memproses foto. Coba file lain.");
    }
  };

  const handleBlockChange = (index: number, block: ContentBlock) => {
    setDraft((current) => {
      if (!current) return current;
      const content = [...current.content];
      content[index] = block;
      return { ...current, content };
    });
  };

  const addTextBlock = (afterIndex: number) => {
    setDraft((current) => {
      if (!current) return current;
      const content = [...current.content];
      content.splice(afterIndex, 0, { type: "text", text: "" });
      return { ...current, content };
    });
  };

  const addImageBlock = (afterIndex: number) => {
    setDraft((current) => {
      if (!current) return current;
      const content = [...current.content];
      content.splice(afterIndex, 0, {
        type: "image",
        src: "",
        alt: "",
      });
      return { ...current, content };
    });
  };

  const removeBlock = (index: number) => {
    setDraft((current) => {
      if (!current) return current;
      const content = current.content.filter((_, i) => i !== index);
      return content.length === 0
        ? { ...current, content: [{ type: "text", text: "" }] }
        : { ...current, content };
    });
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    setDraft((current) => {
      if (!current) return current;
      const target = index + direction;
      if (target < 0 || target >= current.content.length) return current;
      const content = [...current.content];
      [content[index], content[target]] = [content[target], content[index]];
      return { ...current, content };
    });
  };

  return (
    <section className="rounded-[24px] border border-[#dcd3bc] bg-white p-6 shadow-[0_10px_30px_rgba(74,94,42,.08)]">
      <p className="text-xs font-bold uppercase tracking-[.18em] text-[#4a5e2a]">
        Kelola Berita
      </p>
      <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold">
        {draft.slug ? "Edit Artikel" : "Tambah Artikel"}
      </h2>

      {/* Metadata */}
      <div className="mt-6 grid gap-4 [&_input]:mt-2 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#dcd3bc] [&_input]:p-3 [&_textarea]:mt-2 [&_textarea]:w-full [&_textarea]:rounded-xl [&_textarea]:border [&_textarea]:border-[#dcd3bc] [&_textarea]:p-3 md:grid-cols-2">
        <label className="text-sm font-bold">
          Judul
          <input
            value={draft.title}
            onChange={(e) => update({ title: e.target.value })}
          />
        </label>
        <label className="text-sm font-bold">
          Kategori
          <input
            value={draft.category}
            onChange={(e) => update({ category: e.target.value })}
          />
        </label>
        <label className="text-sm font-bold">
          Tanggal
          <input
            type="date"
            value={draft.date}
            onChange={(e) => update({ date: e.target.value })}
          />
        </label>
        <label className="text-sm font-bold">
          Penulis
          <input
            value={draft.author}
            onChange={(e) => update({ author: e.target.value })}
          />
        </label>
        <label className="text-sm font-bold md:col-span-2">
          Ringkasan
          <textarea
            rows={3}
            value={draft.excerpt}
            onChange={(e) => update({ excerpt: e.target.value })}
          />
        </label>
      </div>

      {/* Thumbnail */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="text-sm font-bold">
          Unggah foto sampul
          <input
            type="file"
            accept="image/*"
            onChange={handleThumbnailFile}
            className="mt-1 block w-full text-sm text-[#6b715c] file:mr-3 file:rounded-lg file:border-0 file:bg-[#e8dcc8] file:px-3 file:py-1.5 file:text-sm file:font-bold file:text-[#4a5e2a]"
          />
        </label>
        <label className="text-sm font-bold">
          atau URL foto sampul
          <input
            value={draft.imageUrl.startsWith("data:") ? "" : draft.imageUrl}
            placeholder="https://..."
            onChange={(e) => update({ imageUrl: e.target.value })}
            className="mt-1 w-full rounded-xl border border-[#dcd3bc] p-3 text-sm"
          />
        </label>
        <label className="text-sm font-bold md:col-span-2">
          Keterangan foto sampul
          <input
            value={draft.imageAlt}
            onChange={(e) => update({ imageAlt: e.target.value })}
            className="mt-1 w-full rounded-xl border border-[#dcd3bc] p-3 text-sm"
          />
        </label>
      </div>
      <img
        src={draft.imageUrl}
        alt="Pratinjau foto sampul"
        className="mt-4 h-48 w-full rounded-xl object-cover"
      />

      {/* Content blocks */}
      <div className="mt-8">
        <p className="text-sm font-bold text-[#2b301f]">Konten artikel</p>
        <p className="text-xs text-[#6b715c]">
          Susun paragraf dan gambar sesuai urutan yang diinginkan.
        </p>

        <div className="mt-4 space-y-4">
          <AddBlockButtons index={0} onAddText={addTextBlock} onAddImage={addImageBlock} />

          {draft.content.map((block, i) => (
            <div key={`${i}-${block.type}`}>
              <ContentBlockEditor
                block={block}
                index={i}
                onChange={handleBlockChange}
                onRemove={removeBlock}
                onMoveUp={(idx) => moveBlock(idx, -1)}
                onMoveDown={(idx) => moveBlock(idx, 1)}
                isFirst={i === 0}
                isLast={i === draft.content.length - 1}
              />
              <div className="mt-4">
                <AddBlockButtons index={i + 1} onAddText={addTextBlock} onAddImage={addImageBlock} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={onSave}
          className="rounded-xl bg-[#4a5e2a] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#38471f]"
        >
          Simpan Artikel
        </button>
        <button
          onClick={onCancel}
          className="rounded-xl border border-[#4a5e2a] px-4 py-3 text-sm font-bold text-[#4a5e2a] transition hover:bg-[#f4e9d7]"
        >
          Batal
        </button>
      </div>
    </section>
  );
}
