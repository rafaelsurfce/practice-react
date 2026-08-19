const blogRouter = require('express').Router();
const { response } = require('express');
const Blog = require('../models/blog');
const User = require('../models/user');
const logger = require('../utils/logger');
const autenticar = require("../middlewares/authentication");


blogRouter.get('/', autenticar, async (request, response) => {
    try {
        const result = await Blog.find({}).populate('user', {username: 1, name: 1});
        response.json(result);

    } catch (error) {
        logger.error(error.message);
    }
});

blogRouter.post('/', autenticar,  async (request, response, next) => {                          //EXERC 4.19 
    const content = request.body;

    if (!content.title || !content.url) {
        return response.status(400).json({
            error: 'content missing'
        })
    }

    const user = await User.findById(request.user.id);                      //EXERC 4.17

    const blog = new Blog({
        title: content.title,
        author: content.author,
        url: content.url,
        likes: content.likes,
        user: user.id
    })

    try {
        const savedBlog = await blog.save();
        user.blogs = user.blogs.concat(savedBlog._id);
        await user.save();
        response.status(201).json(savedBlog);
    } catch (error) {
        logger.error(error.message);
    }

});


blogRouter.delete('/:id', autenticar, async (request, response, next) => {                      //EXERC 4.21*
    
    const user = await User.findById(request.user.id);
    const blog = await Blog.findById(request.params.id);

    if(user.id.toString() !== blog.user.toString()) return response.status(403).json({error: 'Esse POST não pertence a você'})

    try {
        await Blog.findByIdAndDelete(request.params.id);
        response.status(204).end();
    }catch(error){
        logger.error(error);
    }
    

})


blogRouter.put('/:id', autenticar, async (request, response, next) =>{
    const { title, Author, url, likes} = request.body;

    try{
        const updateBlog = await Blog.findByIdAndUpdate(request.params.id, {title, Author, url, likes},
            {new: true, runValidators: true, context: 'query'});
        response.status(201).json(updateBlog);
    }catch(error){
        logger.error(error);
    }
})
module.exports = blogRouter;