import React, { useState, useEffect, useRef } from "react";

import { API_URL } from "../../../constants/api";

const EMPTY_FORM = { title: "", description: "" };

const ProjectPanel = () => {
  // State untuk Teks & Statistik
  const [texts, setTexts] = useState({
    project_paragraph: "",
    project_stat_country: "",
    project_stat_type: "",
    project_stat_total: "",
  });

  // State untuk Data Project Gallery
  const [projects, setProjects] = useState([]);

  // State untuk Form Project (dipakai untuk tambah DAN edit)
  const [form, setForm] = useState(EMPTY_FORM);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [editingId, setEditingId] = useState(null); // null = mode tambah
  const [isSaving, setIsSaving] = useState(false);

  const fileInputRef = useRef(null);
  const formRef = useRef(null);

  const isEditing = editingId !== null;
  const editingProject = projects.find((p) => p.id === editingId);

  // Ambil Data dari API
  const fetchData = async () => {
    try {
      // Fetch Teks & Statistik
      const resTexts = await fetch(`${API_URL}/api/home-contents`);
      const dataTexts = await resTexts.json();
      if (dataTexts.success) {
        const textObj = {};
        dataTexts.data.forEach((item) => {
          if (item.content_type.startsWith("project_")) {
            textObj[item.content_type] = item.text_value;
          }
        });
        setTexts((prev) => ({ ...prev, ...textObj }));
      }

      // Fetch Projects Gallery
      const resProj = await fetch(`${API_URL}/api/projects`);
      const dataProj = await resProj.json();
      if (dataProj.success) setProjects(dataProj.data);
    } catch (error) {
      console.error("Gagal fetch data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Preview foto yang baru dipilih
  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedFile]);

  // Update Teks / Statistik
  const handleUpdateText = async (e, type) => {
    e.preventDefault();
    const data = new FormData();
    data.append("content_type", type);
    data.append("text_value", texts[type]);

    const res = await fetch(`${API_URL}/api/home-contents/update`, {
      method: "POST",
      body: data,
    });
    const result = await res.json();
    if (result.success) alert("Data berhasil diperbarui!");
  };

  // Handle Input Change Teks
  const handleTextChange = (e, type) => {
    setTexts({ ...texts, [type]: e.target.value });
  };

  // Kosongkan form & kembali ke mode tambah
  const resetForm = () => {
    setForm(EMPTY_FORM);
    setSelectedFile(null);
    setEditingId(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Masuk ke mode edit: isi form dengan data project yang dipilih
  const handleStartEdit = (proj) => {
    setEditingId(proj.id);
    setForm({ title: proj.title || "", description: proj.description || "" });
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Simpan: tambah baru (POST) atau perbarui (PUT)
  const handleSubmitProject = async (e) => {
    e.preventDefault();

    if (!isEditing && !selectedFile) {
      return alert("Pilih gambar terlebih dahulu!");
    }

    const data = new FormData();
    if (selectedFile) data.append("image", selectedFile); // opsional saat edit
    data.append("title", form.title);
    data.append("description", form.description);

    setIsSaving(true);
    try {
      const res = await fetch(
        isEditing
          ? `${API_URL}/api/projects/${editingId}`
          : `${API_URL}/api/projects`,
        { method: isEditing ? "PUT" : "POST", body: data },
      );
      // Balasan bisa bukan JSON (misal halaman error HTML), jadi di-parse dengan aman
      let result = null;
      try {
        result = await res.json();
      } catch {
        result = null;
      }

      if (result?.success) {
        alert(isEditing ? "Project diperbarui!" : "Project ditambahkan!");
        resetForm();
        fetchData();
      } else {
        const hint =
          res.status === 404
            ? " Endpoint PUT /api/projects/:id belum ada di server. Pastikan server.js terbaru sudah di-deploy dan di-restart."
            : "";
        alert(
          result?.message ||
            `Gagal menyimpan project (status ${res.status}).${hint}`,
        );
      }
    } catch (error) {
      console.error("Gagal menyimpan project:", error);
      alert("Gagal menyimpan project. Periksa koneksi ke server.");
    } finally {
      setIsSaving(false);
    }
  };

  // Hapus Project
  const handleDeleteProject = async (id) => {
    if (!window.confirm("Hapus project ini?")) return;
    const res = await fetch(`${API_URL}/api/projects/${id}`, {
      method: "DELETE",
    });
    const result = await res.json();
    if (result.success) {
      if (id === editingId) resetForm();
      fetchData();
    }
  };

  return (
    <div className="animate-fade-in space-y-10 pb-20">
      <div>
        <h1 className="text-3xl font-serif font-bold text-[#2D1E12] mb-2">
          Our Project Management
        </h1>
        <p className="text-gray-500">
          Sesuaikan paragraf, statistik angka, dan gallery project Voila.
        </p>
      </div>

      {/* 1. EDIT PARAGRAF */}
      <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 border-b pb-2">
          1. Narasi Our Project
        </h2>
        <form
          onSubmit={(e) => handleUpdateText(e, "project_paragraph")}
          className="flex flex-col gap-3"
        >
          <textarea
            rows="4"
            value={texts.project_paragraph || ""}
            onChange={(e) => handleTextChange(e, "project_paragraph")}
            className="w-full border border-gray-300 rounded p-3 focus:border-[#7A5C43] outline-none"
            placeholder="Tuliskan deskripsi Our Project..."
          />
          <button
            type="submit"
            className="bg-[#7A5C43] text-white px-6 py-2 rounded self-start hover:bg-[#2D1E12]"
          >
            Update Paragraf
          </button>
        </form>
      </section>

      {/* 2. EDIT ANGKA STATISTIK */}
      <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 border-b pb-2">
          2. Statistik Angka (Country, Type, Project)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Country */}
          <form
            onSubmit={(e) => handleUpdateText(e, "project_stat_country")}
            className="flex flex-col gap-2"
          >
            <label className="text-sm font-bold text-gray-700">COUNTRY</label>
            <input
              type="number"
              value={texts.project_stat_country || ""}
              onChange={(e) => handleTextChange(e, "project_stat_country")}
              className="border p-2 rounded text-3xl font-bold text-[#7A5C43]"
            />
            <button
              type="submit"
              className="bg-gray-800 text-white px-4 py-2 rounded text-sm mt-2"
            >
              Update
            </button>
          </form>

          {/* Type Mode */}
          <form
            onSubmit={(e) => handleUpdateText(e, "project_stat_type")}
            className="flex flex-col gap-2"
          >
            <label className="text-sm font-bold text-gray-700">TYPE MODE</label>
            <input
              type="number"
              value={texts.project_stat_type || ""}
              onChange={(e) => handleTextChange(e, "project_stat_type")}
              className="border p-2 rounded text-3xl font-bold text-[#7A5C43]"
            />
            <button
              type="submit"
              className="bg-gray-800 text-white px-4 py-2 rounded text-sm mt-2"
            >
              Update
            </button>
          </form>

          {/* Total Project */}
          <form
            onSubmit={(e) => handleUpdateText(e, "project_stat_total")}
            className="flex flex-col gap-2"
          >
            <label className="text-sm font-bold text-gray-700">PROJECT</label>
            <input
              type="number"
              value={texts.project_stat_total || ""}
              onChange={(e) => handleTextChange(e, "project_stat_total")}
              className="border p-2 rounded text-3xl font-bold text-[#7A5C43]"
            />
            <button
              type="submit"
              className="bg-gray-800 text-white px-4 py-2 rounded text-sm mt-2"
            >
              Update
            </button>
          </form>
        </div>
      </section>

      {/* 3. GALLERY PROJECT DENGAN INFORMASI */}
      <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 border-b pb-2">
          3. Gallery & Informasi Project
        </h2>

        {/* Form Tambah / Edit Project */}
        <form
          ref={formRef}
          onSubmit={handleSubmitProject}
          className={`p-4 rounded border mb-8 grid grid-cols-1 md:grid-cols-2 gap-4 scroll-mt-6 ${
            isEditing
              ? "bg-amber-50 border-[#7A5C43] ring-1 ring-[#7A5C43]"
              : "bg-gray-50"
          }`}
        >
          {/* Judul form */}
          <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold text-[#2D1E12]">
              {isEditing
                ? `Edit Project: ${editingProject?.title || ""}`
                : "Tambah Project Baru"}
            </h3>
            {isEditing && (
              <button
                type="button"
                onClick={resetForm}
                className="text-sm text-gray-600 underline hover:text-[#2D1E12]"
              >
                Batal edit
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <label className="text-sm font-medium">Judul Project</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full border p-2 rounded mt-1"
                placeholder="Misal: Villa Bali Interior"
              />
            </div>
            <div>
              <label className="text-sm font-medium">
                Deskripsi / Informasi Project
              </label>
              <textarea
                required
                rows="3"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full border p-2 rounded mt-1"
                placeholder="Informasi yang muncul saat pop-up..."
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 justify-center">
            <label className="text-sm font-medium">
              Foto Project
              {isEditing && (
                <span className="font-normal text-gray-500">
                  {" "}
                  (kosongkan jika tidak ingin mengganti foto)
                </span>
              )}
            </label>

            {/* Preview: foto baru jika dipilih, kalau tidak foto saat ini */}
            {(previewUrl || (isEditing && editingProject)) && (
              <div className="flex items-center gap-3">
                <img
                  src={
                    previewUrl ||
                    `${API_URL}/uploads/${editingProject.image_url}`
                  }
                  alt="Preview"
                  className="w-24 h-24 object-cover rounded border"
                />
                <span className="text-xs text-gray-500">
                  {previewUrl ? "Foto baru (belum disimpan)" : "Foto saat ini"}
                </span>
              </div>
            )}

            <input
              ref={fileInputRef}
              id="project_image"
              type="file"
              accept="image/*"
              onChange={(e) => setSelectedFile(e.target.files[0] || null)}
              className="border bg-white rounded p-2 text-sm"
            />
            <button
              type="submit"
              disabled={isSaving}
              className="bg-[#7A5C43] text-white px-4 py-3 rounded mt-2 hover:bg-[#2D1E12] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSaving
                ? "Menyimpan..."
                : isEditing
                  ? "Simpan Perubahan"
                  : "Upload & Simpan Project"}
            </button>
          </div>
        </form>

        {/* Daftar Project yang Sudah Diupload */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className={`border rounded-lg overflow-hidden relative shadow-sm group ${
                proj.id === editingId ? "ring-2 ring-[#7A5C43]" : ""
              }`}
            >
              <img
                src={`${API_URL}/uploads/${proj.image_url}`}
                className="w-full h-48 object-cover"
                alt={proj.title}
              />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{proj.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-3">
                  {proj.description}
                </p>
              </div>

              {/* Tombol aksi: selalu terlihat di mobile, muncul saat hover di desktop */}
              <div className="absolute top-2 right-2 flex gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={() => handleStartEdit(proj)}
                  className="bg-[#7A5C43] text-white w-8 h-8 rounded-full shadow flex items-center justify-center hover:bg-[#2D1E12]"
                  title="Edit project"
                  aria-label={`Edit ${proj.title}`}
                >
                  ✎
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteProject(proj.id)}
                  className="bg-red-500 text-white w-8 h-8 rounded-full shadow flex items-center justify-center hover:bg-red-600"
                  title="Hapus project"
                  aria-label={`Hapus ${proj.title}`}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProjectPanel;
