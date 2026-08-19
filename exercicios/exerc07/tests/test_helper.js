const Blog = require('../models/blog');

const initialBlog = [
    {
        "title": "BlogDaSerra",
        "Author": "Renan Simão",
        "url": "http://www.blogfarjuto.com/br",
        "likes": 2
    },
    {
        "title": "ElosNews",
        "Author": "MaxMaciel",
        "url": "http://www.blogbabão.com/br",
        "likes": 5
    }


]


const blogInDb = async () =>{
    const blogs = await Blog.find({});
    return blogs.map(blog => blog.toJSON());
}

module.exports = {
    initialBlog, blogInDb
}