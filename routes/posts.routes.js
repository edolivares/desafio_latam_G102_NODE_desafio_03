import { Router } from "express";
import { z } from "zod";
import { postsService } from "../services/posts.service.js";

const router = Router();

// Zod schema for validation
const postSchema = z.object({
  titulo: z.string().min(1, "El título es obligatorio").max(25, "El título no puede exceder los 25 caracteres"),
  img: z.string().url("La URL de la imagen no es válida"),
  descripcion: z.string().min(1, "La descripción es obligatoria").max(255, "La descripción no puede exceder los 255 caracteres"),
});

router.get("/", async (req, res) => {
  try {
    const posts = await postsService.getPosts();
    res.json(posts);
  } catch (error) {
    console.error("Error en GET /posts:", error.message);
    res.status(500).json({ error: "Error al obtener los posts" });
  }
});

router.post("/", async (req, res) => {
  try {
    // Validate request body
    const validatedData = postSchema.parse(req.body);
    
    const newPost = await postsService.createPost(validatedData);
    res.status(201).json(newPost);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ 
        error: "Error de validación", 
        details: error.issues.map(e => e.message) 
      });
    }
    console.error("Error en POST /posts:", error.message);
    res.status(500).json({ error: "Error al crear el post" });
  }
});

export default router;
