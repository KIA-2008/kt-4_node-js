import { Router } from "express";
import filmController from "../controllers/filmController.js";

const filmRouter = Router()

filmRouter.post("/addfilm" , filmController.CreateFilm)
filmRouter.get("/getfilms" , filmController.GetFilms)
filmRouter.get("/getfilm/:id" , filmController.GetFilm)
filmRouter.delete("/deletefilm/:id" , filmController.DeleteFilm)
filmRouter.patch("/updatefilm/:id" , filmController.UpdateFilm)

export default filmRouter