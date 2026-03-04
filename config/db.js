const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // On se connecte à l'URL stockée dans les variables d'environnement
     await mongoose.connect(process.env.MONGO_URI );
     console.log("Connexion à MongoDB réussie ! 🍃")
     mongoose.set('strictQuery', false); // Pour éviter les avertissements de Mongoose
  } catch (err) {
    console.error("Erreur de connexion :", err.message);
    process.exit(1); // On arrête le serveur en cas d'échec
  }
};

module.exports = connectDB;