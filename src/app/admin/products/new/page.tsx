import { Container } from "@/components/ui/Container";
import { ProductForm } from "../ProductForm";

export default function NewProductPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-1">
          New Product
        </h1>
        <p className="text-gray-500 font-medium">
          Add a new shoe to your collection.
        </p>
      </div>

      <ProductForm />
    </div>
  );
}
