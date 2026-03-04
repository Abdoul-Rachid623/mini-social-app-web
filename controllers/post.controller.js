const PostModel = require('../models/post.model');

// LIRE tous les posts
module.exports.setPosts = async (req, res) => {
if (!req.body.message ) {
    res.status(400).json({ message: "Le message est requis" });
}

const post = await PostModel.create({
    message: req.body.message,
    author: req.body.author,
});
res.status(200).json(post);
};

module.exports.getPosts = async (req, res) => {
    try {
        const posts = await PostModel.find();
        res.json(posts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports.editPost = async (req, res) => {
    const post = await PostModel.findById(req.params.id);
    if (!post) {
        return res.status(404).json({ message: "Post non trouvé" });
    }
    const updatedPost = await PostModel.findByIdAndUpdate(
    post , req.body , { new: true }
    )
    res.json(updatedPost);

};

module.exports.deletePost = async (req, res) => {
    const post = await PostModel.findById(req.params.id);
    if (!post) {
        return res.status(404).json({ message: "Post non trouvé" });
    }
    await PostModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Post supprimé avec succès" });
    

}; 

module.exports.likePost = async (req, res) => {
    try {
        const post = await PostModel.findByIdAndUpdate(
            req.params.id,
            {$addToSet: {likers: req.body.userId}},
            {new: true}
        ).then((data) => 
            res.status(200).send(data)
        );
        
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports.dislikePost = async (req, res) => {
    try {
        const post = await PostModel.findByIdAndUpdate(
            req.params.id,
            {$pull: {likers: req.body.userId}},
            {new: true}
        ).then((data) => 
            res.status(200).send(data)
        );
        
    } catch (err) {
        res.status(500).json(err);
    }
}