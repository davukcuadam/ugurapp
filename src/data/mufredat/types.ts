export type SualTip = 'bosluq' | 'secim' | 'cutleme' | 'siralama' | 'qisa';

export interface Sual {
  id: string;
  tip: SualTip;
  sual: string;
  variantlar?: string[];
  cavab: number | string | string[]; // index or exact
  izah?: string;
  çətinlik: 1 | 2 | 3;
}

export interface Hissə {
  id: string;
  ad: string;
  izah: string;
  nümunə?: [string, string][];
  suallar: Sual[];
}

export interface Fəsil {
  id: string;
  ad: string;
  sıra: number;
  hissələr: Hissə[];
  imtahan: {
    sualSayı: number;
    keçməHəddi: number;
    dəqiqə: number;
  };
  hazir?: boolean; // false = məzmun hələ yoxdur
  gen?: () => Sual; // kodla sual istehsalı (riyaziyyat)
}

export interface MüfredatFənn {
  kod: 'AZ' | 'RİY' | 'İNG';
  ad: string;
  sinif: number;
  fəsillər: Fəsil[];
}
