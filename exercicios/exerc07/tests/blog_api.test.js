const mongoose = require('mongoose');
const supertest = require('supertest');
const app = require('../app');
const api = supertest(app);
const Blog = require('../models/blog');
const helper = require('./test_helper');

beforeEach(async () => {
    await Blog.deleteMany({});

    const blogObjects = helper.initialBlog.map(blog => Blog(blog));

    const promisseArray = blogObjects.map(blog => blog.save());
    await Promise.all(promisseArray);


    console.log("done");
});


describe('when there is initially some notes saved', () => {
    test('all notes are returned', async () => {                                    //Question 4.8 part4
        const request = await api.get('/api/blogs')
            .expect(200)
            .expect('Content-Type', /application\/json/)
        expect(request.body).toHaveLength(helper.initialBlog.length);


    })

    test('The identifier is named id', async () => {                                //Question 4.9 part4
        const blogs = await helper.blogInDb();

        blogs.forEach((blog) => {
            expect(blog.id).toBeDefined();
        })
    })

})


describe('addition of a new blog', () => {
    test('a valid blog can be added', async () => {             //Question 4.10 part4
        const newBlog = {
            "title": "PortaldeNoticias",
            "Author": "VandoCarlis",
            "url": "http://www.porteiradenoticiasce.com/br",
            "likes": 2
        }

        await api.post('/api/blogs')
            .send(newBlog)
            .expect(201)
            .expect('Content-Type', /application\/json/);


        const request = await api.get('/api/blogs');
        expect(request.body).toHaveLength(helper.initialBlog.length + 1);
    })



    test('Blogs without a title or URL will not be added', async () => {  //Question 4.12 part4
        const newBlog = {
            //"title": "PortaldeNoticias",
            //"Author": "VandoCarlis",
            "url": "http://www.porteiradenoticiasce.com/br",
            "likes": 2
        }

        await api.post('/api/blogs')
            .send(newBlog)
            .expect(400)
            .expect('Content-Type', /application\/json/);


        const request = await api.get('/api/blogs');
        expect(request.body).toHaveLength(helper.initialBlog.length);
    })
    test('A change can be made to a blog', async () =>{                     //Question 4.14 part4
        const request = await api.get('/api/blogs');

        const blogUpdate = {
            "title": request.body[0].title,
            "Author": request.body[0].Author,
            "url": request.body[0].url,
            "likes": request.body[0].likes + 5
        }

        const response = await api.put(`/api/blogs/${request.body[0].id}`)
            .send(blogUpdate)
            .expect(201)
        expect(response.body.likes).toBe(request.body[0].likes +5);
    })



})


describe('deletion of a blog', () => {
    test('a blog can be deleted', async () => {                         //Question 4.13 part4
        const blogs = await helper.blogInDb();

        await api
            .delete(`/api/blogs/${blogs[0].id}`)
            .expect(204);


        const blogsAtt = await helper.blogInDb();

        expect(blogsAtt).toHaveLength(helper.initialBlog.length - 1);
    })
});


afterAll(async () => {
    await mongoose.connection.close();
})