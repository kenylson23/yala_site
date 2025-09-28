import { 
  type User, type InsertUser, 
  type Contact, type InsertContact,
  type ArProduct, type InsertArProduct,
  type LabelScan, type InsertLabelScan,
  type ArFilter, type InsertArFilter
} from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  
  // AR Products
  getArProducts(): Promise<ArProduct[]>;
  getArProduct(id: string): Promise<ArProduct | undefined>;
  createArProduct(product: InsertArProduct): Promise<ArProduct>;
  
  // Label Scans
  getLabelScans(): Promise<LabelScan[]>;
  getLabelScan(qrCode: string): Promise<LabelScan | undefined>;
  createLabelScan(scan: InsertLabelScan): Promise<LabelScan>;
  
  // AR Filters
  getArFilters(): Promise<ArFilter[]>;
  getArFilter(id: string): Promise<ArFilter | undefined>;
  createArFilter(filter: InsertArFilter): Promise<ArFilter>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contacts: Map<string, Contact>;
  private arProducts: Map<string, ArProduct>;
  private labelScans: Map<string, LabelScan>;
  private arFilters: Map<string, ArFilter>;

  constructor() {
    this.users = new Map();
    this.contacts = new Map();
    this.arProducts = new Map();
    this.labelScans = new Map();
    this.arFilters = new Map();
    this.seedInitialData();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact, 
      id, 
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  // AR Products methods
  async getArProducts(): Promise<ArProduct[]> {
    return Array.from(this.arProducts.values()).filter(p => p.isActive);
  }

  async getArProduct(id: string): Promise<ArProduct | undefined> {
    return this.arProducts.get(id);
  }

  async createArProduct(insertProduct: InsertArProduct): Promise<ArProduct> {
    const id = randomUUID();
    const product: ArProduct = { 
      ...insertProduct, 
      id, 
      description: insertProduct.description || null,
      thumbnailUrl: insertProduct.thumbnailUrl || null,
      scale: insertProduct.scale || null,
      category: insertProduct.category || null,
      isActive: insertProduct.isActive ?? true,
      createdAt: new Date() 
    };
    this.arProducts.set(id, product);
    return product;
  }

  // Label Scans methods
  async getLabelScans(): Promise<LabelScan[]> {
    return Array.from(this.labelScans.values()).sort(
      (a, b) => b.scannedAt.getTime() - a.scannedAt.getTime()
    );
  }

  async getLabelScan(qrCode: string): Promise<LabelScan | undefined> {
    return Array.from(this.labelScans.values()).find(scan => scan.qrCode === qrCode);
  }

  async createLabelScan(insertScan: InsertLabelScan): Promise<LabelScan> {
    const id = randomUUID();
    const scan: LabelScan = { 
      ...insertScan, 
      id, 
      description: insertScan.description || null,
      productId: insertScan.productId || null,
      additionalInfo: insertScan.additionalInfo || null,
      imageUrl: insertScan.imageUrl || null,
      isActive: insertScan.isActive ?? true,
      scannedAt: new Date() 
    };
    this.labelScans.set(id, scan);
    return scan;
  }

  // AR Filters methods
  async getArFilters(): Promise<ArFilter[]> {
    return Array.from(this.arFilters.values()).filter(f => f.isActive);
  }

  async getArFilter(id: string): Promise<ArFilter | undefined> {
    return this.arFilters.get(id);
  }

  async createArFilter(insertFilter: InsertArFilter): Promise<ArFilter> {
    const id = randomUUID();
    const filter: ArFilter = { 
      ...insertFilter, 
      id, 
      description: insertFilter.description || null,
      thumbnailUrl: insertFilter.thumbnailUrl || null,
      brandName: insertFilter.brandName || null,
      isActive: insertFilter.isActive ?? true,
      usageCount: insertFilter.usageCount ?? 0,
      createdAt: new Date() 
    };
    this.arFilters.set(id, filter);
    return filter;
  }

  // Seed some initial AR data for demonstration
  private seedInitialData() {
    // Sample AR Products
    const sampleProducts: ArProduct[] = [
      {
        id: randomUUID(),
        name: "Cadeira Moderna",
        description: "Cadeira ergonômica para escritório",
        modelUrl: "/models/chair.glb",
        thumbnailUrl: "/images/chair-thumb.jpg",
        scale: 1.0,
        category: "Móveis",
        isActive: true,
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Mesa de Centro",
        description: "Mesa de centro em vidro temperado",
        modelUrl: "/models/table.glb",
        thumbnailUrl: "/images/table-thumb.jpg",
        scale: 0.8,
        category: "Móveis",
        isActive: true,
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Luminária LED",
        description: "Luminária de mesa com controle de intensidade",
        modelUrl: "/models/lamp.glb",
        thumbnailUrl: "/images/lamp-thumb.jpg",
        scale: 1.2,
        category: "Iluminação",
        isActive: true,
        createdAt: new Date()
      }
    ];

    // Sample AR Filters
    const sampleFilters: ArFilter[] = [
      {
        id: randomUUID(),
        name: "Logo da Marca",
        description: "Aplique o logo da nossa marca nas suas fotos",
        effectType: "brand",
        assetUrl: "/filters/brand-logo.json",
        thumbnailUrl: "/images/logo-filter-thumb.jpg",
        platform: ["web", "instagram", "tiktok"],
        brandName: "Nossa Marca",
        isActive: true,
        usageCount: 0,
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Filtro Dourado",
        description: "Efeito dourado elegante para rostos",
        effectType: "face",
        assetUrl: "/filters/golden-face.json",
        thumbnailUrl: "/images/golden-filter-thumb.jpg",
        platform: ["web", "instagram"],
        brandName: "Nossa Marca",
        isActive: true,
        usageCount: 0,
        createdAt: new Date()
      }
    ];

    // Sample Label Scans
    const sampleScans: LabelScan[] = [
      {
        id: randomUUID(),
        qrCode: "QR123456789",
        productId: sampleProducts[0].id,
        productName: "Cadeira Moderna",
        description: "Informações detalhadas sobre a cadeira moderna",
        additionalInfo: {
          material: "Couro sintético",
          peso: "12kg",
          garantia: "2 anos",
          cores: ["Preto", "Marrom", "Branco"]
        },
        imageUrl: "/images/chair-detail.jpg",
        isActive: true,
        scannedAt: new Date()
      }
    ];

    // Populate the maps
    sampleProducts.forEach(product => this.arProducts.set(product.id, product));
    sampleFilters.forEach(filter => this.arFilters.set(filter.id, filter));
    sampleScans.forEach(scan => this.labelScans.set(scan.id, scan));
  }
}

export const storage = new MemStorage();
