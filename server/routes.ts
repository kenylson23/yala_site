import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertContactSchema, 
  insertArProductSchema, 
  insertLabelScanSchema, 
  insertArFilterSchema 
} from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      
      console.log("New contact received:", contact);
      
      res.json({ 
        success: true, 
        message: "Mensagem enviada com sucesso! Entraremos em contato em breve.",
        id: contact.id 
      });
    } catch (error) {
      if (error instanceof Error && 'issues' in error) {
        const validationError = fromZodError(error as any);
        res.status(400).json({ 
          success: false, 
          message: "Dados inválidos",
          errors: validationError.details 
        });
      } else {
        console.error("Contact form error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Erro interno do servidor. Tente novamente." 
        });
      }
    }
  });

  // Get all contacts (for admin purposes)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Get contacts error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Erro ao buscar contatos" 
      });
    }
  });

  // AR Products routes
  app.get("/api/ar-products", async (req, res) => {
    try {
      const products = await storage.getArProducts();
      res.json(products);
    } catch (error) {
      console.error("Get AR products error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Erro ao buscar produtos AR" 
      });
    }
  });

  app.get("/api/ar-products/:id", async (req, res) => {
    try {
      const product = await storage.getArProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ 
          success: false, 
          message: "Produto AR não encontrado" 
        });
      }
      res.json(product);
    } catch (error) {
      console.error("Get AR product error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Erro ao buscar produto AR" 
      });
    }
  });

  app.post("/api/ar-products", async (req, res) => {
    try {
      const validatedData = insertArProductSchema.parse(req.body);
      const product = await storage.createArProduct(validatedData);
      
      res.json({ 
        success: true, 
        message: "Produto AR criado com sucesso!",
        data: product 
      });
    } catch (error) {
      if (error instanceof Error && 'issues' in error) {
        const validationError = fromZodError(error as any);
        res.status(400).json({ 
          success: false, 
          message: "Dados inválidos",
          errors: validationError.details 
        });
      } else {
        console.error("Create AR product error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Erro interno do servidor. Tente novamente." 
        });
      }
    }
  });

  // Label Scans routes
  app.get("/api/label-scans", async (req, res) => {
    try {
      const scans = await storage.getLabelScans();
      res.json(scans);
    } catch (error) {
      console.error("Get label scans error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Erro ao buscar escaneamentos" 
      });
    }
  });

  app.get("/api/label-scans/:qrCode", async (req, res) => {
    try {
      const scan = await storage.getLabelScan(req.params.qrCode);
      if (!scan) {
        return res.status(404).json({ 
          success: false, 
          message: "Escaneamento não encontrado" 
        });
      }
      res.json(scan);
    } catch (error) {
      console.error("Get label scan error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Erro ao buscar escaneamento" 
      });
    }
  });

  app.post("/api/label-scans", async (req, res) => {
    try {
      const validatedData = insertLabelScanSchema.parse(req.body);
      const scan = await storage.createLabelScan(validatedData);
      
      res.json({ 
        success: true, 
        message: "Escaneamento registrado com sucesso!",
        data: scan 
      });
    } catch (error) {
      if (error instanceof Error && 'issues' in error) {
        const validationError = fromZodError(error as any);
        res.status(400).json({ 
          success: false, 
          message: "Dados inválidos",
          errors: validationError.details 
        });
      } else {
        console.error("Create label scan error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Erro interno do servidor. Tente novamente." 
        });
      }
    }
  });

  // AR Filters routes
  app.get("/api/ar-filters", async (req, res) => {
    try {
      const filters = await storage.getArFilters();
      res.json(filters);
    } catch (error) {
      console.error("Get AR filters error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Erro ao buscar filtros AR" 
      });
    }
  });

  app.get("/api/ar-filters/:id", async (req, res) => {
    try {
      const filter = await storage.getArFilter(req.params.id);
      if (!filter) {
        return res.status(404).json({ 
          success: false, 
          message: "Filtro AR não encontrado" 
        });
      }
      res.json(filter);
    } catch (error) {
      console.error("Get AR filter error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Erro ao buscar filtro AR" 
      });
    }
  });

  app.post("/api/ar-filters", async (req, res) => {
    try {
      const validatedData = insertArFilterSchema.parse(req.body);
      const filter = await storage.createArFilter(validatedData);
      
      res.json({ 
        success: true, 
        message: "Filtro AR criado com sucesso!",
        data: filter 
      });
    } catch (error) {
      if (error instanceof Error && 'issues' in error) {
        const validationError = fromZodError(error as any);
        res.status(400).json({ 
          success: false, 
          message: "Dados inválidos",
          errors: validationError.details 
        });
      } else {
        console.error("Create AR filter error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Erro interno do servidor. Tente novamente." 
        });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
