import type { 
  Contact, 
  InsertContact, 
  ArProduct, 
  InsertArProduct, 
  LabelScan, 
  InsertLabelScan, 
  ArFilter, 
  InsertArFilter 
} from "@shared/schema";

export interface IStorage {
  // Contact operations
  insertContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  
  // AR Products operations  
  insertArProduct(product: InsertArProduct): Promise<ArProduct>;
  getArProducts(): Promise<ArProduct[]>;
  getArProductById(id: string): Promise<ArProduct | null>;
  updateArProduct(id: string, product: Partial<InsertArProduct>): Promise<ArProduct | null>;
  deleteArProduct(id: string): Promise<boolean>;
  
  // Label Scans operations
  insertLabelScan(scan: InsertLabelScan): Promise<LabelScan>;
  getLabelScans(): Promise<LabelScan[]>;
  getLabelScanByQrCode(qrCode: string): Promise<LabelScan | null>;
  
  // AR Filters operations
  insertArFilter(filter: InsertArFilter): Promise<ArFilter>;
  getArFilters(): Promise<ArFilter[]>;
  getArFilterById(id: string): Promise<ArFilter | null>;
  updateArFilter(id: string, filter: Partial<InsertArFilter>): Promise<ArFilter | null>;
  deleteArFilter(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private contacts: Contact[] = [];
  private arProducts: ArProduct[] = [];
  private labelScans: LabelScan[] = [];
  private arFilters: ArFilter[] = [];

  private generateId(): string {
    return crypto.randomUUID();
  }

  // Contact operations
  async insertContact(contact: InsertContact): Promise<Contact> {
    const newContact: Contact = {
      id: this.generateId(),
      ...contact,
      createdAt: new Date(),
    };
    this.contacts.push(newContact);
    return newContact;
  }

  async getContacts(): Promise<Contact[]> {
    return this.contacts.slice().sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  // AR Products operations
  async insertArProduct(product: InsertArProduct): Promise<ArProduct> {
    const newProduct: ArProduct = {
      id: this.generateId(),
      scale: 1.0,
      isActive: true,
      ...product,
      description: product.description ?? null,
      thumbnailUrl: product.thumbnailUrl ?? null,
      category: product.category ?? null,
      createdAt: new Date(),
    };
    this.arProducts.push(newProduct);
    return newProduct;
  }

  async getArProducts(): Promise<ArProduct[]> {
    return this.arProducts.filter(p => p.isActive);
  }

  async getArProductById(id: string): Promise<ArProduct | null> {
    return this.arProducts.find(p => p.id === id) || null;
  }

  async updateArProduct(id: string, product: Partial<InsertArProduct>): Promise<ArProduct | null> {
    const index = this.arProducts.findIndex(p => p.id === id);
    if (index === -1) return null;
    
    this.arProducts[index] = { ...this.arProducts[index], ...product };
    return this.arProducts[index];
  }

  async deleteArProduct(id: string): Promise<boolean> {
    const index = this.arProducts.findIndex(p => p.id === id);
    if (index === -1) return false;
    
    this.arProducts.splice(index, 1);
    return true;
  }

  // Label Scans operations
  async insertLabelScan(scan: InsertLabelScan): Promise<LabelScan> {
    const newScan: LabelScan = {
      id: this.generateId(),
      isActive: true,
      ...scan,
      description: scan.description ?? null,
      productId: scan.productId ?? null,
      imageUrl: scan.imageUrl ?? null,
      additionalInfo: scan.additionalInfo ?? null,
      scannedAt: new Date(),
    };
    this.labelScans.push(newScan);
    return newScan;
  }

  async getLabelScans(): Promise<LabelScan[]> {
    return this.labelScans.filter(s => s.isActive).sort((a, b) => b.scannedAt.getTime() - a.scannedAt.getTime());
  }

  async getLabelScanByQrCode(qrCode: string): Promise<LabelScan | null> {
    return this.labelScans.find(s => s.qrCode === qrCode && s.isActive) || null;
  }

  // AR Filters operations
  async insertArFilter(filter: InsertArFilter): Promise<ArFilter> {
    const newFilter: ArFilter = {
      id: this.generateId(),
      isActive: true,
      usageCount: 0,
      ...filter,
      description: filter.description ?? null,
      thumbnailUrl: filter.thumbnailUrl ?? null,
      brandName: filter.brandName ?? null,
      createdAt: new Date(),
    };
    this.arFilters.push(newFilter);
    return newFilter;
  }

  async getArFilters(): Promise<ArFilter[]> {
    return this.arFilters.filter(f => f.isActive).sort((a, b) => (b.usageCount ?? 0) - (a.usageCount ?? 0));
  }

  async getArFilterById(id: string): Promise<ArFilter | null> {
    return this.arFilters.find(f => f.id === id) || null;
  }

  async updateArFilter(id: string, filter: Partial<InsertArFilter>): Promise<ArFilter | null> {
    const index = this.arFilters.findIndex(f => f.id === id);
    if (index === -1) return null;
    
    this.arFilters[index] = { ...this.arFilters[index], ...filter };
    return this.arFilters[index];
  }

  async deleteArFilter(id: string): Promise<boolean> {
    const index = this.arFilters.findIndex(f => f.id === id);
    if (index === -1) return false;
    
    this.arFilters.splice(index, 1);
    return true;
  }
}

export const storage = new MemStorage();