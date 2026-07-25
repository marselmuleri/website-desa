"use client";

import { useAppState } from "@/components/app-provider";
import { useState, type ReactNode } from "react";

export function ProfilePage() {
  const { isAdmin, profile, updateProfile } = useAppState();
  const [draft, setDraft] = useState(profile);
  

  const [visionText, setVisionText] = useState("");
  const [missionText, setMissionText] = useState("");

  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("");

  const handleStartEdit = () => {
    setDraft(profile);
    // Ubah array dari profile menjadi string dengan pemisah enter saat mulai edit
    setVisionText(profile.visionPoints?.join('\n') || "");
    setMissionText(profile.missionPoints?.join('\n') || "");
    setEditing(true);
  };

  const save = () => {
    // Ubah kembali string dari textarea menjadi array sebelum disimpan
    const updatedData = {
      ...draft,
      visionPoints: visionText.split('\n').filter(p => p.trim() !== ''),
      missionPoints: missionText.split('\n').filter(p => p.trim() !== ''),
    };

    updateProfile(updatedData);
    setEditing(false);
    setNotice("Profil desa berhasil disimpan.");
    setTimeout(() => setNotice(""), 3000);
  };

  const perangkatDesa = [
    { title: "Sekretaris Desa", name: "Ali Mukti", phone: "0812-2345-6789" },
    { title: "Kaur Keuangan", name: "Suntari", phone: "0821-3456-7890" },
    { title: "Kaur Pemerintahan", name: "Saiful Anwar", phone: "0813-4567-8901" },
    { title: "Kaur Umum", name: "Nor Kholis", phone: "0822-5678-9012" },
    { title: "Kaur Kesejahteraan Rakyat", name: "Fathur Rohman", phone: "0815-6789-0123" },
    { title: "Kaur Pembangunan", name: "Sulhadi", phone: "0823-7890-1234" },
    { title: "Kaur Pemberdayaan Masyarakat", name: "Moh. Wahyudi", phone: "0816-8901-2345" },
  ];

  const currentVisionPoints = profile.visionPoints || [];
  const currentMissionPoints = profile.missionPoints || [];

  return (
    <div className="w-full relative pb-10">
      
      {/* Tombol Edit  */}
      {isAdmin && !editing && (
        <button 
          onClick={handleStartEdit}
          className="fixed bottom-8 right-8 z-50 flex items-center gap-2 rounded-xl bg-[#4a5e2a] px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(74,94,42,.2)] hover:bg-[#38471f] transition-all"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
          Edit Profil
        </button>
      )}

      {/* Notifikasi */}
      {notice && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-[#c8d6aa] border border-[#a6b685] px-6 py-3 text-sm font-bold text-[#2b301f] shadow-lg flex items-center gap-2">
          <svg className="w-5 h-5 text-[#4a5e2a]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
          {notice}
        </div>
      )}

      {editing ? (
        /* STATE: FORM EDIT  */
        <div className="max-w-4xl mx-auto pt-6">
          <div className="rounded-[24px] border border-[#dcd3bc] bg-white p-6 shadow-[0_10px_30px_rgba(74,94,42,.08)]">
            <div className="flex items-center gap-3 mb-6">
               <div>
                 <p className="text-xs font-bold uppercase tracking-[.2em] text-[#4a5e2a]">Kelola Konten</p>
                 <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold text-[#2b301f]">Edit Profil Desa</h2>
               </div>
            </div>
            
            <div className="space-y-4">
              <Field label="Nama Desa">
                <input value={draft.name} onChange={e => setDraft({...draft, name: e.target.value})} />
              </Field>
              <Field label="Deskripsi Singkat (Tentang Desa)">
                <textarea rows={4} value={draft.description} onChange={e => setDraft({...draft, description: e.target.value})} />
              </Field>
              <Field label="Paragraf Pengantar Visi & Misi">
                <textarea rows={4} value={draft.visionMission} onChange={e => setDraft({...draft, visionMission: e.target.value})} />
              </Field>
              
               
              <Field label="Poin Visi (Setiap baris baru / Enter akan menjadi poin nomor terpisah)">
                <textarea 
                  rows={6} 
                  value={visionText} 
                  onChange={e => setVisionText(e.target.value)} 
                />
              </Field>

              {/* Textarea Poin Misi menggunakan state string terpisah agar tombol Enter berfungsi */}
              <Field label="Poin Misi (Setiap baris baru / Enter akan menjadi poin nomor terpisah)">
                <textarea 
                  rows={6} 
                  value={missionText} 
                  onChange={e => setMissionText(e.target.value)} 
                />
              </Field>
              
              <div className="bg-[#f4e9d7] border border-[#dcd3bc] p-4 rounded-xl text-sm leading-6 text-[#6b715c] mt-4">
                <strong>Info:</strong> Struktur Organisasi menggunakan layout statis agar desain tetap rapi.
              </div>

              <div className="flex gap-2 pt-4">
                <button onClick={save} className="rounded-xl bg-[#4a5e2a] px-4 py-3 text-sm font-bold text-white hover:bg-[#38471f] transition-colors">Simpan</button>
                <button onClick={() => setEditing(false)} className="rounded-xl border border-[#4a5e2a] px-4 py-3 text-sm font-bold text-[#4a5e2a] hover:bg-gray-50 transition-colors">Batal</button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /*  TAMPILAN HALAMAN UTAMA  */
        <div className="w-full space-y-8">
          
          {/* 1. HERO SECTION / TENTANG DESA */}
          <section className="relative w-full bg-[#f4e9d7] rounded-[24px] overflow-hidden flex flex-col md:flex-row shadow-[0_10px_30px_rgba(74,94,42,.05)] border border-[#dcd3bc]">
            <div className="w-full md:w-[55%] lg:w-[60%] p-6 lg:p-8 flex flex-col justify-center relative z-10">
              <h1 className="mt-3 font-[family-name:var(--font-heading)] text-4xl lg:text-5xl font-bold text-[#2b301f] leading-tight mb-4">
                Selamat Datang di<br/>Website {profile.name}!
              </h1>
              <div className="mt-4 text-lg leading-8 text-[#6b715c] space-y-4">
                <p>{profile.description}</p>
                <p>
                  Melalui platform ini, masyarakat dapat mengakses informasi mengenai profil desa, pemerintahan, serta berbagai layanan dan data desa sebagai wujud keterbukaan informasi publik dan peningkatan kualitas pelayanan kepada masyarakat.
                </p>
              </div>
            </div>

            <div className="w-full md:w-[45%] lg:w-[40%] relative min-h-[300px] md:min-h-full">
              <div className="hidden md:block absolute top-0 left-[-2px] bottom-0 w-24 bg-[#f4e9d7] [clip-path:polygon(0_0,100%_0,0_100%)] z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1599940824399-b87987ceb72a?q=80&w=1600&auto=format&fit=crop" 
                alt="Kantor Desa Sambilawang" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </section>

          {/* 2. STRUKTUR ORGANISASI */}
          <section className="bg-white border border-[#dcd3bc] rounded-[24px] p-6 lg:p-8 shadow-[0_10px_30px_rgba(74,94,42,.08)]">
            <div className="mb-8">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#2b301f] mb-2">Struktur Organisasi Pemerintah Desa</h2>
              <p className="mt-3 text-lg leading-7 text-[#6b715c] max-w-3xl">
                Pemerintah Desa {profile.name} dipimpin oleh Kepala Desa beserta perangkat desa yang bekerja sama memberikan pelayanan terbaik kepada masyarakat.
              </p>
            </div>

            <div className="w-full overflow-x-auto pb-4">
              <div className="min-w-[900px] flex flex-col items-center">
                
                {/* Kepala Desa */}
                <div className="text-center w-full flex flex-col items-center z-10 relative mb-2">
                   <div className="w-14 h-14 mx-auto bg-[#f4e9d7] rounded-full flex items-center justify-center mb-3 border border-[#dcd3bc]">
                     <svg className="w-7 h-7 text-[#4a5e2a]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path></svg>
                   </div>
                   <div className="min-h-[36px] flex items-center justify-center mb-1">
                     <p className="font-bold text-sm uppercase text-[#2b301f] leading-tight">Kepala Desa</p>
                   </div>
                   <p className="font-semibold text-base text-[#4a5e2a] truncate w-full">Mustain</p>
                   <p className="text-sm text-[#6b715c] mt-1 flex items-center justify-center gap-1.5">
                     <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.438a1 1 0 01-.328.834l-1.97 1.97a10.02 10.02 0 005.34 5.34l1.97-1.97a1 1 0 01.834-.328l4.438.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                     0852-1234-5678
                   </p>
                </div>

                {/* Garis Vertikal Utama */}
                <div className="w-px h-8 bg-[#dcd3bc]"></div>

                {/* Wrapper Cabang */}
                <div className="relative w-full px-[6%]">
                  <div className="absolute top-0 left-[6%] right-[6%] h-px bg-[#dcd3bc]"></div>
                  
                  <div className="flex justify-between w-full">
                    {perangkatDesa.map((pd, index) => (
                      <div key={index} className="flex flex-col items-center flex-1">
                        <div className="w-px h-8 bg-[#dcd3bc]"></div>
                        <div className="text-center w-full px-1 flex flex-col items-center">
                          <div className="w-12 h-12 mx-auto bg-[#f4e9d7] rounded-full flex items-center justify-center mb-3 border border-[#dcd3bc]">
                            <svg className="w-6 h-6 text-[#4a5e2a]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path></svg>
                          </div>
                          <div className="min-h-[36px] flex items-center justify-center mb-1">
                            <p className="font-bold text-[11px] uppercase text-[#2b301f] leading-tight">{pd.title}</p>
                          </div>
                          <p className="font-semibold text-sm text-[#4a5e2a] truncate w-full">{pd.name}</p>
                          <p className="text-xs text-[#6b715c] mt-1 flex items-center justify-center gap-1.5">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.438a1 1 0 01-.328.834l-1.97 1.97a10.02 10.02 0 005.34 5.34l1.97-1.97a1 1 0 01.834-.328l4.438.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                            {pd.phone}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-[#f4e9d7] border border-[#dcd3bc] rounded-[24px] p-6">
              <p className="leading-7 text-[#2b301f]">
                <span className="font-bold text-[#4a5e2a]">Catatan: </span>
                Seluruh perangkat desa memiliki peran strategis dalam penyelenggaraan pemerintahan, pembangunan, pelayanan publik, dan pemberdayaan masyarakat guna menciptakan Desa {profile.name} yang maju dan sejahtera.
              </p>
            </div>
          </section>

          {/* 3. VISI & MISI DESA */}
          <section className="bg-white border border-[#dcd3bc] rounded-[24px] p-6 lg:p-8 shadow-[0_10px_30px_rgba(74,94,42,.08)] relative overflow-hidden">
            <div className="mb-8">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#2b301f]">Visi & Misi Desa</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
              
              {/* --- Kiri: Visi --- */}
              <div>
                <p className="text-xl font-bold text-[#4a5e2a] mb-4">Visi Desa</p>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#2b301f] leading-snug italic mb-4">
                  Mewujudkan Perubahan dan Pembaruan Menuju Desa Sambilawang yang Lebih Baik.
                </h3>
                
                <div className="mt-3 whitespace-pre-line leading-7 text-[#2b301f] space-y-4">
                  <p>{profile.visionMission}</p>

                  <p className="font-bold text-[#4a5e2a] mt-6">
                    Dalam mewujudkan visi tersebut, Desa Sambilawang berkomitmen untuk:
                  </p>

                  <ul className="space-y-4 mt-3">
                    {currentVisionPoints.map((item: string, idx: number) => (
                      <li key={idx} className="flex gap-3 items-start">
                        <span className="w-6 h-6 rounded-full bg-[#f4e9d7] text-[#4a5e2a] flex items-center justify-center shrink-0 text-xs font-bold mt-1 border border-[#dcd3bc]">
                          {idx + 1}
                        </span>
                        <span className="leading-7">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* --- Kanan: Misi --- */}
              <div>
                <p className="text-xl font-bold text-[#4a5e2a] mb-4">Misi Desa</p>
                <div className="mt-3 whitespace-pre-line leading-7 text-[#2b301f]">
                  <p className="mb-6">
                    Untuk mewujudkan visi tersebut, Pemerintah Desa Sambilawang berkomitmen untuk:
                  </p>

                  <ul className="space-y-4">
                    {currentMissionPoints.map((item: string, idx: number) => (
                      <li key={idx} className="flex gap-4 items-start bg-[#f4e9d7] p-6 rounded-[24px] border border-[#dcd3bc]">
                        <span className="w-8 h-8 rounded-full bg-[#4a5e2a] text-white flex items-center justify-center shrink-0 text-sm font-bold">
                          {idx + 1}
                        </span>
                        <span className="leading-7 font-medium text-[#2b301f]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </section>

        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-bold text-[#2b301f]">
      {label}
      <span className="mt-2 block [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#dcd3bc] [&_input]:bg-[#fdfbf6] [&_input]:p-3 [&_textarea]:w-full [&_textarea]:rounded-xl [&_textarea]:border [&_textarea]:border-[#dcd3bc] [&_textarea]:bg-[#fdfbf6] [&_textarea]:p-3">
        {children}
      </span>
    </label>
  );
}