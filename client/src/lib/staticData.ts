import { type ArProduct, type ArFilter, type LabelScan, type Contact } from "@shared/schema";
import arProductsData from "@/data/ar-products.json";
import arFiltersData from "@/data/ar-filters.json";
import labelScansData from "@/data/label-scans.json";
import contactsData from "@/data/contacts.json";

// Transform raw JSON data to proper types with Date objects
export const staticArProducts: ArProduct[] = arProductsData.map(product => ({
  ...product,
  createdAt: new Date(product.createdAt),
  description: product.description || null,
  thumbnailUrl: product.thumbnailUrl || null,
  scale: product.scale || null,
  category: product.category || null,
  isActive: product.isActive ?? true
}));

export const staticArFilters: ArFilter[] = arFiltersData.map(filter => ({
  ...filter,
  createdAt: new Date(filter.createdAt),
  description: filter.description || null,
  thumbnailUrl: filter.thumbnailUrl || null,
  brandName: filter.brandName || null,
  usageCount: filter.usageCount || null
}));

export const staticLabelScans: LabelScan[] = labelScansData.map(scan => ({
  ...scan,
  scannedAt: new Date(scan.scannedAt),
  description: scan.description || null,
  productId: scan.productId || null,
  imageUrl: scan.imageUrl || null
}));

export const staticContacts: Contact[] = contactsData.map((contact: any) => ({
  ...contact,
  createdAt: new Date(contact.createdAt)
}));

// Static data retrieval functions that mimic API calls
export const getStaticArProducts = (): Promise<ArProduct[]> => {
  return Promise.resolve(staticArProducts.filter(p => p.isActive));
};

export const getStaticArProduct = (id: string): Promise<ArProduct | null> => {
  const product = staticArProducts.find(p => p.id === id) || null;
  return Promise.resolve(product);
};

export const getStaticArFilters = (): Promise<ArFilter[]> => {
  return Promise.resolve(staticArFilters.filter(f => f.isActive));
};

export const getStaticArFilter = (id: string): Promise<ArFilter | null> => {
  const filter = staticArFilters.find(f => f.id === id) || null;
  return Promise.resolve(filter);
};

export const getStaticLabelScans = (): Promise<LabelScan[]> => {
  return Promise.resolve(staticLabelScans.sort(
    (a, b) => new Date(b.scannedAt).getTime() - new Date(a.scannedAt).getTime()
  ));
};

export const getStaticLabelScan = (qrCode: string): Promise<LabelScan | null> => {
  const scan = staticLabelScans.find(s => s.qrCode === qrCode) || null;
  return Promise.resolve(scan);
};

export const getStaticContacts = (): Promise<Contact[]> => {
  return Promise.resolve(staticContacts.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ));
};