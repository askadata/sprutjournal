import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

type ApprovedProduct = {
  id: string;
  produktnamn: string | null;
  registreringsnummer: string | null;
  anvandningsomraden: string | null;
  verksamma_amnen: string | null;
  funktion_produkttyp: string | null;
  foretag: string | null;
  huvudgrupp: string | null;
  behorighets_klass: string | null;
  objekttyp: string | null;
  produktkod: string | null;
  amnestyp: string | null;
  kandidatamnen: string | null;
  lagriskami: string | null;
  lagriskprodukt: string | null;
  ombud: string | null;
  godkand_tom: string | null;
  godkannandet_upphorde: string | null;
  far_anvandas_tom: string | null;
  created_at: string;
  [key: string]: any;
};

type ApprovedProductsContextType = {
  products: ApprovedProduct[];
  loading: boolean;
  refresh: () => Promise<void>;
};

const ApprovedProductsContext = createContext<ApprovedProductsContextType>({
  products: [],
  loading: false,
  refresh: async () => {},
});

export const useApprovedProducts = () => useContext(ApprovedProductsContext);

export const ApprovedProductsProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [products, setProducts] = useState<ApprovedProduct[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    let allData: ApprovedProduct[] = [];
    let from = 0;
    const pageSize = 1000;

    while (true) {
      const { data, error } = await supabase
        .from("approved_products")
        .select("*")
        .order("produktnamn")
        .range(from, from + pageSize - 1);
      if (error || !data || data.length === 0) break;
      allData = allData.concat(data as ApprovedProduct[]);
      if (data.length < pageSize) break;
      from += pageSize;
    }

    setProducts(allData);
    setLoading(false);
  }, []);

  // Preload when user logs in
  useEffect(() => {
    if (user) {
      fetchAll();
    } else {
      setProducts([]);
    }
  }, [user, fetchAll]);

  return (
    <ApprovedProductsContext.Provider value={{ products, loading, refresh: fetchAll }}>
      {children}
    </ApprovedProductsContext.Provider>
  );
};
