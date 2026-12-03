const Libro = require('../models/libros'); 
const homeService = {
    
    getDataHome: async () => {
        try {
            const data = await Libro.findAll(); 
            return { msg: null, data };  
        } catch (error) {
            console.log('Error al obtener los libros:', error);
            return { msg: error.message, data: [] }; 
        }
    },

    // Agregar un libro
    addItem: async (bookData) => {  
        const { titulo, autor, anio_publicacion, genero } = bookData;

        try {
            const nuevoLibro = await Libro.create({
                titulo,
                autor,
                anio_publicacion,
                genero
            });
            return nuevoLibro;  
        } catch (error) {
            console.log('Error al agregar el libro:', error);
            throw new Error('Error al agregar el libro'); 
        }
    },

    // Actualizar un libro
    updateItem: async (id, newData) => {
        try {
            const libro = await Libro.findByPk(id); 
            if (!libro) return null;  

            await libro.update(newData);
            return libro; 
        } catch (error) {
            console.log('Error al actualizar el libro:', error);
            throw new Error('Error al actualizar el libro');
        }
    },

    // Eliminar un libro
    deleteItem: async (id) => {
        try {
            const libro = await Libro.findByPk(id); 
            if (!libro) return null;  

            await libro.destroy(); 
            return true;  
        } catch (error) {
            console.log('Error al eliminar el libro:', error);
            throw new Error('Error al eliminar el libro');
        }
    }
};

module.exports = homeService;
