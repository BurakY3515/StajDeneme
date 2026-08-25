// Union Tip ile statüleri sadece bu 3 değer ile sınırlıyoruz
type CihazDurumu = "AKTIF" | "KAPALI" | "ARIZALI";

// Sayaç (Meter) için Interface
export interface Meter {
  id: string;
  amperaj: number;
  status: CihazDurumu; 
  sonOkumaTarihi?: Date; // Opsiyonel alan (?)
}

// Trafo (Transformer) için Interface
export interface Transformer {
  id: string;
  kapasiteKV: number;
  status: CihazDurumu;
  sayaclar: Meter[]; // Jenerik yapı (Meter tipli nesnelerden oluşan dizi)
}