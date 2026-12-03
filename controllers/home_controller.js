const homeService = require('../services/home_services'); 

const homecontroller = {
    getHome: async (req, res) => {
        try {
            const resp = await homeService.getDataHome();
            if (!resp.msg) {
                return res.render('home/index', {
                    title: 'Biblioteca',
                    books: resp.data  
                });
            }
            return res.render('Error404', {
                title: 'GetHome',
                error: resp.msg 
            });
        } catch (error) {
            console.log(error);
            res.status(500).send('Error interno del servidor');
        }
    },

    addHome: (req, res) => {
        return res.send('AddHome Controller');
    },

    updateHome: (req, res) => {
        return res.send('updateHome Controller');
    },

    deleteHome: (req, res) => {
        return res.send('deleteHome Controller');
    }
};

module.exports = homecontroller;
