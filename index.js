const express = require('express')
require('dotenv').config()
const cors = require('cors')
const app = express()
const port =process.env.PORT||3000

app.use(cors())
app.use(express.json())



const { MongoClient, ServerApiVersion,ObjectId } = require('mongodb');
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.ugn8lqj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();

    const serviceCollection=client.db('review').collection('product')
    const reviewCollection = client.db('review').collection('reviews');
    app.get('/product', async (req, res) => {
    const result = await serviceCollection.find().toArray();
    res.send(result);
    });

    app.post('/addService', async (req, res) => {
    const newService = req.body;
    const result = await serviceCollection.insertOne(newService);
    res.send(result);
    });

  app.get('/services/:id', async (req, res) => {
  const id = req.params.id;
  const query = { _id: new ObjectId(id) };
  const result = await serviceCollection.findOne(query);
  res.send(result);
  });

    app.post('/reviews', async (req, res) => {
    const review = req.body;
    const result = await reviewCollection.insertOne(review);
    res.send(result);
    });

    app.get('/reviews', async (req, res) => {
    const serviceId = req.query.serviceId;
    const query = { serviceId: serviceId };
    const result = await reviewCollection.find(query).sort({ date: -1 }).toArray();
    res.send(result);
   });

  //  Update And Delete
  app.get('/my-services', async (req, res) => {
  const email = req.query.email;
  console.log(email)
  const query = { email };
  const result = await serviceCollection.find(query).toArray();
  res.send(result);
});

app.patch('/services/:id', async (req, res) => {
  const { id } = req.params;
  const updated = req.body;
  const result = await serviceCollection.updateOne(
    { _id: new ObjectId(id) },
    { $set: updated }
  );
  res.send(result);
});

app.delete('/services/:id', async (req, res) => {
  const { id } = req.params;
  const result = await serviceCollection.deleteOne({ _id: new ObjectId(id) });
  res.send(result);
});


  //  new
       app.get('/product/:id', async (req, res) => {
      const id = req.params.id;

      if (!ObjectId.isValid(id)) {
        return res.status(400).send({ error: 'Invalid ID format' });
      }

      const query = { _id: new ObjectId(id) };
      const result = await serviceCollection.findOne(query);

      if (!result) {
        return res.status(404).send({ error: 'Service not found' });
      }

      res.send(result);
    });
    // await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
   
    // await client.close();
  }
}
run().catch(console.dir);



app.get('/',(req,res)=>{
res.send('hdh dhdh dhd')
})

app.listen(port,()=>{
    console.log(`server running${port}`)
})






