import AdminProductForm from "@/components/admin/AdminProductForm";

export default function EditProductPage({ params }: { params: { id: string } }) {
  return <AdminProductForm mode="edit" productId={Number(params.id)} />;
}
