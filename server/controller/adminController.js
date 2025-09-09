const {prisma} = require('../utils/dbConnector');
exports.getAllUsers = async(req,res) =>{
    try{
        const Data = await prisma.User.findMany({where:{role:'user'}});
        res.status(200).send({status:true,data:Data});
    }catch(err){
         
         res.status(400).send({status:false,message:err});
    }

}

exports.addGenre = async (req, res) => {
  const { name } = req.body;
  try {
    const genre = await prisma.Genre.create({ data: { name } });
    res.status(200).send({ status: true, data: genre,message:"genrecreated" })
  } catch (err) {
    res.status(400).send({ status: false, message: err});
  }
};
exports.viewGenre = async (req, res) => {
  try {
    const genres = await prisma.Genre.findMany();
    res.status(200).send({ status: true, data: genres,message:"genreviewed"});
  } catch (err) {
    res.status(400).send({ status: false, message: err });
  }
};
exports.addMovie = async (req, res) => {
  const { title, desc, year, url, bannerUrl, genreId } = req.body;
try {
    // Optional: validate genreId exists
    const genreExists = await prisma.Genre.findUnique({ where: { id: genreId } });
    if (!genreExists) {
      return res.status(404).send({ status: false, message: 'Genre not found' });
    }

    const movie = await prisma.Movies.create({
      data: {
        title,
        desc,
        year: parseInt(year),
        url,
        bannerUrl,
        genreId,
        addedAt: new Date(), // optional, Prisma will default this
        rating: 0 // optional, Prisma will default this
      }
    });

    res.status(201).send({ status: true, message: 'Movie added successfully', data: movie });
  } catch (err) {
    res.status(400).send({ status: false, message: err.message });
  }
};
exports.viewMovies = async (req, res) => {
  try {
    const movies = await prisma.Movies.findMany({
      include: {
        genre: true // fetch genre details via relation
      }
    });

    res.status(200).send({
      status: true,
      message: 'Movies fetched successfully',
      data: movies
    });
  } catch (err) {
    res.status(500).send({
         status: false,
      message: err.message
    });
  }
};

exports.editMovie = async (req, res) => {
  const movieId = req.params.id;
  const { title, desc } = req.body;

  try {
    const updatedMovie = await prisma.Movies.update({
      where: { id: movieId },
      data: {
        ...(title && { title }),
        ...(desc && { desc })
      }
    });

    res.status(200).send({
      status: true,
      message: 'Movie updated successfully',
      data: updatedMovie
    });
  } catch (err) {
    res.status(400).send({
      status: false,
      message: err.message
});
}
};