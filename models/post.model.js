const mongoose = require('mongoose');

// On définit la structure d'un article
const postSchema =  mongoose.Schema(
  {
  message: { 
    type: String, 
    required: true 
  },
  author: { 
    type: String, 
    required: true 
  },
  likers: { 
    type: [String], 
    default: []
  }
},
{
timestamps: true
}
);

// On exporte le modèle pour l'utiliser dans le contrôleur
module.exports = mongoose.model('Post', postSchema);