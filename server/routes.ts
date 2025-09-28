import { Router } from "express";
import { storage } from "./storage";
import { 
  insertContactSchema, 
  insertArProductSchema, 
  insertLabelScanSchema, 
  insertArFilterSchema 
} from "@shared/schema";
import { z } from "zod";

const router = Router();

// Contact routes
router.post("/api/contacts", async (req, res) => {
  try {
    const validatedData = insertContactSchema.parse(req.body);
    const contact = await storage.insertContact(validatedData);
    res.status(201).json(contact);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ 
        error: "Dados inválidos", 
        details: error.errors 
      });
    }
    console.error("Error creating contact:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

router.get("/api/contacts", async (req, res) => {
  try {
    const contacts = await storage.getContacts();
    res.json(contacts);
  } catch (error) {
    console.error("Error fetching contacts:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

// AR Products routes
router.post("/api/ar-products", async (req, res) => {
  try {
    const validatedData = insertArProductSchema.parse(req.body);
    const product = await storage.insertArProduct(validatedData);
    res.status(201).json(product);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ 
        error: "Dados inválidos", 
        details: error.errors 
      });
    }
    console.error("Error creating AR product:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

router.get("/api/ar-products", async (req, res) => {
  try {
    const products = await storage.getArProducts();
    res.json(products);
  } catch (error) {
    console.error("Error fetching AR products:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

router.get("/api/ar-products/:id", async (req, res) => {
  try {
    const product = await storage.getArProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Produto não encontrado" });
    }
    res.json(product);
  } catch (error) {
    console.error("Error fetching AR product:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

router.put("/api/ar-products/:id", async (req, res) => {
  try {
    const validatedData = insertArProductSchema.partial().parse(req.body);
    const product = await storage.updateArProduct(req.params.id, validatedData);
    if (!product) {
      return res.status(404).json({ error: "Produto não encontrado" });
    }
    res.json(product);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ 
        error: "Dados inválidos", 
        details: error.errors 
      });
    }
    console.error("Error updating AR product:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

router.delete("/api/ar-products/:id", async (req, res) => {
  try {
    const deleted = await storage.deleteArProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Produto não encontrado" });
    }
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting AR product:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

// Label Scans routes
router.post("/api/label-scans", async (req, res) => {
  try {
    const validatedData = insertLabelScanSchema.parse(req.body);
    const scan = await storage.insertLabelScan(validatedData);
    res.status(201).json(scan);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ 
        error: "Dados inválidos", 
        details: error.errors 
      });
    }
    console.error("Error creating label scan:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

router.get("/api/label-scans", async (req, res) => {
  try {
    const scans = await storage.getLabelScans();
    res.json(scans);
  } catch (error) {
    console.error("Error fetching label scans:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

router.get("/api/label-scans/qr/:qrCode", async (req, res) => {
  try {
    const scan = await storage.getLabelScanByQrCode(decodeURIComponent(req.params.qrCode));
    if (!scan) {
      return res.status(404).json({ error: "QR Code não encontrado" });
    }
    res.json(scan);
  } catch (error) {
    console.error("Error fetching label scan by QR code:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

// AR Filters routes
router.post("/api/ar-filters", async (req, res) => {
  try {
    const validatedData = insertArFilterSchema.parse(req.body);
    const filter = await storage.insertArFilter(validatedData);
    res.status(201).json(filter);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ 
        error: "Dados inválidos", 
        details: error.errors 
      });
    }
    console.error("Error creating AR filter:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

router.get("/api/ar-filters", async (req, res) => {
  try {
    const filters = await storage.getArFilters();
    res.json(filters);
  } catch (error) {
    console.error("Error fetching AR filters:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

router.get("/api/ar-filters/:id", async (req, res) => {
  try {
    const filter = await storage.getArFilterById(req.params.id);
    if (!filter) {
      return res.status(404).json({ error: "Filtro não encontrado" });
    }
    res.json(filter);
  } catch (error) {
    console.error("Error fetching AR filter:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

router.put("/api/ar-filters/:id", async (req, res) => {
  try {
    const validatedData = insertArFilterSchema.partial().parse(req.body);
    const filter = await storage.updateArFilter(req.params.id, validatedData);
    if (!filter) {
      return res.status(404).json({ error: "Filtro não encontrado" });
    }
    res.json(filter);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ 
        error: "Dados inválidos", 
        details: error.errors 
      });
    }
    console.error("Error updating AR filter:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

router.delete("/api/ar-filters/:id", async (req, res) => {
  try {
    const deleted = await storage.deleteArFilter(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Filtro não encontrado" });
    }
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting AR filter:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

export default router;