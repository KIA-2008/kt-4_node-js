import Film from "../models/Film.js";
import fileService from "../services/fileService.js";

export default new class FilmController{
    async CreateFilm(req , res){
        try {
            const{title , description , genre , year} = req.body
    
            let imagesPath = [] 
            
            if (req.files && req.files.images){ 
                const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images]
    
                for(const file of files){
                    let cheackFile = await fileService.saveFile(file)
                    imagesPath.push(cheackFile)
                }
            }
            console.log(imagesPath);
            
            const newFilm = await Film.create({title , description , genre , year , images: imagesPath})
            
            res.status(200).json(newFilm)
        }catch(err){
            console.log("Ошибка при добавлении фильма: " + err);
        }
    }

    async GetFilms(req , res){
        try {
            const films = await Film.find()
            res.status(200).json(Film)
        } catch (err) {
            console.log("Ошибка при получении фильмов: " + err);
            
        }
    }
    
    async GetFilm(req , res){
        try {
            const {id} = req.params
            const film = await Film.findById(id)
            res.status(200).json(film)
        } catch (err) {
            console.log("Ошибка при получении фильма: " + err);
        }
    }

    async DeleteFilm(req,res){
        try {
            const {id} = req.params
            const film = await Film.findByIdAndDelete(id)
            res.status(200).json(film)
        } catch (err) {
            console.log("Ошибка при удалении фильма: " + err);
        }
    }

    
    async UpdateFilm(req,res){
        try {
            const {id} = req.params
            const{title , description , genre , year} = req.body
            
            const film = await Film.findByIdAndUpdate(id , {title , description , genre , year})

            if (film) {
                res.json(film)
            }
            res.send("Такой фильм не найден")
        } catch (err) {
            console.log("Ошибка при обновлении фильма: " + err);
        }
    }
}