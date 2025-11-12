import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { ModelCard } from "@/components/ModelCard";
import { supabase } from "@/integrations/supabase/client";

export default function MyPurchases() {
  const { user } = useAuth();
  const [purchases, setPurchases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchMyPurchases();
    }
  }, [user]);

  const fetchMyPurchases = async () => {
    const { data, error } = await supabase
      .from("purchases")
      .select("*, models(*)")
      .eq("user_id", user?.id)
      .order("purchased_at", { ascending: false });

    if (!error && data) {
      setPurchases(data);
    }
    setLoading(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Purchased Models</h1>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : purchases.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground mb-4">You haven't purchased any models yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {purchases.map((purchase) => (
            <ModelCard
              key={purchase.id}
              id={purchase.models.id}
              name={purchase.models.name}
              framework={purchase.models.framework}
              useCase={purchase.models.use_case}
              image={purchase.models.image}
              purchased={purchase.models.purchased}
            />
          ))}
        </div>
      )}
    </div>
  );
}
