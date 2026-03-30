import { useState, type ChangeEvent, type FormEvent } from 'react';
import { api } from '../../api';

const defaultForm = {
  name: '',
  description: '',
  price: '',
  category: 'Dresses',
  stock: '',
};

const categories = ['Dresses', 'Ethnic', 'Casual', 'Party', 'Western', 'Accessories', 'Footwear'];

interface SellerProductFormProps {
  onProductSaved: () => Promise<void> | void;
}

export function SellerProductForm({ onProductSaved }: SellerProductFormProps) {
  const [formData, setFormData] = useState(defaultForm);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []).slice(0, 4);
    setImageFiles(selectedFiles);

    // Create local previews
    const previews = selectedFiles.map((file) => URL.createObjectURL(file));
    setPreviewImages(previews);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess('');

    try {
      let uploadedImageUrls: string[] = [];
      
      if (imageFiles.length > 0) {
        const uploadData = new FormData();
        imageFiles.forEach((file) => uploadData.append('images', file));
        const uploadRes = await api.uploadImage(uploadData);
        // The backend returns { images: ["/uploads/file-xyz.jpg"] }
        // We prepend the base URL so that the frontend can fetch it correctly.
        uploadedImageUrls = uploadRes.images.map((img: string) => `http://localhost:5000${img}`);
      }

      await api.createProduct({
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        images: uploadedImageUrls,
      });

      setFormData(defaultForm);
      setImageFiles([]);
      setPreviewImages([]);
      setSuccess('Product saved to your seller catalog.');
      await onProductSaved();
    } catch (err: any) {
      setError(err.message || 'Failed to save product');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[32px] border border-black/10 bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.06)]"
    >
      <div className="flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl text-black" style={{ fontFamily: 'Playfair Display, serif' }}>
            Add Product
          </h2>
          <p className="mt-1 text-sm text-black/55">
            Images will be uploaded to the server's local storage using Multipart form data.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <input
          required
          value={formData.name}
          onChange={(event) => setFormData({ ...formData, name: event.target.value })}
          className="rounded-2xl border border-black/10 bg-[#FCFBF8] px-4 py-3 text-sm outline-none transition focus:border-[#C9A14A]"
          placeholder="Product name"
        />
        <select
          value={formData.category}
          onChange={(event) => setFormData({ ...formData, category: event.target.value })}
          className="rounded-2xl border border-black/10 bg-[#FCFBF8] px-4 py-3 text-sm outline-none transition focus:border-[#C9A14A]"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <input
          required
          type="number"
          min="0"
          step="0.01"
          value={formData.price}
          onChange={(event) => setFormData({ ...formData, price: event.target.value })}
          className="rounded-2xl border border-black/10 bg-[#FCFBF8] px-4 py-3 text-sm outline-none transition focus:border-[#C9A14A]"
          placeholder="Price"
        />
        <input
          required
          type="number"
          min="0"
          value={formData.stock}
          onChange={(event) => setFormData({ ...formData, stock: event.target.value })}
          className="rounded-2xl border border-black/10 bg-[#FCFBF8] px-4 py-3 text-sm outline-none transition focus:border-[#C9A14A]"
          placeholder="Stock quantity"
        />
      </div>

      <textarea
        required
        value={formData.description}
        onChange={(event) => setFormData({ ...formData, description: event.target.value })}
        className="mt-4 min-h-32 w-full rounded-2xl border border-black/10 bg-[#FCFBF8] px-4 py-3 text-sm outline-none transition focus:border-[#C9A14A]"
        placeholder="Description"
      />

      <label className="mt-4 block rounded-2xl border border-dashed border-black/15 bg-[#FCFBF8] px-4 py-5 text-sm text-black/65">
        <span className="block font-medium text-black">Upload product images</span>
        <span className="mt-1 block text-xs uppercase tracking-[0.25em] text-black/40">
          Up to 4 images with preview
        </span>
        <input type="file" accept="image/*" multiple className="mt-4 block" onChange={handleFiles} />
      </label>

      {previewImages.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {previewImages.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Preview ${index + 1}`}
              className="aspect-square w-full rounded-2xl object-cover"
            />
          ))}
        </div>
      )}

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      {success && <p className="mt-4 text-sm text-emerald-700">{success}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 rounded-full bg-black px-6 py-3 text-xs uppercase tracking-[0.3em] text-white transition hover:bg-black/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? 'Saving...' : 'Save Product'}
      </button>
    </form>
  );
}
